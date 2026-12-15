"""Audit existing external media without downloading full files or changing the catalog."""
import concurrent.futures, json, re, urllib.request, urllib.error
from pathlib import Path
data=json.loads(Path("data/cine-unified.json").read_text())
refs={}
def obj(x): return x if isinstance(x,dict) else {}
for r in data["records"]:
    if r["status"]=="documentary_closed_director_withdrawal_pending_coordinator" or obj(r.get("exceptions")).get("displaySuppression"): continue
    for role in ("A","B","V"):
        items=(r.get("media") or {}).get(role) or []
        if isinstance(items,dict): items=[items]
        if not isinstance(items,list): continue
        for a in items:
            if not isinstance(a,dict): continue
            u=a.get("url") or a.get("directUrl") or a.get("videoUrl") or ""
            state=" ".join(x for x in [a.get("status"),a.get("approval"),a.get("approvalStatus"),obj(a.get("directorApproval")).get("status"),obj(r.get("approval")).get(a.get("id"))] if isinstance(x,str))
            if not u.startswith("https://") or re.search(r"reject|rechaz|suppress|withdraw|not proposed|not authorized|unrelated|no display",state,re.I): continue
            refs.setdefault(u,[]).append({"scene":r["id"],"role":role,"reference":a.get("id") or a.get("videoId")})
def probe(item):
    url, links=item
    result={"url":url,"references":links}
    try:
        req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0 (compatible; Europa2026 reference check)","Range":"bytes=0-511","Accept":"image/*,text/html,video/*,*/*;q=0.5"})
        with urllib.request.urlopen(req,timeout=12) as response:
            kind=response.headers.get_content_type()
            sample=response.read(512)
            result.update(http=response.status,contentType=kind,finalUrl=response.url,contentLength=response.headers.get("Content-Length"),contentRange=response.headers.get("Content-Range"),status="image_response" if kind.startswith("image/") and sample else "external_page_response" if kind=="text/html" else "other_response")
    except urllib.error.HTTPError as e:
        result.update(http=e.code,status="not_found" if e.code in (404,410) else "manual_check")
    except Exception as e: result.update(status="manual_check",error=str(e))
    return result
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool: results=list(pool.map(probe,refs.items()))
summary={}
for x in results: summary[x["status"]]=summary.get(x["status"],0)+1
Path("media-audit.json").write_text(json.dumps({"uniqueUrls":len(refs),"summary":summary,"results":results},indent=2,ensure_ascii=False))
print(json.dumps(summary))
