/* Shared visual contract v1. No network calls, storage writes or inferred GPS. */
(function(root){
 'use strict';
 function httpsUrl(value){
  try{const u=new URL(value);if(u.protocol!=='https:')return null;u.hash='';return u.href}catch{return null}
 }
 function coords(lat,lon){return Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180?[lat,lon]:null}
 function photoSpot(point,spot){
  const camera=spot.cameraLocation||{},target=spot.images?.target||{},place=spot.images?.realLocation||{};
  return {
   id:spot.id,pointId:point.inventoryId,day:Number(point.day),title:spot.title,place:point.name,
   imageUrl:httpsUrl(target.directUrl),sourceUrl:httpsUrl(target.sourcePageUrl),placeImageUrl:httpsUrl(place.directUrl),
   coordinates:coords(camera.latitude,camera.longitude),accuracy:camera.accuracy||'pending',
   mapsUrl:httpsUrl(camera.googleMapsUrl),streetViewUrl:httpsUrl(camera.streetViewUrl),
   instruction:spot.photography?.instructions||null,light:spot.photography?.recommendedLight||null,
   photoMinutes:spot.logistics?.photoMinutes??null,walkingMinutes:spot.logistics?.walkingMinutes??null,
   access:spot.logistics?.access||null,approval:spot.userApproval?.status||'pending',
   imageVerification:target.retrievalStatus||'pending',hotelDependency:point.hotelDependency??spot.logistics?.hotelDependency??null
  };
 }
 function panoramaQuery(point,day,route,aliases,overrides){
  if(Object.prototype.hasOwnProperty.call(overrides[day]||{},point.name))return overrides[day][point.name];
  const name=aliases[day]?.[point.name]||point.name;
  return route.points.find(x=>x.day===day&&x.name.toLowerCase()===name.toLowerCase())?.query||null;
 }
 function mapSearch(query){return typeof query==='string'&&query.trim()?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query):null}
 function imageCard(doc,model,options={}){
  const card=doc.createElement('article');card.className='eu-visual-card';
  if(model.id)card.dataset.recordId=model.id;
  const media=doc.createElement('div');media.className='eu-visual-media';card.append(media);
  if(options.imageElement){options.imageElement.alt=model.title||'';media.append(options.imageElement)}
  else if(httpsUrl(model.imageUrl)){
   const image=doc.createElement('img');image.alt=model.title||'';image.loading='lazy';image.decoding='async';
   image.addEventListener('error',()=>{image.remove();media.hidden=true;options.onImageError?.(model.id)},{once:true});
   image.src=httpsUrl(model.imageUrl);media.append(image)
  }else media.hidden=true;
  const body=doc.createElement('div');body.className='eu-visual-body';card.append(body);
  const title=doc.createElement('h3');title.textContent=model.title||'';body.append(title);
  if(model.place){const place=doc.createElement('p');place.textContent=model.place;body.append(place)}
  const actions=doc.createElement('div');actions.className='eu-visual-actions';body.append(actions);
  for(const action of options.actions||[]){
   const href=httpsUrl(action.url);
   if(href){const a=doc.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=action.label;actions.append(a)}
   else if(typeof action.onClick==='function'){const b=doc.createElement('button');b.type='button';b.textContent=action.label;b.addEventListener('click',action.onClick);actions.append(b)}
  }
  return card;
 }
 root.europaVisual=Object.freeze({schemaVersion:1,httpsUrl,coords,photoSpot,panoramaQuery,mapSearch,imageCard});
})(typeof window==='undefined'?globalThis:window);
