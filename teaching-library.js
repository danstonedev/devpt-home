'use strict';
const ICONS = {
 arrow:'M5 12h14m-5-5 5 5-5 5', chevron:'m9 5 7 7-7 7', search:'m20 20-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0', plus:'M12 5v14M5 12h14', check:'m5 12 4 4L19 6', book:'M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4zm16 0h-4a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h3z', layers:'m12 3 10 6-10 6L2 9zm-9 11 9 5 9-5M3 18l9 5 9-5', rotate:'M20 7v5h-5M4 17v-5h5m-4-4a8 8 0 0 1 13-4l2 3M4 17l2 3a8 8 0 0 0 13-4', eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0', scan:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M7 12h10M12 7v10', clock:'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0', share:'M8 11 16 6M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0m14-8a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0', close:'m6 6 12 12M6 18 18 6', flag:'M5 21V4m0 0h11l-2 4 2 4H5', menu:'M4 6h16M4 12h16M4 18h16', filter:'M4 6h16M7 12h10m-7 6h4', up:'m6 15 6-6 6 6', down:'m6 9 6 6 6-6', trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7', note:'M5 3h10l4 4v14H5zm9 0v5h5M8 12h8m-8 4h6', calendar:'M4 5h16v16H4zm0 5h16M8 3v4m8-4v4', comment:'M3 4h18v13H8l-5 4zM7 9h10m-10 4h7', expand:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5', info:'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0', save:'M4 3h13l3 3v15H4zm3 0v6h9V3M8 21v-8h8v8', play:'m9 5 11 7-11 7z', link:'m10 8 2-2a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0m5 0-2 2a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 0'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[name]||ICONS.book}"/></svg>`;
/** Renders of simLAB's own joint models (CC BY-SA 4.0, see /resource-credits.html): a poster and a 2.4 s looping turntable video. */
const REGION_MODELS = ['head-neck','shoulder','elbow-hand','thorax','lumbopelvic','hip','knee','ankle-foot','whole-body'];
const regionModel = id => REGION_MODELS.includes(id)?{poster:`/assets/library/region-${id}.webp`,video:`/assets/library/region-${id}`}:null;
const TOPIC_GLYPHS = {
 anatomy:'M12 2.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM6.5 9.5h11L16 15h-1.8l-.7 6.5h-3L9.8 15H8z',
 games:'M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4Z',
 imaging:'M3 4h18v16H3zM8.6 8.6l6.8 6.8M9.2 6.9a1.6 1.6 0 1 0-2.3 2.3M14.8 17.1a1.6 1.6 0 1 0 2.3-2.3',
 'joint-mechanics':'M4 20l6.6-6.6M13.2 12.4 19 4M11.9 10.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM17 16.5a6 6 0 0 0 .2-6.4',
 'manual-therapy':'M7.5 12V5.5a1.5 1.5 0 0 1 3 0V11M10.5 10V4a1.5 1.5 0 0 1 3 0v6.5M13.5 10.5V5.5a1.5 1.5 0 0 1 3 0V12M16.5 11a1.5 1.5 0 0 1 3 0v3a7.5 7.5 0 0 1-7.5 7.5h-.8a6 6 0 0 1-5.1-2.9L3.6 15a1.5 1.5 0 0 1 2.6-1.5l1.3 2',
 'muscle-function':'M3 12c3.2-6.4 14.8-6.4 18 0-3.2 6.4-14.8 6.4-18 0ZM8 9.6c2.4 1.4 5.6 1.4 8 0M8 14.4c2.4-1.4 5.6-1.4 8 0M1 12h2M21 12h2',
 'range-of-motion':'M3 20h18M3 20 15.5 7.5M10 20a7 7 0 0 0-2-4.9M15.5 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z',
 strength:'M6 7v10M3.5 9.5v5M18 7v10M20.5 9.5v5M6 12h12',
 'reflexes-sensation':'M14.2 3.8l6 6-2.6 2.6-6-6zM14.6 9.4 4 20',
 'special-tests':'M9 3.5h6v3H9zM7.5 5H5v16h14V5h-2.5M8.5 13.5l2.5 2.5 4.5-5',
 palpation:'M10 13.5V5a1.5 1.5 0 0 1 3 0v6.5l3.3.7a2 2 0 0 1 1.5 2.4L17 19h-7l-3-4M4 21h16',
 'gait-balance':'M8 2.5c1.9 0 2.6 2.4 2.6 4.6S9.6 11.5 8 11.5 5.4 9.3 5.4 7.1 6.1 2.5 8 2.5ZM6 13.8h4v1.6a2 2 0 0 1-4 0ZM16 7.5c1.9 0 2.6 2.4 2.6 4.6s-1 4.4-2.6 4.4-2.6-2.2-2.6-4.4.7-4.6 2.6-4.6ZM14 18.8h4v.7a2 2 0 0 1-4 0Z',
 'function-exercise':'M14.5 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM14 8.5l-2.8 5.3h4.6l1.2 6.7M11.2 13.8l-3 6.7M3.5 11.5v9M3.5 16H9',
 'movement-screens':'M12 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 8v6M5.5 10h13M12 14l-4.2 2 1.2 5M12 14l4.2 2-1.2 5',
 vestibular:'M12 11.5a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM12 11.5a4.2 4.2 0 1 0 4.3 4.3M12 11.5a4.2 4.2 0 1 1-4.3 4.3M12 11.5V21',
 'eye-exam':'M2 12s4-6.5 10-6.5S22 12 22 12s-4 6.5-10 6.5S2 12 2 12Zm10-3a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM12 2v2.5M12 19.5V22',
 neuroscience:'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM12 9V4.5M9.4 10.5 5 8M14.6 10.5 19 8M12 15v5.5M12 20.5l2.2 1.5M12 20.5 9.8 22M12 4.5l-1.8-2M12 4.5l1.8-2M5 8l-2-.4M5 8l-.6-2M19 8l2-.4M19 8l.6-2',
 physiology:'M2 12.5h4l2.2-5.5 4 11 3-7.5 1.8 2h5',
 'measurement-evidence':'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
 aquatic:'M2 15.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 20c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M12 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM7.5 12.5l4.5-3.2 4.5 3.2',
 posture:'M12 2.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 7v14M9 9.5h6M9.5 21h5M4 3v18',
 'clinical-cases':'M8 4h8v3H8zM5 6h14v15H5zM9 12h6M9 16h4',
 documentation:'M6 3h9l4 4v14H6zM15 3v4h4M9 11h6M9 15h6M9 19h4',
 'source-previews':'M4 6h16v12H4zM10 9.5l5 2.5-5 2.5z'
};
// A region's model render or a topic's glyph, used beside headings, chips and results.
const mark = (kind,id,extra='') => kind==='region'?(regionModel(id)?`<span class="mark mark-model ${extra}" aria-hidden="true"><img src="${regionModel(id).poster}" alt="" width="480" height="360" loading="lazy" decoding="async"></span>`:''):`<span class="mark mark-glyph ${extra}" aria-hidden="true">${glyph(id)}</span>`;
const glyph = id => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${TOPIC_GLYPHS[id]||ICONS.book}"/></svg>`;
const REPORT_TO = 'daniel.j.stone@und.edu';
const REPORT_KINDS = [['information','Information is inaccurate'],['animation','Animation or 3D model looks wrong'],['broken','Doesn’t load or is broken'],['layout','Layout or formatting problem'],['other','Something else']];
const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const media = {logo:'/assets/devpt-logo.png',simlab:'/assets/simlab-logo.png',simemr:'/assets/brand/simemr-wordmark.png',painmap:'/assets/brand/3dpain-wordmark.png',...(window.DEVPT_MEDIA||{}),...(typeof MEDIA==='object'&&MEDIA?MEDIA:{})};
const localReview = window.DEVPT_LOCAL_PREVIEW === true;
const idPattern = /^[a-z0-9][a-z0-9-]*$/;
let catalogValid = false;
let ASSETS = [], LISTED = [], REGIONS = [], TOPICS = [], SUBJECT_TOPICS = [], SECTIONS = [], FORMATS = [], INDEX = new Map(), LIBRARY;
function updateCatalog() {
  const suppliedCatalog = localReview && typeof NATIVE_CATALOG !== 'undefined' ? NATIVE_CATALOG : window.DEVPT_TEACHING_CATALOG;
  LIBRARY = window.DEVPT_LIBRARY_MODEL.create(suppliedCatalog, {local:localReview});
  catalogValid = LIBRARY.valid;
  ASSETS = LIBRARY.assets; LISTED = LIBRARY.listed; INDEX = LIBRARY.index;
  REGIONS = LIBRARY.regions; TOPICS = LIBRARY.topics; SUBJECT_TOPICS = LIBRARY.subjectTopics;
  SECTIONS = LIBRARY.sections; FORMATS = LIBRARY.formats;
}
updateCatalog();
const nativeBase = localReview && typeof NATIVE_SOURCE_BASE === 'string' ? NATIVE_SOURCE_BASE : 'https://lab.devpt.app';
function caseBriefMission(asset){
  const launch=asset?.launch;
  if(!asset||localReview||asset.nativeAvailable===false||asset.formatId!=='case-brief'||asset.access!=='sign-in-required'||launch?.kind!=='case')return null;
  return typeof launch.missionId==='string'&&idPattern.test(launch.missionId)?launch.missionId:null;
}
/** Earlier collection links open the region or topic that now holds their resources. */
const LEGACY_COLLECTIONS = {'all-hip':'region/hip','whole-body':'region/whole-body','eyes-vestibular':'topic/vestibular','all-rom':'topic/range-of-motion','biomechanics':'topic/joint-mechanics','manual-therapy':'topic/manual-therapy','gait':'topic/gait-balance','imaging':'topic/imaging','physiology':'topic/physiology','neuroscience':'topic/neuroscience'};
const nativeURL = (asset,{view:withView=true}={})=>{const base=new URL(nativeBase,location.protocol==='file:'?'http://127.0.0.1:8110':location.href);if(!['http:','https:'].includes(base.protocol))throw new Error('Invalid native source');const url=new URL(base.pathname.replace(/\/$/,'')+'/teaching/',base.origin);url.searchParams.set('activity',asset.nativeId||asset.id);url.searchParams.set('embedded','1');const view=withView?anatomyViewFromRoute(asset):null;if(view)writeAnatomyViewParams(url.searchParams,view);return url;};
const isAnatomyWorkspace=asset=>asset?.launch?.kind==='joint'&&['lower-extremity','whole-body'].includes(asset.launch.workspace);
function validateAnatomyView(raw,workspace){
  if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).some(key=>!['resource','side','cohort','practice'].includes(key)))return null;
  const resource=typeof raw.resource==='string'&&raw.resource.length<=160&&ASSETS.find(item=>item.nativeId===raw.resource||item.id===raw.resource),launch=resource?.launch,region=launch?.initial?.includes(':')?launch.initial.split(':')[0]:'hip';
  const lessonKnown=ASSETS.some(item=>item.launch?.kind==='joint'&&item.launch.learningTask===raw.practice&&typeof raw.practice==='string');
  const scope=workspace?.launch?.workspace==='whole-body'&&Array.isArray(workspace.launch.workspaceRegions)?workspace.launch.workspaceRegions:['hip','knee','ankle','foot','toes'];
  if(!launch||launch.kind!=='joint'||launch.workspace||launch.mode==='source-preview'||!scope.includes(region)||!['R','L'].includes(raw.side)||!['male','female'].includes(raw.cohort)||raw.practice!==undefined&&raw.practice!=='match'&&!lessonKnown)return null;
  // The source's modern workspace cannot open legacy TMJ launches. Keep their direct JointLab route.
  if(!['full-range','original-anatomy'].includes(launch.mode)&&(region==='tmj'||launch.muscle||launch.muscleSource||launch.muscleRom||launch.hipRom||launch.fem||launch.learningTask||launch.morphology))return null;
  const regionalLesson=ASSETS.some(item=>item.launch?.kind==='joint'&&item.launch.learningTask===raw.practice&&item.launch.initial?.split(':')[0]===region);
  const practice=raw.practice&&(raw.practice==='match'?(workspace?.launch?.workspace==='whole-body'||['hip','knee','ankle','foot','toes'].includes(region)):regionalLesson);
  return{resource:resource.nativeId||resource.id,side:raw.side,cohort:raw.cohort,...(practice?{practice:raw.practice}:{})};
}
// All compatible anatomy entries use the same source-owned workspace. The
// resource ID stays in view=, including old bookmarks and saved/search links.
function canonicalizeAnatomyRoute(){
  const {path,params}=route(),[page,id]=path.split('/'),asset=page==='activity'&&byId(id);
  if(!asset||isAnatomyWorkspace(asset)||asset.nativeAvailable===false)return;
  const side=['R','L'].includes(params.get('side'))?params.get('side'):'R';
  const cohort=['male','female'].includes(params.get('cohort'))?params.get('cohort'):'male';
  const raw={resource:asset.nativeId||asset.id,side,cohort,...(params.has('practice')?{practice:params.get('practice')}:{})};
  for(const workspace of ['anatomy-explorer','lower-extremity-explorer'].map(key=>INDEX.get(key)).filter(isAnatomyWorkspace)){
    const view=validateAnatomyView(raw,workspace);if(!view)continue;
    const query=new URLSearchParams();writeAnatomyViewParams(query,view);
    history.replaceState(history.state,'',routeHref('activity/'+workspace.id+'?'+query));return;
  }
}
function shownAnatomyResource(asset){const view=anatomyViewFromRoute(asset);return view?ASSETS.find(item=>item.nativeId===view.resource||item.id===view.resource)||asset:asset;}
function anatomyViewFromRoute(asset){if(!isAnatomyWorkspace(asset))return null;const params=route().params,resource=params.get('view');return validateAnatomyView({resource,side:params.get('side')??'R',cohort:params.get('cohort')??'male',...(params.has('practice')?{practice:params.get('practice')}:{})},asset);}
function writeAnatomyViewParams(params,view){for(const key of ['view','side','cohort','practice'])params.delete(key);if(view){params.set('view',view.resource);params.set('side',view.side);params.set('cohort',view.cohort);if(view.practice)params.set('practice',view.practice);}}
function anatomyViewCaption(asset){const view=anatomyViewFromRoute(asset),shown=view&&ASSETS.find(item=>item.nativeId===view.resource||item.id===view.resource),lesson=view?.practice&&ASSETS.find(item=>item.launch?.kind==='joint'&&item.launch.learningTask===view.practice&&item.launch.initial?.split(':')[0]===shown?.launch?.initial?.split(':')[0]);return shown?`${view.side==='L'?'Left':'Right'} · ${shown.title}${view.practice?' · '+(lesson?.title||'Match anatomy'):''}`:'';}
function followAnatomyView(shell,message){const asset=byId(shell.dataset.playerAsset),view=validateAnatomyView(message.view,asset);if(!isAnatomyWorkspace(asset)||message.activity!==(asset.nativeId||asset.id)||!view)return;const params=new URLSearchParams();writeAnatomyViewParams(params,view);history.replaceState(history.state,'',routeHref('activity/'+asset.id+'?'+params));shell.dataset.anatomyView=JSON.stringify(view);renderedRouteKey=routeKey();const main=document.querySelector('#main');if(main){refreshActivityBand(asset);const details=main.querySelector('.activity-details');if(details)details.outerHTML=activityDetails(asset);}publishPage();const shown=shownAnatomyResource(asset);track('resource_ready',{resource_id:shown.id,region_id:shown.regionId,topic_id:shown.topicId});}

const byId = id => {let asset=INDEX.get(id);while(asset?.aliasOf&&INDEX.has(asset.aliasOf))asset=INDEX.get(asset.aliasOf);return asset;};
let initialPlayerAsset, initialPlayerIntent;
const playerAsset = id => byId(id) || (initialPlayerAsset?.id === id ? initialPlayerAsset : undefined);
const regionById = id => REGIONS.find(region=>region.id===id);
const topicById = id => TOPICS.find(topic=>topic.id===id);
const sectionById = id => SECTIONS.find(section=>section.id===id);
/** Topics the source shelves under no section (raw source takes): listed, linked and searchable, but kept off the section shelves. */
const unshelved = () => SUBJECT_TOPICS.filter(topic=>!sectionById(topic.sectionId));
const ALSO = 'Also in the library';
const STORAGE = 'devpt.saved-resources.v1';
let saved = [];
try { const value=JSON.parse(localStorage.getItem(STORAGE)||'[]'); if(Array.isArray(value)) saved=[...new Set(value.filter(id=>typeof id==='string'&&idPattern.test(id)).map(id=>byId(id)?.id||id))]; } catch {}
const VIEW_STORAGE='devpt.saved-resource-views.v1';
let savedViews={};
try{const data=JSON.parse(localStorage.getItem(VIEW_STORAGE)||'{}');for(const [id,value] of Object.entries(data))if(idPattern.test(id)){try{savedViews[id]=DevptNavigation.view(value);}catch{}}}catch{}
let query={q:'',region:'',topic:'',format:'',scope:'',sort:'recommended',limit:120};
let renderedRouteKey='',restoreFrame=0,collectionCache=null;
const routeKey=()=>{const current=route();return current.path+'?'+current.params;};
function rememberNavigation(){
  if(!catalogValid||renderedRouteKey!==routeKey())return;
  const filter=document.querySelector('[data-filter-page]');
  history.replaceState({...history.state,devptNav:{key:routeKey(),scroll:scrollY,limit:query.limit,filter:filter?.value||'',expanded:[...document.querySelectorAll('.ref-more,.study-variants')].map(el=>el.open),focus:focusKey(document.activeElement)}},'',location.href);
}
function focusKey(el){if(!el||el===document.body)return null;if(el.id)return{id:el.id};for(const attr of ['data-share-resource','data-report','data-add','data-menu','data-filter-page'])if(el.hasAttribute?.(attr))return{attr,value:el.getAttribute(attr)};if(el.matches?.('a[href]'))return{href:el.getAttribute('href')};return null;}
function findFocus(key){if(!key)return null;if(key.id)return document.getElementById(key.id);if(key.attr)return [...document.querySelectorAll('['+key.attr+']')].find(el=>el.getAttribute(key.attr)===key.value);if(key.href)return [...document.querySelectorAll('a[href]')].find(el=>el.getAttribute('href')===key.href);return null;}
function restoreNavigation(snapshot,focus){
  cancelAnimationFrame(restoreFrame);if(!catalogValid)return;
  if(snapshot?.key===routeKey()){
    const filter=document.querySelector('[data-filter-page]');if(filter){filter.value=snapshot.filter||'';filterPage(filter);}
    document.querySelectorAll('.ref-more,.study-variants').forEach((el,i)=>{el.open=!!snapshot.expanded?.[i];});
    const key=routeKey();restoreFrame=requestAnimationFrame(()=>{if(key!==routeKey())return;scrollTo(0,snapshot.scroll||0);if(focus)findFocus(snapshot.focus)?.focus({preventScroll:true});});
  }else if(focus){scrollTo(0,0);document.querySelector('#main')?.focus({preventScroll:true});}
}
function updateSearchRoute(){const params=new URLSearchParams();for(const key of ['q','region','topic','format','scope'])if(query[key])params.set(key,query[key]);history.replaceState(history.state,'',routeHref('library'+(params.size?'?'+params:'')));renderedRouteKey=routeKey();rememberNavigation();}
function savedView(id,raw=savedViews[id]){if(!raw||byId(raw.resource)?.id!==byId(id)?.id)return null;for(const workspace of ['anatomy-explorer','lower-extremity-explorer'].map(byId).filter(isAnatomyWorkspace)){const view=validateAnatomyView(raw,workspace);if(view)return{workspace,view};}return null;}
function resourceHash(asset,raw){const saved=savedView(asset.id,raw);if(!saved)return '#/activity/'+asset.id;const params=new URLSearchParams();writeAnatomyViewParams(params,saved.view);return '#/activity/'+saved.workspace.id+'?'+params;}
function collectionItems(ids=saved){return ids.map(id=>({id,...(savedViews[id]?{view:savedViews[id]}:{})}));}
function sharedCollection(params){
  const token=params.get('set');
  if(token!==null){
    if(collectionCache?.token!==token){
      const state=collectionCache={token,status:'loading',items:[]};
      DevptNavigation.decodeCollection(token).then(items=>{state.items=items;state.status='ready';},()=>{state.status='error';state.error='This collection link is invalid, unsupported or too large. Ask the sender for a new link.';}).then(()=>{if(collectionCache===state&&route().params.get('set')===token)render();});
    }
    return collectionCache;
  }
  if(!params.has('ids'))return null;
  const raw=params.get('ids');try{if(raw.length>512*1024)throw new Error();return{status:'ready',items:DevptNavigation.items([...new Set(raw.split(',').filter(Boolean))])};}catch{return{status:'error',error:'This collection link is invalid or too large. Ask the sender for a new link.',items:[]};}
}
function displayedCollection(){return ['saved','lesson','teach'].includes(route().path)?sharedCollection(route().params)?.items||collectionItems():collectionItems();}
async function shareCollection(ids){const key=routeKey();try{const current=displayedCollection(),items=ids.map(id=>current.find(item=>item.id===id)||collectionItems([id])[0]);const token=await DevptNavigation.encodeCollection(items);if(key===routeKey())shareDialog('Share resources',localURL('/saved?set='+token));}catch(error){notify(error.message||'Unable to create the collection link.');}}
function closeMenu(focus=false){const header=document.querySelector('.topbar.menu-open');if(!header)return false;header.classList.remove('menu-open');const toggle=header.querySelector('[data-menu]');toggle?.setAttribute('aria-expanded','false');if(focus)toggle?.focus();return true;}
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!event.defaultPrevented&&closeMenu(true))event.preventDefault();});
document.addEventListener('click',event=>{const link=event.target.closest?.('a[href]');if(link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey&&event.button===0)rememberNavigation();if(!event.target.closest?.('.topbar'))closeMenu();},true);
let scrollFrame=0;
window.addEventListener('scroll',()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;rememberNavigation();});},{passive:true});
document.addEventListener('toggle',event=>{if(event.target.matches?.('.ref-more'))rememberNavigation();},true);
let nativeTimer,toastTimer,dialogOrigin,sharing=null;
const app=document.querySelector('#app');
const modal=document.querySelector('#modal');
const selected=id=>saved.includes(id);
function notify(message){document.querySelector('#announcer').textContent=message;const toast=document.querySelector('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);}
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(saved));localStorage.setItem(VIEW_STORAGE,JSON.stringify(savedViews));}catch{notify('Browser storage is unavailable; these changes will not survive a reload.');}}
const routeMap = window.DEVPT_ROUTES;
const routeHref = value => !localReview && routeMap ? routeMap.href(value) : '#/'+value.replace(/^#?\//,'');
const routeLinks = html => html.replace(/href="#\/([^"]*)"/g, (match,value) => {
  const href=routeHref(value); return href ? 'href="'+href+'"' : match;
});
function route(){
  const legacy=location.hash?.startsWith('#/');
  const raw=legacy ? location.hash.slice(2) : routeMap ? routeMap.fromPath(location.pathname||'/')||'missing' : 'home';
  const [path,params='']=raw.split('?');
  const combined=new URLSearchParams(legacy?params:location.search||'');
  // A legacy fragment selects a new route. Do not carry the previous real
  // route's view, saved-list or search parameters into that destination.
  const loopback=['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  if(legacy)for(const [key,value]of new URLSearchParams(location.search||''))if((key.startsWith('utm_')||loopback&&['simlab','emrs','painmap'].includes(key))&&!combined.has(key))combined.set(key,value);
  return {path,params:combined};
}
function go(path,replace=false){
  if(localReview||!routeMap){const hash='#/'+path;if(location.hash===hash)render();else location.hash=hash;return;}
  const href=routeMap.href(path);if(!href)return;
  rememberNavigation();
  if(location.pathname+location.search!==href||location.hash)history[replace?'replaceState':'pushState'](history.state,'',href);
  onNavigation();
}
function onNavigation(){canonicalizeAnatomyRoute();if(modal.open)closeDialog();const keepSwitch=switchFocus;switchFocus=false;if(switchInPlace()){renderedRouteKey=routeKey();if(keepSwitch)document.querySelector('[data-switch]')?.focus();return;}render({focus:true});if(keepSwitch)document.querySelector('[data-switch]')?.focus();}
function metadata(){
  const {path}=route(),[requestedPage,id]=path.split('/');
  const page=({collections:'regions',lessons:'topics',about:'faculty',lesson:'saved',teach:'saved'})[requestedPage]||requestedPage;
  const knownPage=['home','regions','topics','ebp','region','topic','section','activity','library','saved','products','faculty','contact'].includes(page);
  const routeAsset=page==='activity'?byId(id):null;
  const asset=routeAsset?shownAnatomyResource(routeAsset):null;
  const entry=page==='region'?regionById(id):page==='topic'?topicById(id):page==='section'?sectionById(id):null;
  const section=page==='section'?entry:SECTIONS.find(item=>item.topics.some(topic=>topic.id===(asset?.topicId||(page==='topic'?id:null))));
  const missingItem=!knownPage||(['activity','region','topic','section'].includes(page)&&!asset&&!entry);
  const routePath=asset?'activity/'+asset.id:page+(id?'/'+id:'');
  const title=asset?asset.title+' · DevPT':entry?entry.label+' physical therapy resources · DevPT':
    ({home:'Free Physical Therapy Reference Library | DevPT',regions:'Physical therapy resources by body region · DevPT',topics:'Physical therapy resources by topic · DevPT',ebp:'DevPT Evidence-Based Practice Module · APTA EBP SIG · DevPT',library:'Search the reference library · DevPT',saved:'Saved resources · DevPT',products:'DevPT products',faculty:'Teaching with the reference library · DevPT',about:'Teaching with the reference library · DevPT',contact:'Contact · DevPT'})[page]||'Resource unavailable · DevPT';
  const description=(asset?asset.desc+' '+asset.outcome:entry?`Free interactive ${entry.label.toLowerCase()} resources for physical therapy education. Browse anatomy, examination and movement resources from simLAB.`:
    page==='ebp'?'Free, zero-login interactive Evidence-Based Practice simulations mapped to the APTA Academy of Physical Therapy Research (EBP SIG) 5-step DPT Curriculum Guidelines (Ask, Acquire, Appraise, Apply, Assess) and CAPTE Standard 7D.':
    page==='products'?'Explore simLAB, EMRs and 3Dpain.app, the DevPT product lines for clinical simulation, documentation and symptom mapping.':
    page==='faculty'||page==='about'?'Use free interactive physical therapy resources in your teaching. Browse by body region and topic, save resources and share a collection without an account.':
    page==='contact'?'Contact DevPT about the reference library, teaching resources and product demonstrations.':
    'Free interactive physical therapy reference resources: anatomy, joint mechanics, examination and vestibular topics. Browse by body region or topic. No account needed.').replace(/\s+/g,' ').slice(0,320);
  const canonical='https://devpt.app'+(missingItem?'/404.html':routeMap?.href(routePath)?.split('?')[0]||'/');
  const info={title,description,canonical,page_type:missingItem?'unavailable':asset?'resource':page==='home'?'homepage':page,
    content_group:page==='products'?'products':['faculty','about','contact'].includes(page)?'information':'library',
    noindex:missingItem||['library','saved','lesson','teach'].includes(page),
    ...(asset?{resource_id:asset.id,region_id:asset.regionId,topic_id:asset.topicId}:{}),
    ...(page==='region'&&entry?{region_id:entry.id}:page==='topic'&&entry?{topic_id:entry.id}:{}),
    ...(section?{section_id:section.id}:{})};
  const entity={'@type':asset?'LearningResource':'CollectionPage','@id':canonical+'#page',url:canonical,name:title,description,isAccessibleForFree:true,inLanguage:'en',isPartOf:{'@id':'https://devpt.app/#website'}};
  if(asset){entity.learningResourceType=asset.type;entity.educationalLevel=asset.level;entity.isBasedOn=nativeURL(asset).href.replace('&embedded=1','');}
  const crumbs=[{name:'Reference library',item:'https://devpt.app/'}];
  if(page==='topic'&&section)crumbs.push({name:section.label,item:'https://devpt.app'+routeMap.href('section/'+section.id)});
  if(asset)crumbs.push({name:regionLabel(asset),item:'https://devpt.app'+(['nonregional','unassigned'].includes(asset.regionScope)?routeMap.href('library?scope='+asset.regionScope):routeMap.href('region/'+regionMarkId(asset)))});
  if(page!=='home')crumbs.push({name:asset?.title||entry?.label||title,item:canonical});
  info.structuredData={'@context':'https://schema.org','@graph':[{'@type':'WebSite','@id':'https://devpt.app/#website',name:'DevPT',url:'https://devpt.app/'},entity,{'@type':'BreadcrumbList',itemListElement:crumbs.map((item,index)=>({'@type':'ListItem',position:index+1,...item}))}]};
  return info;
}
function publishPage(){
  const info=metadata();window.DEVPT_PAGE=info;document.title=info.title;
  if(!window.DEVPT_STATIC_RENDER&&document.head){
    function set(selector,tag,attrs){let node=document.querySelector(selector);if(!node){node=document.createElement(tag);document.head.append(node);}for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);}
    set('link[rel="canonical"]','link',{rel:'canonical',href:info.canonical});
    set('meta[name="description"]','meta',{name:'description',content:info.description});
    set('meta[name="robots"]','meta',{name:'robots',content:info.noindex?'noindex, follow':'index, follow'});
    for(const [property,content]of Object.entries({'og:title':info.title,'og:description':info.description,'og:url':info.canonical}))set('meta[property="'+property+'"]','meta',{property,content});
    let schema=document.getElementById('library-structured-data');if(!schema){schema=document.createElement('script');schema.id='library-structured-data';schema.type='application/ld+json';document.head.append(schema);}schema.textContent=JSON.stringify(info.structuredData);
  }
  if(!window.DEVPT_STATIC_RENDER)window.DEVPT_ANALYTICS?.page(info);
}
function trackReadyResource(shell){
  if(!shell?.dataset.ready||!shell.closest('#main'))return;
  const [page,id]=route().path.split('/');
  const asset=byId(shell.dataset.playerAsset);
  if(page!=='activity'||!asset||byId(id)?.id!==asset.id)return;
  const shown=shownAnatomyResource(asset);
  track('resource_ready',{resource_id:shown.id,region_id:shown.regionId,topic_id:shown.topicId});
}
function track(name,values={}){if(!localReview&&!window.DEVPT_STATIC_RENDER)window.DEVPT_ANALYTICS?.track(name,values);}


/* Search: every word must start a word of the resource's title, context, heading, region, topic, type or search
   terms. Title matches rank first. */
const words = text => String(text??'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
const searchWords = asset => asset.searchWords ||= words([asset.title,asset.context,asset.group,regionLabel(asset),asset.topic,asset.type,asset.studyFamily?.label,asset.studyFamily?.variantLabel,...asset.topicIds.map(id=>topicById(id)?.label),FORMATS.find(format=>format.id===asset.formatId)?.label,...(Array.isArray(asset.keywords)?asset.keywords:[])].join(' '));
function search(filters={}) { return LIBRARY.search(filters); }
const itemWords = asset => esc(searchWords(asset).join(' '));

function header(page){return `<header class="topbar"><div class="wrap"><a href="#/home" class="brand" aria-label="DevPT home"><img src="${media.logo}" alt="DevPT" width="102" height="32"></a><span class="beta-tag" title="Beta preview: a work in progress">Beta</span><nav class="nav" aria-label="Primary">${[['regions','Regions'],['topics','Topics'],['library','Search'],['products','Products'],['contact','Contact']].map(([id,label])=>`<a href="#/${id}" class="${page===id||(page==='region'&&id==='regions')||(['topic','section'].includes(page)&&id==='topics')?'active':''}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="nav-end"><a href="#/saved" class="nav-lesson" aria-label="Saved resources, ${saved.length}">${icon('layers')}<span class="saved-label">Saved</span><span class="count" data-saved-count>${saved.length}</span></a><button class="menu-toggle" data-menu aria-label="Toggle navigation" aria-expanded="false">${icon('menu')}</button></div></div></header>${page==='activity'&&!localReview?'':`<div class="preview-strip compact-preview"><div class="wrap">${localReview?`<button class="local-pill" data-preview-info aria-label="Local development build, not public. Show details."><span class="dot"></span>Local · not public ${icon('info')}</button>`:`<span class="beta-note"><strong>Beta preview.</strong> <span class="preview-detail">Resources and animations are still being checked. </span><button type="button" class="link-button" data-report>Report an issue</button></span>`}<a href="#/faculty">For faculty ${icon('arrow')}</a></div></div>`}`;}
function footer(){return `<footer class="footer"><div class="wrap site-footer-content"><a href="#/home" class="brand" aria-label="DevPT home"><img src="${media.logo}" alt="DevPT" width="102" height="32"></a><nav aria-label="Product navigation"><a href="/simlab/">simLAB</a><a href="/emrs/">EMRs</a><a href="/3dpain/">3Dpain.app</a><a href="#/contact">Contact</a></nav><nav class="legal-nav" aria-label="Information"><a href="https://campus.und.edu/directory/daniel.j.stone" target="_blank" rel="noopener">Dan Stone</a><a href="https://www.linkedin.com/in/dan-stone-1684391b" target="_blank" rel="noopener">LinkedIn</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/accessibility.html">Accessibility</a><a href="/resource-credits.html">Resource credits</a><button type="button" class="link-button" data-report>Report an issue</button><a href="/sitemap.html">Sitemap</a></nav><span class="copyright">© ${new Date().getFullYear()} DevPT</span></div></footer>`;}
/** Curated resources keep their source captures. A reference item's poster names it, rather than borrowing another region's image. */
function placeholder(asset){return `<div class="poster-placeholder ref-poster ${asset.topicId==='imaging'?'imaging':''}"><div class="orb">${icon(asset.symbol)}</div><div class="poster-word">${esc(regionLabel(asset)).toUpperCase()}<br>${esc(asset.topic).toUpperCase()}</div></div>`;}
function visual(asset){return !('launch' in asset)&&media[asset.media]?`<img src="${media[asset.media]}" alt="${esc(asset.title)} preview" loading="lazy">`:placeholder(asset);}
function addButton(asset,compact=true){const yes=selected(asset.id);return `<button class="button small ${compact?'icon-add':''} ${yes?'added':'secondary'}" data-add="${asset.id}" ${compact?'data-compact="true"':''} aria-pressed="${yes}" title="${yes?'Remove from saved resources':'Save resource'}" aria-label="${yes?'Remove '+esc(asset.title)+' from saved resources':'Save '+esc(asset.title)}">${icon(yes?'check':'plus')}${compact?'':yes?'Saved':'Save resource'}</button>`;}
const regionMarkId = asset => asset.regionIds[0];
const regionLabel = asset => asset.regionScope==='nonregional'?'Methods and tools':asset.regionScope==='unassigned'?'Region not assigned':asset.regionIds.map(id=>regionById(id)?.label).filter(Boolean).join(' · ')||asset.region;
const regionCrumb = asset => ['nonregional','unassigned'].includes(asset.regionScope)?`<a href="#/library?scope=${asset.regionScope}">${regionLabel(asset)}</a>`:asset.regionIds.map(id=>`<a href="#/region/${id}">${esc(regionById(id)?.label||asset.region)}</a>`).join(' · ');
const place = asset => `${esc(regionLabel(asset))} › ${esc(asset.topic)}${asset.group&&asset.group!==asset.region?` · ${esc(asset.group)}`:''}`;
const countLabel = items => {const {resourceCount,familyCount}=LIBRARY.counts(items);return `${resourceCount} ${resourceCount===1?'resource':'resources'}${familyCount<resourceCount?` · ${familyCount} ${familyCount===1?'study group':'study groups'}`:''}`;};
function studyRow(group,compact=false){
  if(!group.family||group.items.length===1){
    const item=group.items[0];
    return compact?`<li data-words="${itemWords(item)}"><a href="#/activity/${item.id}"><span class="ref-item-copy"><span>${esc(item.title)}</span>${readinessBadges(item,true)}</span>${icon('chevron')}</a></li>`:resultRow(item);
  }
  return `<li class="study-group" data-study-family="${esc(group.items[0].studyFamily.id)}" data-words="${esc(group.items.flatMap(searchWords).join(' '))}"><details class="study-variants"><summary><span><strong>${esc(group.label)}</strong><small>${group.items.length} ${group.items.length===1?'variant':'variants'} · Choose a variant</small></span>${icon('chevron')}</summary><ul class="study-variant-list">${group.items.map(asset=>`<li data-words="${itemWords(asset)}"><a href="#/activity/${asset.id}"><strong>${esc(asset.studyFamily.variantLabel)}</strong><span>${asset.format?esc(asset.format)+' · ':''}${esc(regionLabel(asset))}${asset.context?' · '+esc(asset.context):''}</span>${readinessBadges(asset)}</a>${addButton(asset)}</li>`).join('')}</ul></details></li>`;
}
function formatBrowse(){return FORMATS.length?`<section class="section format-browse" aria-labelledby="formats-title"><div class="section-heading"><h2 id="formats-title">By format</h2><a class="text-link" href="#/library">All resources ${icon('arrow')}</a></div><ul class="shelf-topics">${FORMATS.map(format=>`<li><a class="topic-chip" href="#/library?format=${format.id}" aria-label="${esc(format.label)}, ${format.resourceCount} resources">${icon(format.id==='game'?'play':'book')}<span>${esc(format.label)}</span><span class="chip-count">${format.resourceCount}</span></a></li>`).join('')}</ul></section>`:'';}
function scopeBrowse(){return [['nonregional','Methods and tools','without a body-region restriction'],['unassigned','Region not assigned','with no reviewed body-region assignment']].map(([scope,label,note])=>{const count=LIBRARY.filter({scope}).length;return count?`<p class="scope-browse"><a href="#/library?scope=${scope}">${label} ${icon('arrow')}</a><span>${count} resources ${note}</span></p>`:'';}).join('');}
function readinessTier(asset){
  const level=String(asset.level||'');
  const kind=asset.launch?.kind;
  const fmt=asset.formatId;
  if(kind==='case'||kind==='move-case'||kind==='emr-tool'||kind==='game'||fmt==='game'||fmt==='case-brief'||fmt==='practice-tool'||/practice|formative/iu.test(level))return {tone:'practice',label:'Practice'};
  if(/beta|preview|prototype|carried|geometric|fem|model output|internal|bones/iu.test(level))return {tone:'beta',label:'Preview · BETA'};
  return {tone:'reference',label:'Reference'};
}
function readinessBadges(asset,compact=false){
  const tier=readinessTier(asset);
  const title=asset.level?` title="${esc(asset.level)}"`:'';
  const auth=asset.access==='sign-in-required'?'<span class="ref-badge ref-badge-auth">Sign in</span>':'';
  const mins=!compact&&typeof asset.minutes==='number'&&asset.minutes>0?`<span class="ref-badge-meta">~${asset.minutes} min</span>`:'';
  return `<span class="ref-badges"><span class="ref-badge ref-badge-${tier.tone}"${title}>${tier.label}</span>${auth}${mins}</span>`;
}
/** One resource in a search, saved or related list: its title, where it is filed, readiness, and Save. */
function resultRow(asset,raw){const view=raw&&savedView(asset.id,raw)?.view;return `<li class="ref-result"><a href="${esc(resourceHash(asset,raw))}">${mark('region',regionMarkId(asset),'mark-result')||mark('topic',asset.topicId,'mark-result')}<span class="result-copy"><strong>${esc(asset.title)}</strong><span>${mark('topic',asset.topicId,'mark-inline')}${place(asset)}</span>${readinessBadges(asset)}${view?`<small class="saved-view-note">Saved view · ${view.side==='L'?'Left':'Right'} · ${view.cohort==='female'?'Female':'Male'}${view.practice?' · Practice':''}</small>`:''}</span></a>${addButton(asset)}</li>`;}
const LIVE_APP_LINKS = [
  ['simLAB','https://lab.devpt.app'],
  ['proBonoEMR','https://emr.devpt.app'],
  ['simEMR','https://simemr.devpt.app'],
  ['3Dpain.app','https://www.3dpain.app'],
  ['simPACS','https://simpacs.devpt.app'],
  ['simMOVE','https://move.devpt.app'],
  ['Movement lab','https://lab.devpt.app/?movements'],
  ['Neuro lab','https://lab.devpt.app/?neuro'],
  ['Aquatic Therapy','https://lab.devpt.app/?aquatic'],
  ['Live Vitals','https://lab.devpt.app/?live-vitals'],
];
function productStrip(){return `<nav class="product-strip" aria-label="Explore DevPT products"><a href="/simlab/" aria-label="Explore simLAB"><img src="${media.simlab}" alt="simLAB" loading="lazy" decoding="async"></a><a href="/emrs/" aria-label="Explore simEMR and proBonoEMR"><img src="${media.simemr}" alt="simEMR and proBonoEMR" loading="lazy" decoding="async"><span class="product-strip-sub">&amp; proBonoEMR</span></a><a href="/3dpain/" aria-label="Explore 3Dpain.app"><img src="${media.painmap}" alt="3Dpain.app" loading="lazy" decoding="async"></a></nav><nav class="live-apps-strip" aria-label="All live DevPT apps and labs"><span class="live-apps-label">All live apps &amp; labs</span><ul>${LIVE_APP_LINKS.map(([label,href])=>`<li><a href="${href}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul></nav>`;}
function searchBox(label,value='',scope=''){return `<form class="ref-search" role="search" data-search-form ${scope?`data-scope="${esc(scope)}"`:''}><label class="search-box">${icon('search')}<input type="search" name="q" value="${esc(value)}" placeholder="${esc(label)}" aria-label="${esc(label)}" autocomplete="off"></label><button class="button" type="submit">Search</button></form>`;}

/* Headings within a list appear only where they tell resources apart (two joint modules, the spine's segments). */
const FINDINGS = 'Example findings';
function grouped(items){const groups=[];for(const asset of items){const label=asset.group&&asset.group!==asset.region?asset.group:'';let group=groups.find(entry=>entry.label===label);if(!group)groups.push(group={label,items:[]});group.items.push(asset);}const rank=label=>!label?0:label===FINDINGS?2:1;return groups.sort((a,b)=>rank(a.label)-rank(b.label));}
function links(items){return `<ul class="ref-list">${LIBRARY.studyGroups(items).map(group=>studyRow(group,true)).join('')}</ul>`;}
const COLLAPSE_AFTER = 24;
function sectionBody(items,tag='h3'){const families=items.filter(item=>item.studyFamily),ordinary=items.filter(item=>!item.studyFamily),groups=grouped(ordinary),headed=groups.length>1;let shown=0;const open=[],more=[];for(const group of groups){const html=`<div class="ref-group">${headed&&group.label?`<${tag}>${esc(group.label)}</${tag}>`:''}${links(group.items)}</div>`;(shown<COLLAPSE_AFTER||ordinary.length<=COLLAPSE_AFTER+8?open:more).push(html);shown+=group.items.length;}return (families.length?`<div class="ref-group">${links(families)}</div>`:'')+open.join('')+(more.length?`<details class="ref-more"><summary>Show all ${ordinary.length}</summary>${more.join('')}</details>`:'');}
const WS_ICONS={
  anatomy:'<path d="M12 3v18M8 7c0-2 8-2 8 0s-8 3-8 5 8 3 8 5-8 2-8 0"/>',
  rom:'<path d="M5 19h14M5 19V5M5 19l11-11"/><path d="M11 19a6 6 0 0 0-1.8-4.2"/>',
  strength:'<path d="M6 12h12M4 9v6M7 7v10M17 7v10M20 9v6"/>',
  special:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  reflex:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  palpation:'<path d="M18 11V6a2 2 0 0 0-4 0v4M14 10V4a2 2 0 0 0-4 0v6M10 10V6a2 2 0 0 0-4 0v8a6 6 0 0 0 12 0v-3z"/>',
  neuro:'<circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 7.5V12m0 0l-4.5 4M12 12l4.5 4"/>',
  vestibular:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  gait:'<circle cx="13" cy="4" r="2"/><path d="M9 21l2-6 3 2v4M10 10l3-2 3 3M7 13l3-3"/>',
  screen:'<circle cx="12" cy="5" r="2"/><path d="M4 9h16M12 9v6m0 0l-4 6m4-6l4 6"/>',
  imaging:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M7 8h.01M17 16h.01"/>',
  cases:'<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
  games:'<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>',
  docs:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
};
const WORKSPACE_FLOW=[
  {id:'anatomy',order:1,title:'Anatomy & Mechanics',desc:'3D bones, muscles, joint mechanics & manual therapy glides',icon:WS_ICONS.anatomy},
  {id:'rom',order:2,title:'Range of Motion',desc:'Active & passive ROM demonstrations with goniometry',icon:WS_ICONS.rom},
  {id:'strength',order:3,title:'Strength & MMT',desc:'Manual muscle testing positions, stabilization & grading',icon:WS_ICONS.strength},
  {id:'special',order:4,title:'Special Tests',desc:'Orthopedic provocative & diagnostic tests',icon:WS_ICONS.special},
  {id:'reflex',order:5,title:'Reflexes & Sensation',desc:'Deep tendon reflexes, dermatomes & myotomes',icon:WS_ICONS.reflex},
  {id:'palpation',order:6,title:'Palpation',desc:'Surface anatomy landmarks & palpation guidance',icon:WS_ICONS.palpation},
  {id:'neuro',order:7,title:'Neuroscience & Pathways',desc:'Peripheral nerves, tracts & neuroanatomy explorer',icon:WS_ICONS.neuro},
  {id:'vestibular',order:8,title:'Vestibular & Eyes',desc:'Oculomotor exams, HINTS & inner-ear mechanics',icon:WS_ICONS.vestibular},
  {id:'gait',order:9,title:'Gait & Balance',desc:'Recorded gait cycles, deviations & posture assessment',icon:WS_ICONS.gait},
  {id:'screen',order:10,title:'Movement Screens',desc:'Scored movement screening & functional tasks',icon:WS_ICONS.screen},
  {id:'imaging',order:11,title:'Imaging',desc:'Radiographs, MRI & anatomical correlation',icon:WS_ICONS.imaging},
  {id:'cases',order:12,title:'Clinical Cases',desc:'Interactive patient cases & clinical reasoning',icon:WS_ICONS.cases},
  {id:'games',order:13,title:'Learning Games',desc:'Quick-fire recall & interactive anatomy building',icon:WS_ICONS.games},
  {id:'docs',order:14,title:'Documentation & Practice',desc:'EMR documentation, HEP, goals, billing & evidence tools',icon:WS_ICONS.docs},
];
const FLOW_BY_ID=Object.fromEntries(WORKSPACE_FLOW.map(entry=>[entry.id,entry]));
const READINESS_ORDER={reference:0,practice:1,beta:2};
function classifyWorkspace(asset){
  const kind=asset.launch?.kind||asset.kind||'';
  if(asset.formatId==='game'||kind==='game')return 'games';
  if(kind==='case'||asset.topicId==='clinical-cases')return 'cases';
  if(kind==='move-case'||asset.topicId==='movement-screens')return 'screen';
  if(kind==='imaging'||asset.topicId==='imaging')return 'imaging';
  if(kind==='emr-tool'||asset.topicId==='documentation'||asset.topicId==='measurement-evidence')return 'docs';
  if(kind==='neuro'||asset.topicId==='neuroscience')return 'neuro';
  if(asset.topicId==='vestibular'||asset.topicId==='eye-examination'||kind==='eyes'||kind==='vestibular')return 'vestibular';
  if(asset.topicId==='gait-balance'||asset.topicId==='posture'||kind==='gait'||kind==='posture')return 'gait';
  if(asset.topicId==='range-of-motion')return 'rom';
  if(asset.topicId==='strength')return 'strength';
  if(asset.topicId==='special-tests')return 'special';
  if(asset.topicId==='reflexes-sensation')return 'reflex';
  if(asset.topicId==='palpation')return 'palpation';
  if(kind==='joint'||kind==='anatomy'||['anatomy','joint-mechanics','muscle-function','manual-therapy'].includes(asset.topicId))return 'anatomy';
  return 'docs';
}
function buildWorkspaces(items){
  const buckets=new Map();
  for(const asset of items){
    const id=classifyWorkspace(asset);
    const list=buckets.get(id);
    if(list)list.push(asset);else buckets.set(id,[asset]);
  }
  return [...buckets.entries()].map(([id,list])=>{
    const meta=FLOW_BY_ID[id]||FLOW_BY_ID.docs;
    let primary=list[0],best=readinessTier(primary);
    for(const item of list){
      const t=readinessTier(item);
      if(READINESS_ORDER[t.tone]<READINESS_ORDER[best.tone]){primary=item;best=t;}
    }
    return {...meta,items:list,primary,tier:best};
  }).sort((a,b)=>a.order-b.order);
}
function stripRegionPrefix(title,regionName){
  if(!regionName)return title;
  const escaped=regionName.replace(/[.*+?^${}()|[\]\\]/gu,'\\$&');
  const stripped=String(title||'').replace(new RegExp(`^${escaped}\\s*(?:—|–|:|-|·)\\s*`,'iu'),'').trim();
  return stripped||title;
}
let refViewMode='workspaces';
function workspaceRow(ws,regionName=''){
  const count=ws.items.length;
  return `<li class="ws-entry" data-ws-id="${ws.id}"><div class="ws-row"><span class="ws-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ws.icon}</svg></span><div class="ws-info"><span class="ws-title">${esc(ws.title)}</span><p class="ws-desc">${esc(ws.desc)}</p></div><div class="ws-actions"><span class="ws-status" data-tone="${ws.tier.tone}"><span class="ws-dot" aria-hidden="true"></span>${esc(ws.tier.label==='Preview · BETA'?'Preview':ws.tier.label)}</span>${count>1?`<button type="button" class="ws-toggle" data-ws-toggle="${ws.id}" aria-expanded="false">${count} inside <span class="ws-chev" aria-hidden="true">▸</span></button>`:''}<a class="ws-open" href="#/activity/${ws.primary.id}">Open →</a></div></div>${count>1?`<div class="ws-drawer" data-ws-drawer="${ws.id}" hidden><ul class="ws-presets">${ws.items.map(asset=>`<li><a href="#/activity/${asset.id}"><span>${esc(regionName?stripRegionPrefix(asset.title,regionName):asset.title)}</span>${!regionName&&regionLabel(asset)?`<small>${esc(regionLabel(asset))}</small>`:''}</a></li>`).join('')}</ul></div>`:''}</li>`;
}
function emrSidebar(page,activeId=''){
  const isOverview=page==='home';
  const regionLinks=REGIONS.map(r=>{
    const wsCount=buildWorkspaces(LIBRARY.filter({region:r.id})).length;
    const active=page==='region'&&activeId===r.id;
    return `<a class="sb-item${active?' active':''}" href="#/region/${r.id}" ${active?'aria-current="page"':''}><span>${esc(r.label)}</span><span class="sb-cnt" title="${r.count} resources">${wsCount}</span></a>`;
  }).join('');
  const shelfBlocks=SECTIONS.map((s,idx)=>{
    const activeHere=(page==='section'&&activeId===s.id)||s.topics.some(t=>page==='topic'&&activeId===t.id);
    return `<details class="sb-shelf"${idx===0||activeHere?' open':''}><summary><span>${esc(s.label)}</span></summary><div class="sb-shelf-topics">${s.topics.map(t=>{
      const active=page==='topic'&&activeId===t.id;
      return `<a class="sb-item${active?' active':''}" href="#/topic/${t.id}" ${active?'aria-current="page"':''}><span>${esc(t.label)}</span><span class="sb-cnt">${t.count}</span></a>`;
    }).join('')}</div></details>`;
  }).join('');
  const formatLinks=FORMATS.map(f=>{
    const active=page==='library'&&query.format===f.id;
    return `<a class="sb-item${active?' active':''}" href="#/library?format=${f.id}" ${active?'aria-current="page"':''}><span>${esc(f.label)}</span><span class="sb-cnt">${f.resourceCount}</span></a>`;
  }).join('');
  return `<aside class="emr-sidebar" id="emr-sidebar" aria-label="Library navigation"><div class="sb-top"><a href="#/home" class="sb-brand" aria-label="DevPT home"><img src="${media.logo}" alt="DevPT" width="96" height="30"></a><span class="sb-badge">Beta</span><button type="button" class="sb-close" data-sidebar-close aria-label="Close navigation">${icon('close')}</button></div><div class="sb-scroll"><div class="sb-group"><a class="sb-item${isOverview?' active':''}" href="#/home" ${isOverview?'aria-current="page"':''}><span>Overview</span><span class="sb-cnt">${REGIONS.length} regions</span></a><a class="sb-item${page==='saved'?' active':''}" href="#/saved" ${page==='saved'?'aria-current="page"':''}><span>Saved resources</span><span class="sb-cnt" data-saved-count>${saved.length}</span></a></div>${REGIONS.length?`<div class="sb-group"><div class="sb-label">Body Regions</div>${regionLinks}</div>`:''}${SECTIONS.length?`<div class="sb-group"><div class="sb-label">Clinical Domains</div>${shelfBlocks}</div>`:''}${FORMATS.length?`<div class="sb-group"><div class="sb-label">Formats</div>${formatLinks}</div>`:''}</div><div class="sb-foot"><a href="/simlab/">simLAB</a><a href="/emrs/">EMRs</a><a href="/3dpain/">3Dpain</a><a href="#/faculty">Faculty</a><a href="#/contact">Contact</a></div></aside><div class="sb-backdrop" data-sidebar-close hidden></div>`;
}
/** A region page lists its clinical workspaces in consistent order; a topic page lists its regions. */
function referencePage(kind,id){
  const region=kind==='region',entry=region?regionById(id):topicById(id);
  if(!entry)return missing(region?'Region unavailable':'Topic unavailable','Choose a region or topic from the library.');
  const items=LIBRARY.filter({[kind]:id}),by=region?'topic':'region',order=region?SUBJECT_TOPICS:REGIONS;
  const workspaces=region?buildWorkspaces(items):[];
  const familyView=items.some(item=>item.studyFamily);
  const parts=familyView?[{id:'studies',label:'Studies and resources',items}]:LIBRARY.partition(items,by,order);
  if(!familyView&&!region){for(const [scope,label] of [['nonregional','Methods and tools'],['unassigned','Region not assigned']]){const scoped=items.filter(item=>item.regionScope===scope);if(scoped.length)parts.push({id:scope,label,scope,items:scoped});}}
  const extraFormats=[];
  if(!familyView&&region){
    const assigned=new Set(parts.flatMap(part=>part.items.map(item=>item.id)));
    for(const format of FORMATS){const remaining=items.filter(item=>!assigned.has(item.id)&&item.formatId===format.id);if(remaining.length){parts.push({id:'format-'+format.id,label:format.label,formatId:format.id,items:remaining});extraFormats.push({format,count:remaining.length});}}
  }
  const shelf=!region&&sectionById(entry.sectionId);
  const partLabel=region&&!parts.some(part=>part.formatId)?(parts.length===1?'topic':'topics'):(parts.length===1?'section':'sections');
  const partHeading=part=>{
    if(part.id==='studies')return esc(part.label);
    const href=part.formatId?`#/library?region=${id}&format=${part.formatId}`:part.scope?`#/library?scope=${part.scope}`:`#/${by}/${part.id}`;
    return `<a href="${href}">${part.scope?'':part.formatId?icon('book'):mark(by,part.id)}${esc(part.label)}</a>`;
  };
  const partSection=(part,tag,groupTag)=>`<section class="ref-section" id="part-${part.id}" aria-labelledby="heading-${part.id}"><${tag} id="heading-${part.id}" class="ref-part-title">${partHeading(part)}<span class="ref-count">${countLabel(part.items)}</span></${tag}>${sectionBody(part.items,groupTag)}</section>`;
  const chapters=region&&!familyView&&SECTIONS.length?[...SECTIONS.map(section=>({label:section.label,parts:parts.filter(part=>part.sectionId===section.id)})),{label:ALSO,parts:parts.filter(part=>!sectionById(part.sectionId))}].filter(chapter=>chapter.parts.length):null;
  const showWorkspaces=region&&workspaces.length>0&&refViewMode==='workspaces';
  const modeToggle=region&&workspaces.length>0?`<div class="view-toggle" role="group" aria-label="View density"><button type="button" data-ref-mode="workspaces" class="${showWorkspaces?'active':''}" aria-pressed="${showWorkspaces?'true':'false'}">Workspaces</button><button type="button" data-ref-mode="all" class="${!showWorkspaces?'active':''}" aria-pressed="${!showWorkspaces?'true':'false'}">All items</button></div>`:'';
  const extraFormatsNote=extraFormats.length?`<div class="ws-also"><span>${ALSO}</span>${extraFormats.map(({format,count})=>`<a href="#/library?region=${id}&format=${format.id}">${esc(format.label)} (${count})</a>`).join('')}</div>`:'';
  const bodyHtml=showWorkspaces
    ?`<section class="ws-section" data-ref-workspaces aria-label="${esc(entry.label)} workspaces"><h2 class="emr-section-label">Clinical flow</h2><ul class="ws-list">${workspaces.map(ws=>workspaceRow(ws,entry.label)).join('')}</ul>${extraFormatsNote}</section>`
    :`<div class="ref-all-items" data-ref-all>${parts.length>1?`<nav class="ref-jump" aria-label="${region&&!parts.some(part=>part.formatId)?'Topics':'Sections'} on this page">${parts.map(part=>`<button type="button" data-jump="part-${part.id}">${mark(by,part.id,'mark-chip')}${esc(part.label)} <span>${part.items.length}</span></button>`).join('')}</nav>`:''}<p class="ref-none" data-filter-empty hidden>No ${esc(entry.label.toLowerCase())} resources match.</p>${chapters?chapters.map(chapter=>`<div class="ref-chapter"><h2 class="ref-chapter-title">${esc(chapter.label)}</h2>${chapter.parts.map(part=>partSection(part,'h3','h4')).join('')}</div>`).join(''):parts.map(part=>partSection(part,'h2','h3')).join('')}</div>`;
  return `<main class="main wrap ref-page" id="main" tabindex="-1"><div class="page-band"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/${kind}s">${region?'Regions':'Topics'}</a>${icon('chevron')}${shelf?`<a href="#/section/${shelf.id}">${esc(shelf.label)}</a>${icon('chevron')}`:''}<span>${esc(entry.label)}</span></nav><div class="page-head ref-head"><div><h1>${esc(entry.label)}</h1><span class="activity-meta">${region&&workspaces.length?`${workspaces.length} ${workspaces.length===1?'workspace':'workspaces'} · `:''}${countLabel(items)}${!region?` · ${parts.length} ${partLabel}`:''}</span></div><div class="actions">${modeToggle}<button class="button small secondary" data-report>${icon('flag')} Report</button><button class="button small secondary" data-share-route="${kind}/${id}" data-share-title="${esc(entry.label)}">${icon('share')} Share</button></div></div><label class="search-box ref-filter">${icon('filter')}<input type="search" data-filter-page placeholder="Filter ${esc(entry.label.toLowerCase())}" aria-label="Filter ${esc(entry.label)} resources" autocomplete="off"></label></div>${bodyHtml}</main>`;
}
function indexCard(kind,entry){const items=LIBRARY.filter({[kind]:entry.id}),other=kind==='region'?SUBJECT_TOPICS:REGIONS,by=kind==='region'?'topic':'region';const names=other.filter(part=>items.some(asset=>LIBRARY.has(asset,by,part.id))).map(part=>part.label);const model=kind==='region'&&regionModel(entry.id);return `<a href="${items.length===1?`#/activity/${items[0].id}`:`#/${kind}/${entry.id}`}" class="ref-card ${kind}-card" aria-label="${esc(entry.label)}, ${countLabel(items)}">${model?`<span class="ref-card-media" data-turn="${model.video}"><img src="${model.poster}" alt="" width="480" height="360" loading="lazy" decoding="async"></span>`:kind==='topic'?`<span class="ref-card-glyph">${glyph(entry.id)}</span>`:''}<span class="ref-card-title"><strong>${esc(entry.label)}</strong><span class="ref-count" title="${items.length} resources">${items.length}</span></span><span class="ref-card-topics">${esc(names.slice(0,5).join(' · '))}${names.length>5?` · +${names.length-5}`:''}</span>${entry.familyCount<items.length?`<small class="variant-total">${entry.familyCount} ${entry.familyCount===1?'study group':'study groups'}</small>`:''}</a>`;}
/** A topic's link and count, as a chip. A topic with one resource opens that resource, as its card does. */
const topicHref = topic => {const items=LIBRARY.filter({topic:topic.id});return items.length===1?`#/activity/${items[0].id}`:`#/topic/${topic.id}`;};
const topicChip = topic => `<li><a class="topic-chip" href="${topicHref(topic)}" aria-label="${esc(topic.label)}, ${countLabel(LIBRARY.filter({topic:topic.id}))}">${mark('topic',topic.id,'mark-chip')}<span>${esc(topic.label)}</span><span class="chip-count">${topic.familyCount<topic.resourceCount?topic.familyCount+' study groups':topic.count}</span></a></li>`;
/** Home: the sections in course order, each a row of its topics. */
function shelfRows(){const also=unshelved();return `<ol class="shelves">${SECTIONS.map(section=>`<li class="shelf"><h3 class="shelf-title"><a href="#/section/${section.id}">${esc(section.label)}</a><span class="shelf-total">${section.count} resources${section.familyCount<section.count?` · ${section.familyCount} study groups`:''}</span></h3><ul class="shelf-topics">${section.topics.map(topicChip).join('')}</ul></li>`).join('')}</ol>${also.length?`<div class="shelf-also"><span>${ALSO}</span><ul class="shelf-topics">${also.map(topicChip).join('')}</ul></div>`:''}`;}
/** Topics under their sections; a section's own page shows just its topics. */
function shelvedIndex(only){const grid=topics=>`<div class="ref-grid topics">${topics.map(topic=>indexCard('topic',topic)).join('')}</div>`,also=unshelved();return `<main class="main wrap" id="main" tabindex="-1"><div class="page-band">${only?`<nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/topics">Topics</a>${icon('chevron')}<span>${esc(only.label)}</span></nav>`:''}<div class="page-head"><div><h1>${only?esc(only.label):'By topic'}</h1>${only?`<span class="activity-meta">${only.count} resources${only.familyCount<only.count?` · ${only.familyCount} study groups`:''} · ${only.topics.length} ${only.topics.length===1?'topic':'topics'}</span>`:''}</div><a href="#/library" class="button secondary small">${icon('search')} Search</a></div></div>${only?grid(only.topics):`<p class="shelf-note">Resources can appear in more than one topic. Section totals count each resource once.</p><div class="shelf-blocks">${SECTIONS.map(section=>`<section class="shelf-block" aria-labelledby="shelf-${section.id}"><h2 id="shelf-${section.id}"><a href="#/section/${section.id}">${esc(section.label)}</a><span class="ref-count">${section.count}</span></h2>${grid(section.topics)}</section>`).join('')}${also.length?`<section class="shelf-block shelf-block-also" aria-labelledby="shelf-also"><h2 id="shelf-also">${ALSO}</h2>${grid(also)}</section>`:''}</div>`}${formatBrowse()}</main>`;}
function indexPage(kind){if(kind==='topic'&&SECTIONS.length)return shelvedIndex();const list=kind==='region'?REGIONS:SUBJECT_TOPICS;return `<main class="main wrap" id="main" tabindex="-1"><div class="page-band"><div class="page-head"><h1>${kind==='region'?'By region':'By topic'}</h1><a href="#/library" class="button secondary small">${icon('search')} Search</a></div></div><div class="ref-grid ${kind==='topic'?'topics':''}">${list.map(entry=>indexCard(kind,entry)).join('')}</div>${kind==='region'?scopeBrowse():formatBrowse()}</main>`;}
// Home hero: four live tiles, each a doorway to its topic. Everything moves on the compositor (transform and opacity),
// the movement loop starts only after load, and all of it pauses off screen, in background tabs and for reduced motion.
// Each tile is a short loop rendered from simLAB's own models and simPACS imaging. Posters paint with the page; a tile's
// clip loads only after the page has loaded, while that tile is on screen, and never on Save-Data or reduced motion.
const HERO_TILES = [['anatomy','Anatomy','hero-anatomy'],['range-of-motion','Range of motion','hero-movement'],['vestibular','Vestibular','hero-vestibular'],['imaging','Imaging','hero-imaging']];
function heroTiles(){return `<nav class="hero-tiles" aria-label="Explore by topic">${HERO_TILES.map(([id,label,clip])=>`<a href="#/topic/${id}" class="hero-tile tile-${id}" aria-label="${label}: ${esc(topicById(id)?.label||label)}"><span class="tile-art" aria-hidden="true"><img src="/assets/library/${clip}.webp" alt="" width="480" height="360" decoding="async"><video muted loop playsinline preload="none" data-src="/assets/library/${clip}" aria-hidden="true"></video></span><span class="tile-label"><i></i>${label}</span></a>`).join('')}</nav>`;}
// Region and topic headers: each opens on its own short simLAB loop, different from the hero's, rendered from the
// resource it links to. Same loading rules as the hero tiles. A single-resource topic opens that resource and has none. [clip, resource it shows, caption]
const SECTION_TILES = {
 region:{'head-neck':['joint-cervical-flexion','Cervical flexion'],shoulder:['joint-shoulder-coupled-elevation','Arm elevation'],'elbow-hand':['joint-fingers-grip-comparison','Grip'],thorax:['joint-thoracic-rotation-right','Thoracic rotation'],lumbopelvic:['joint-lumbar-sidebend-left','Lumbar side bend'],hip:['joint-hip-abduction','Hip abduction'],knee:['joint-knee-terminal-extension','Screw-home'],'ankle-foot':['joint-ankle-dorsiflexion','Dorsiflexion'],'whole-body':['transfers-chair','Sit to stand']},
 topic:{anatomy:['anatomy-shoulder','Shoulder, layer by layer'],imaging:['imaging-knee','Knee: X-ray, CT, MRI','hero-imaging'],'joint-mechanics':['joint-foot-subtalar-inversion','Subtalar inversion'],'manual-therapy':['joint-shoulder-gh-posterior-glide','GH posterior glide'],'muscle-function':['muscle-hip-gluteus-medius','Gluteus medius'],'range-of-motion':['exam-arom-knee-flexion','Knee flexion','head-topic-range-of-motion-knee'],strength:['exam-strength-mmt-hip-abduction','Hip abduction MMT'],'reflexes-sensation':['exam-reflex-reflex-patellar','Patellar reflex'],'special-tests':['exam-special-lachman','Lachman'],palpation:['palpation-lateral','Lateral hip'],'gait-balance':['gait','Normal gait','head-topic-gait-balance-recorded'],'function-exercise':['exercises-forward-lunge','Forward lunge'],'movement-screens':['screen-fms-deep-squat-deep-squat','FMS deep squat'],vestibular:['eye-bppv-posterior','Dix-Hallpike'],'eye-exam':['eye-movements-normal','Smooth pursuit']}
};
function sectionTile(kind,id){const tile=SECTION_TILES[kind]?.[id];if(!tile)return '';const [activity,caption,file=`head-${kind}-${id}`]=tile,asset=byId(activity),tag=asset?'a':'span';return `<${tag} class="section-tile"${asset?` href="#/activity/${asset.id}" aria-label="Open ${esc(asset.title)}"`:' aria-hidden="true"'}><span class="tile-art" aria-hidden="true"><img src="/assets/library/${file}.webp" alt="" width="480" height="360" decoding="async"><video muted loop playsinline preload="none" data-src="/assets/library/${file}" aria-hidden="true"></video></span><span class="tile-label"><i></i>${esc(caption)}</span></${tag}>`;}
const LIVE_TILES = '.hero-tile,.section-tile';
let liveTiles=null;
function startLive(){const tiles=[...document.querySelectorAll(LIVE_TILES)];if(!tiles.length||prefers('(prefers-reduced-motion: reduce)')||navigator.connection?.saveData)return;const shown=new Set(),type=document.createElement('video').canPlayType('video/webm; codecs="vp9"')?'.webm':'.mp4';const play=tile=>{const video=tile.querySelector('video');if(!video.src)video.src=video.dataset.src+type;video.play().then(()=>tile.classList.add('video-on')).catch(()=>{});};const sync=()=>tiles.forEach(tile=>shown.has(tile)&&!document.hidden?play(tile):tile.querySelector('video').pause());const seen=new IntersectionObserver(entries=>{for(const entry of entries)entry.isIntersecting?shown.add(entry.target):shown.delete(entry.target);sync();},{threshold:.25});tiles.forEach(tile=>seen.observe(tile));document.addEventListener('visibilitychange',sync);liveTiles={stop(){seen.disconnect();document.removeEventListener('visibilitychange',sync);tiles.forEach(tile=>tile.querySelector('video').pause());}};}
document.addEventListener('devpt:before-render',()=>{liveTiles?.stop();liveTiles=null;});
document.addEventListener('devpt:render',()=>{if(!document.querySelector(LIVE_TILES))return;if(document.readyState==='complete')startLive();else addEventListener('load',()=>{if(!liveTiles)startLive();},{once:true});});
const QUICK_START_PATHS = [
  ['Hip exam essentials','#/region/hip'],
  ['Range of motion','#/topic/range-of-motion'],
  ['Gait & balance','#/topic/gait-balance'],
  ['Vestibular & eyes','#/topic/vestibular'],
  ['Clinical cases','#/topic/clinical-cases'],
  ['Documentation & EMR','#/topic/documentation'],
];
function quickStartStrip(){return `<nav class="quick-start" aria-label="Quick-start collections"><span class="quick-start-label">Quick start</span><ul>${QUICK_START_PATHS.map(([label,href])=>`<li><a href="${href}">${esc(label)} ${icon('chevron')}</a></li>`).join('')}</ul></nav>`;}
let homeTab = 'regions';
function atlasCard(region){
  const items=LIBRARY.filter({region:region.id}),wsCount=buildWorkspaces(items).length,model=regionModel(region.id);
  return `<a href="${items.length===1?`#/activity/${items[0].id}`:`#/region/${region.id}`}" class="atlas-card" aria-label="${esc(region.label)}, ${countLabel(items)}"><span class="atlas-thumb"${model?` data-turn="${model.video}"`:''}>${model?`<img src="${model.poster}" alt="" width="480" height="360" loading="lazy" decoding="async">`:''}</span><span class="atlas-meta"><strong class="atlas-title">${esc(region.label)}</strong><span class="atlas-cnt">${wsCount} ${wsCount===1?'workspace':'workspaces'}</span></span></a>`;
}
function home(pending=false){
  const shells=n=>Array.from({length:n},()=>'<span class="atlas-card atlas-shell" aria-hidden="true"><span class="atlas-thumb"></span><span class="shell-line"></span></span>').join('');
  const allWorkspaces=pending?[]:buildWorkspaces(LISTED);
  return `<main class="main wrap ref-home emr-home" id="main" tabindex="-1"><header class="emr-page-head"><div><h1 id="hero-title">Reference library</h1><p class="emr-page-sub">${pending?'Loading catalog…':`${allWorkspaces.length} core workspaces · ${LISTED.length.toLocaleString()} resources · ${LIBRARY.counts(LISTED).familyCount.toLocaleString()} Study groups · ${REGIONS.length} body regions`}</p></div>${searchBox('Search, for example Lachman, posterior glide or HINTS')}</header>${pending?'':quickStartStrip()}<section id="home-regions-panel" aria-labelledby="regions-title"><div class="section-heading"><h2 id="regions-title" class="emr-section-label">Body regions</h2><a class="text-link" href="#/regions">All regions ${icon('arrow')}</a></div><div class="atlas-grid" ${pending?'aria-busy="true"':''}>${pending?shells(REGION_MODELS.length):REGIONS.map(atlasCard).join('')}</div>${pending?'':scopeBrowse()}</section>${pending?'':`<section class="ws-section" aria-labelledby="workspaces-title"><div class="section-heading"><h2 id="workspaces-title" class="emr-section-label">Core workspaces</h2><a class="text-link" href="#/library">Search all ${LISTED.length.toLocaleString()} items ${icon('arrow')}</a></div><ul class="ws-list">${allWorkspaces.map(ws=>workspaceRow(ws)).join('')}</ul></section>`}${pending?'':formatBrowse()}<section class="home-products section"><div class="section-heading"><h2 class="emr-section-label">Go further</h2><a class="text-link" href="#/products">Products ${icon('arrow')}</a></div>${productStrip()}</section></main>`;
}
const READINESS_RANK = { reference: 0, practice: 1, beta: 2 };
function sortStudyGroups(groups,mode){
  if(!mode||mode==='recommended')return groups;
  const rank = g => Math.min(...g.items.map(item => READINESS_RANK[readinessTier(item).tone] ?? 2));
  return [...groups].sort((a,b)=>{
    if(mode==='readiness'){const d=rank(a)-rank(b);if(d)return d;}
    return String(a.label||'').localeCompare(String(b.label||''));
  });
}
function results(){const found=search(query),groups=sortStudyGroups(LIBRARY.studyGroups(found),query.sort),shown=groups.slice(0,query.limit),sort=query.sort||'recommended';return `<div class="results-line"><span>${countLabel(found)}</span><label class="results-sort"><span>Sort</span><select id="sort-select" aria-label="Sort results"><option value="recommended" ${sort==='recommended'?'selected':''}>Recommended</option><option value="title" ${sort==='title'?'selected':''}>A–Z</option><option value="readiness" ${sort==='readiness'?'selected':''}>Ready first</option></select></label></div>${found.length?`<ul class="ref-results">${shown.map(group=>studyRow(group)).join('')}</ul>${groups.length>shown.length?`<button class="button secondary small ref-show-more" data-show-more>Show ${Math.min(120,groups.length-shown.length)} more study groups</button>`:''}`:`<div class="empty"><h2>No matching resources</h2><button class="button secondary" data-clear-filters>Clear search</button></div>`}`;}
function library(){
  const options=(entries,current)=>entries.map(entry=>`<option value="${entry.id}" ${current===entry.id?'selected':''}>${esc(entry.label)}</option>`).join('');
  const topicOptions=SECTIONS.length?SECTIONS.map(section=>`<optgroup label="${esc(section.label)}">${options(section.topics,query.topic)}</optgroup>`).join('')+(unshelved().length?`<optgroup label="${ALSO}">${options(unshelved(),query.topic)}</optgroup>`:''):options(SUBJECT_TOPICS,query.topic);
  return `<main class="main wrap" id="main" tabindex="-1"><div class="page-band"><div class="page-head"><h1>Search the library</h1><a href="#/regions" class="text-link">Browse regions ${icon('arrow')}</a></div><p class="browse-note">Combine a subject, body region and format. Related variants are grouped; each variant keeps its own resource link.</p></div><section class="compact-library" aria-label="Resources"><div class="search-row library-facets"><label class="search-box">${icon('search')}<input type="search" id="library-search" placeholder="Search resources…" aria-label="Search resources" value="${esc(query.q)}" autocomplete="off"></label><label class="facet-control"><span>Body region</span><select id="region-select" class="sort" aria-label="Filter by region"><option value="">All regions</option>${options(REGIONS,query.region)}</select></label><label class="facet-control"><span>Subject topic</span><select id="topic-select" class="sort" aria-label="Filter by topic"><option value="">All topics</option>${topicOptions}</select></label><label class="facet-control"><span>Format</span><select id="format-select" class="sort" aria-label="Filter by format"><option value="">All formats</option>${options(FORMATS,query.format)}</select></label><label class="facet-control"><span>Scope</span><select id="scope-select" class="sort" aria-label="Filter by scope"><option value="">All scopes</option>${options([{id:'regional',label:'Regional'},{id:'whole-body',label:'Whole body'},{id:'nonregional',label:'Methods and tools'},{id:'unassigned',label:'Region not assigned'}],query.scope)}</select></label></div><div id="library-results" aria-live="polite">${results()}</div></section></main>`;
}
function player(asset){return `<div class="player native-player" role="region" aria-label="Interactive resource player" data-player-asset="${asset.id}">${asset.nativeAvailable===false?'':`<div class="native-view-tools"><p class="native-loading" role="status" hidden>Loading resource…</p><button type="button" class="button small secondary" data-player-screen aria-expanded="false" aria-controls="native-resource-stage" title="Expand resource">${icon('expand')}<span>Expand resource</span></button></div>`}<div id="native-resource-stage" class="player-stage native-stage">${visual(asset)}${asset.nativeAvailable===false?`<div class="native-unavailable"><strong>${localReview?'Not available locally':'Resource unavailable'}</strong><details><summary>Details</summary><p>${esc(asset.availabilityNote||'Requires the local simPACS service.')}</p></details></div>`:`<div class="native-launch"><button class="button" data-launch-native="${asset.id}">${icon('play')} Open resource</button></div>`}<span class="stage-watermark">devpt.app</span></div><div class="native-recovery" hidden><p class="native-status" role="status"></p><div class="actions"><button class="button small secondary" data-player-retry>Retry</button><a class="button small secondary" data-player-direct target="_blank" rel="noopener">Open full view</a></div></div></div>`;}
function launchNative(id){
  if(window.DEVPT_STATIC_RENDER)return;
  const asset=playerAsset(id),shell=document.querySelector(`[data-player-asset="${id}"]`);
  if(!asset||!shell||asset.nativeAvailable===false||shell.querySelector('iframe'))return;
  const url=nativeURL(asset);
  delete shell.dataset.connected;delete shell.dataset.pendingRetainedFrom;
  shell.querySelector('.native-stage').innerHTML=`<iframe class="native-frame" src="${esc(url.href)}" title="${esc(asset.title)} interactive resource" allow="fullscreen" referrerpolicy="origin"></iframe>`;
  shell.classList.add('native-active');
  const frame=shell.querySelector('iframe');
  frame.addEventListener('error',()=>{
    if(shell.isConnected&&shell.querySelector('iframe')===frame&&!shell.dataset.ready){
      const current=playerAsset(shell.dataset.playerAsset);
      if(current){clearTimeout(nativeTimer);showRecovery(shell,nativeURL(current),true);}
    }
  });
  const view=anatomyViewFromRoute(asset);
  if(view)shell.dataset.anatomyView=JSON.stringify(view);
  showRecovery(shell,url);
  if(phoneScreen()&&(asset===initialPlayerAsset?asset.fullscreen:opensFull(asset))||history.state?.devptPlayer==='fullscreen')playerScreen(true);
  scheduleRecovery(shell,url,id);
}
function showRecovery(shell,url,failed=false,reason){
  shell.querySelector('.native-recovery').hidden=!failed;shell.querySelector('.native-loading').hidden=failed;
  shell.querySelector('.native-stage').setAttribute('aria-busy',String(!failed));
  let status='';
  if(failed){
    if(reason==='webgl-unavailable')status='The 3D view could not start WebGL. Retry or open the full view.';
    else if(reason==='model-unavailable')status='The model could not load. Retry or open the full view.';
    else if(shell.dataset.connected)status='The player connected, but the resource has not opened. Retry or open the full view.';
    else status='The resource did not connect. Retry or open it directly.';
  }
  shell.querySelector('.native-status').textContent=status;shell.querySelector('[data-player-direct]').href=url.href;
  shell.dataset.loading=failed?'failed':'loading';
}
// A slow source keeps its renderer and model cache. Recovery is always explicit.
function scheduleRecovery(shell,url,id){clearTimeout(nativeTimer);nativeTimer=setTimeout(()=>{if(shell.isConnected&&!shell.dataset.ready&&shell.dataset.playerAsset===id)showRecovery(shell,url,true);},25000);}
function retryPlayer(){const shell=document.querySelector('.native-player.native-active');if(!shell)return;delete shell.dataset.ready;shell.querySelector('iframe')?.remove();launchNative(shell.dataset.playerAsset);}
// A movement or muscle study chosen inside the player becomes this page's resource: the band, details and address follow
// without touching the player.
function followPlayer(shell,activity){const next=typeof activity==='string'&&ASSETS.find(item=>item.nativeId===activity);const main=document.querySelector('#main');if(!next||!main||next.id===shell.dataset.playerAsset)return;shell.dataset.playerAsset=next.id;history.replaceState(history.state,'',routeHref('activity/'+next.id));renderedRouteKey=routeKey();refreshActivityBand(next);main.querySelector('.activity-details').outerHTML=activityDetails(next);const frame=shell.querySelector('iframe');if(frame)frame.title=`${next.title} interactive resource`;publishPage();}
// On a phone every interactive resource opens full screen, as a game takes the screen when play starts (owner direction,
// 24 October 2026: "that's really what the experience should be for mobile"). A case brief is a page of text and stays in
// the page. The test matches the player's own (simLAB gameScreen.wantsFullScreen).
const phoneScreen=()=>matchMedia('(pointer: coarse)').matches||innerWidth<700;
// Owner direction, 23 November 2026: "stop the auto-launch on phones". A resource page there shows its poster and Open
// resource; the player, which can be a download of tens of megabytes, starts when that is pressed and then takes the
// screen as above. A player that is already running is kept, and Back into an expanded player still reopens it.
// The build's static render has no screen to ask about and never starts a player.
const autoLaunch=()=>!window.DEVPT_STATIC_RENDER&&(!phoneScreen()||history.state?.devptPlayer==='fullscreen');
const opensFull=asset=>(asset.launch?.kind??asset.kind)!=='case';
// The page's full view only, never the browser's own full screen, on a touch screen: there the browser closes its full
// screen on a downward swipe, and a one-finger drag down to turn a model is exactly that swipe (owner report, 25 October 2026).
const browserFullscreen=()=>!matchMedia('(pointer: coarse)').matches;
// A game played full screen (owner direction, 23 October 2026: on a phone the embedded view is too small to play in). The player asks for the screen, which a frame cannot take itself: its box covers the window, and the browser's own full screen is asked for where it allows it (iPhone Safari allows it for video only). Back, Escape or the game's switch returns the page.
let playerHistory=false,exitingPlayerView=null,playerEntryHash=null,playerReturnFocus=null,playerReturnScroll=null;
const playerInertSiblings=new Map();
function releasePlayerPage(){for(const [element,inert]of playerInertSiblings)element.inert=inert;playerInertSiblings.clear();}
function isolatePlayer(shell){releasePlayerPage();for(let branch=shell;branch&&branch!==document.body;branch=branch.parentElement)for(const sibling of branch.parentElement?.children||[])if(sibling!==branch&&sibling instanceof HTMLElement){playerInertSiblings.set(sibling,sibling.inert);sibling.inert=true;}}
function updatePlayerScreenButton(shell,on){const button=shell?.querySelector('[data-player-screen]');if(!button)return;button.setAttribute('aria-expanded',String(on));button.innerHTML=icon(on?'close':'expand')+`<span>${on?'Back to page':'Expand resource'}</span>`;button.title=on?'Back to page (Escape)':'Expand resource';}
// A source-selected activity replaces the expanded entry, but the older inline
// entry is still underneath it. Capture the current source intent before Back.
function currentPlayerViewHash(){
 const shell=document.querySelector('.native-player.native-active'),asset=shell&&playerAsset(shell.dataset.playerAsset);
 if(!asset)return null;
 const current={shell,entryHash:playerEntryHash,path:'activity/'+asset.id,hash:routeHref('activity/'+asset.id)};
 if(!isAnatomyWorkspace(asset))return current;
 let raw;try{raw=JSON.parse(shell.dataset.anatomyView||'null');}catch{return current;}
 const view=validateAnatomyView(raw,asset)||anatomyViewFromRoute(asset);if(!view)return current;
 const params=new URLSearchParams();writeAnatomyViewParams(params,view);
 return{...current,hash:routeHref('activity/'+asset.id+'?'+params)};
}
function playerScreen(on,tell=false,fromHistory=false){
 const root=document.documentElement,shell=document.querySelector('.native-player.native-active'),frame=shell?.querySelector('iframe');
 on=!!(on&&shell);const changed=on!==root.classList.contains('player-fullscreen');
 if(on&&changed){playerEntryHash=!fromHistory&&history.state?.devptPlayer==='fullscreen'&&typeof history.state.devptPlayerEntry==='string'?history.state.devptPlayerEntry:routeKey();playerReturnFocus=document.activeElement instanceof HTMLElement&&document.activeElement!==document.body?document.activeElement:shell.querySelector('[data-player-screen]');playerReturnScroll={x:scrollX,y:scrollY};isolatePlayer(shell);}
 root.classList.toggle('player-fullscreen',on);shell?.classList.toggle('fullscreen',on);if(shell){shell.setAttribute('role',on?'dialog':'region');if(on)shell.setAttribute('aria-modal','true');else shell.removeAttribute('aria-modal');}updatePlayerScreenButton(shell,on);
 if(on){
   if(changed&&!shell.contains(document.activeElement))shell.querySelector('[data-player-screen]')?.focus({preventScroll:true});
   if(changed&&shell.requestFullscreen&&!document.fullscreenElement&&browserFullscreen())shell.requestFullscreen().catch(()=>{});
   if(!fromHistory&&!playerHistory&&history.state?.devptPlayer!=='fullscreen'){rememberNavigation();history.pushState({...history.state,devptPlayer:'fullscreen',devptPlayerEntry:playerEntryHash},'',location.href);}if(fromHistory&&history.state?.devptPlayer==='fullscreen'&&history.state.devptPlayerEntry!==playerEntryHash)history.replaceState({...history.state,devptPlayerEntry:playerEntryHash},'',location.href);playerHistory=true;
 }else{
   releasePlayerPage();
   if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
   if(changed){const target=playerReturnFocus?.isConnected?playerReturnFocus:shell?.querySelector('[data-player-screen]');if(playerReturnScroll)scrollTo(playerReturnScroll.x,playerReturnScroll.y);target?.focus({preventScroll:true});playerReturnFocus=null;playerReturnScroll=null;}
   if(playerHistory&&!fromHistory){exitingPlayerView=currentPlayerViewHash();playerHistory=false;history.back();}else playerHistory=false;playerEntryHash=null;
 }
 if(tell&&frame){const url=nativeURL(playerAsset(shell.dataset.playerAsset));frame.contentWindow.postMessage({type:'devpt-teaching-fullscreen',on},url.origin);}
}
// Native SimLab frames already relay an unhandled Escape through gameScreen.
// Handle Escape on the host's own controls as well, after a dialog or menu has first refusal.
document.addEventListener('keydown',event=>{if(event.key!=='Escape'||!document.documentElement.classList.contains('player-fullscreen')||document.querySelector('dialog[open]'))return;setTimeout(()=>{if(!event.defaultPrevented&&document.documentElement.classList.contains('player-fullscreen'))playerScreen(false,true);},0);});
// Browser fullscreen can end during OS/window changes. The app's full-window
// player remains owned by Exit, Back or navigation, independently of that API.
window.addEventListener('popstate',()=>{
 const wasPlayer=playerHistory,view=exitingPlayerView||(wasPlayer?currentPlayerViewHash():null);exitingPlayerView=null;
 const shell=document.querySelector('.native-player.native-active');
 if(history.state?.devptPlayer==='fullscreen'&&shell&&route().path==='activity/'+shell.dataset.playerAsset)playerScreen(true,true,true);
 else if(wasPlayer)playerScreen(false,true,true);
 // Reconcile only this fullscreen session's prior inline entry. A deliberate
 // jump to another resource or route keeps ownership of its new destination.
 if(view&&shell===view.shell&&routeKey()===view.entryHash&&location.pathname+location.search+location.hash!==view.hash){history.replaceState(history.state,'',view.hash);renderedRouteKey=routeKey();}
});
function sendNativeVisibility(visible){const shell=document.querySelector('.native-player.native-active'),frame=shell?.querySelector('iframe'),asset=shell&&playerAsset(shell.dataset.playerAsset);if(!frame||!asset)return;const [page,id]=route().path.split('/');visible=!!(visible&&page==='activity'&&playerAsset(id)?.id===asset.id&&shell.closest('#main'));const url=nativeURL(asset);frame.contentWindow.postMessage({type:'devpt-teaching-visibility',visible},url.origin);}
// Hash navigation takes ownership immediately, before its handler removes the
// old iframe. An already-queued frame update must not undo leaving that route.
function receiveNativeMessage(event){
 const shell=document.querySelector('.native-player.native-active'),frame=shell?.querySelector('iframe');
 if(!shell||!frame)return;
 const asset=playerAsset(shell.dataset.playerAsset);if(!asset)return;
 const url=nativeURL(asset);if(event.origin!==url.origin||event.source!==frame.contentWindow)return;
 const [page,id]=route().path.split('/'),active=page==='activity'&&playerAsset(id)?.id===asset.id&&!!shell.closest('#main');
 const message=event.data;
 // A parked clinical frame may finish preparing, but cannot navigate or expand the host.
 const connected=message?.type==='devpt-teaching-connected',ready=message?.type==='devpt-teaching-ready';
 if(shell.dataset.pendingRetainedFrom&&(connected||ready)&&message.activity===shell.dataset.pendingRetainedFrom){delete shell.dataset.pendingRetainedFrom;shell.dataset.connected='true';const view=cachedAnatomyView(shell,asset);frame.contentWindow.postMessage({type:'devpt-teaching-select',activity:asset.nativeId||asset.id,...(view?{view}:{})},url.origin);return;}
 if(message?.type==='devpt-teaching-failed'&&message.activity===asset.nativeId){
   delete shell.dataset.ready;clearTimeout(nativeTimer);showRecovery(shell,url,true,message.reason);return;
 }
 if(message?.type==='devpt-teaching-chrome'&&message.activity===asset.nativeId&&[0,1].includes(message.version)&&Object.keys(message).every(key=>['type','activity','version'].includes(key))){
   shell.dataset.nativeChrome=message.version===1?'study-v1':'';
   if(active&&message.version===1&&shell.querySelector('.native-view-tools')?.contains(document.activeElement))frame.focus({preventScroll:true});return;
 }
 if((connected||ready)&&message.activity===asset.nativeId){
   shell.dataset.connected='true';
   if(ready){
     shell.dataset.ready='true';shell.dataset.loading='ready';if(active)trackReadyResource(shell);clearTimeout(nativeTimer);
     shell.querySelector('.native-status').textContent='Ready';shell.querySelector('.native-recovery').hidden=true;shell.querySelector('.native-loading').hidden=true;shell.querySelector('.native-stage').setAttribute('aria-busy','false');
   }else if(shell.dataset.loading==='failed'){showRecovery(shell,url);scheduleRecovery(shell,url,asset.id);}
   sendNativeVisibility(active&&!document.hidden&&!modal.open);
   if(active&&document.documentElement.classList.contains('player-fullscreen'))frame.contentWindow.postMessage({type:'devpt-teaching-fullscreen',on:true},url.origin);return;
 }
 if(!active)return;
 if(initialPlayerAsset&&!catalogValid&&['devpt-teaching-view','devpt-teaching-selected'].includes(message?.type)){
   initialPlayerIntent=event;
   return;
 }
 if(message?.type==='devpt-teaching-view'){followAnatomyView(shell,message);return;}
 if(message?.type==='devpt-teaching-selected'){followPlayer(shell,message.activity);return;}
 if(message?.type==='devpt-teaching-fullscreen'&&typeof message.on==='boolean')playerScreen(message.on);
}
window.addEventListener('message',receiveNativeMessage);
document.addEventListener('visibilitychange',()=>sendNativeVisibility(!document.hidden&&!modal.open));
// The resource's family: every resource filed under the same region and topic, in the order its region page lists them.
const family = asset => grouped(LISTED.filter(other=>other.regionId===asset.regionId&&other.topicId===asset.topicId)).flatMap(group=>group.items);
function activityBand(asset){
  if(isAnatomyWorkspace(asset)){
    const shown=shownAnatomyResource(asset),caption=anatomyViewCaption(asset),name=asset.launch.workspace==='whole-body'?'Anatomy workspace':'Lower extremity workspace';
    return `<div class="page-band anatomy-workspace-band"><div class="band-copy"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/regions">Regions</a>${icon('chevron')}<span class="workspace-crumb">${shown===asset?name:`<a href="#/region/${shown.regionId}">${esc(shown.region)}</a>`}</span>${shown===asset?'':icon('chevron')+'<a href="#/topic/'+shown.topicId+'">'+esc(shown.topic)+'</a>'}</nav>${readinessBadges(shown,true)}<h1 class="sr-only">${esc(asset.title)}</h1><span class="sr-only" data-current-view>${esc(caption||asset.context||asset.type)}</span></div><div class="actions">${anatomySaveButton(asset,shown)}<button class="icon-button" data-report="${shown.id}" aria-label="Report an issue with ${esc(shown.title)}" title="Report an issue">${icon('flag')}</button><button class="icon-button" data-share-resource="${asset.id}" aria-label="${caption?'Share current view':'Share '+esc(asset.title)}" title="${caption?'Share current view':'Share resource'}">${icon('share')}</button></div></div>`;
  }
  return legacyActivityBand(asset);
}
function legacyActivityBand(asset){const workspace=isAnatomyWorkspace(asset),caption=anatomyViewCaption(asset);return `<div class="page-band">${workspace?'':mark('region',regionMarkId(asset),'band-model')}<div class="band-copy"><nav class="breadcrumb" aria-label="Breadcrumb">${workspace?'<a href="#/regions">Regions</a>'+icon('chevron')+'<span>'+ (asset.launch.workspace==='whole-body'?'Anatomy workspace':'Lower extremity workspace') +'</span>':regionCrumb(asset)+icon('chevron')+'<a href="#/topic/'+asset.topicId+'">'+esc(asset.topic)+'</a>'+(asset.group&&asset.group!==asset.region?icon('chevron')+'<span>'+esc(asset.group)+'</span>':'')}</nav><div class="activity-heading compact-activity-heading"><div><h1>${esc(asset.title)}</h1><span class="activity-meta" data-current-view>${esc(caption||asset.context||asset.type)}${!caption&&asset.context&&asset.type!==asset.context?' · '+esc(asset.type):''}</span>${readinessBadges(asset,true)}</div><div class="actions">${resourceSwitch(asset)}${workspace?addButton(asset).replace('title="Save resource"','title="Save explorer"'):addButton(asset)}<button class="icon-button" data-report="${asset.id}" aria-label="Report an issue with ${esc(asset.title)}" title="Report an issue">${icon('flag')}</button><button class="icon-button" data-share-resource="${asset.id}" aria-label="${caption?'Share current view':'Share '+esc(asset.title)}" title="${caption?'Share current view':'Share resource'}">${icon('share')}</button></div></div></div></div>`;}
// The resources of one region and topic (for example the four Ankle & foot learning games) switch from a menu in the page header.
// The joint player picks its own movements and muscle studies from a menu beside play, so its resources need none.
const choosesInPlayer = asset => (asset.launch?.kind==='joint'&&!asset.launch.rest)||(asset.kind==='joint'&&!asset.rest);
function resourceSwitch(asset){const all=family(asset);if(isAnatomyWorkspace(asset)||all.length<2||choosesInPlayer(asset))return '';return `<label class="resource-switch"><select data-switch aria-label="Switch ${esc(asset.region)} › ${esc(asset.topic)} resource" title="Switch resource">${all.map(other=>`<option value="${other.id}"${other.id===asset.id?' selected':''}>${esc(other.title)}</option>`).join('')}</select>${icon('chevron')}</label>`;}
function activityDetails(asset){asset=shownAnatomyResource(asset);return `<section class="activity-details"><details><summary>${icon('book')} About this resource ${icon('chevron')}</summary><div><p>${esc(asset.desc)}</p><p>${esc(asset.outcome)}</p></div></details><details><summary>${icon('info')} Model & sources ${icon('chevron')}</summary><div><p>${esc(asset.source)}</p><p>${localReview?'Local development content. Public release review pending.':'Source-owned teaching illustration, not a clinical measurement. See the player for its scope and sources.'}</p></div></details></section>`;}
function caseBrief(asset,mission){
  const url=new URL('https://lab.devpt.app/');
  url.searchParams.set('mission',mission);
  return `<section class="case-brief" aria-labelledby="case-brief-title"><h2 id="case-brief-title">Case brief</h2><p>${esc(asset.desc)}</p><p><strong>Learning goal</strong> ${esc(asset.outcome)}</p><div class="case-brief-access"><a class="button" href="${esc(url.href)}" target="_blank" rel="noopener noreferrer">Open case in simLAB ${icon('arrow')}</a><p>Sign-in required. Your usual access and class rules apply.</p></div></section>`;
}
function activity(id){
  const asset=byId(id);
  if(!asset)return missing();
  const mission=caseBriefMission(asset);
  const content=mission?caseBrief(asset,mission):player(asset)+activityDetails(asset);
  return `<main class="main wrap activity-page" id="main" tabindex="-1">${activityBand(asset)}<div class="activity-layout focused-activity"><div>${content}</div></div></main>`;
}
// Moving within a family keeps the loaded player and asks it to switch, so the workspace does not reload. If the player
// does not confirm the new resource in time, offer Retry or a direct link without destroying its live renderer.
// Fullscreen Back may normalize the current hash without emitting hashchange.
// Compare the actual view instead of swallowing an assumed next history event.
function switchInPlace(){const {path}=route(),[page,id]=path.split('/'),next=page==='activity'&&byId(id),shell=document.querySelector('.native-player.native-active[data-connected="true"]'),frame=shell?.querySelector('iframe'),current=shell&&byId(shell.dataset.playerAsset);if(!next||!frame||!current||!shell.closest('#main')||next.nativeAvailable===false)return false;const oldSession=retainedWorkspace(current),newSession=retainedWorkspace(next),compatible=!!oldSession&&oldSession===newSession;if((oldSession||newSession)&&!compatible)return false;const sameWorkspace=next.id===current.id&&isAnatomyWorkspace(next);if(sameWorkspace&&shell.dataset.anatomyView===JSON.stringify(anatomyViewFromRoute(next)))return true;if(!sameWorkspace&&(next.id===current.id||!compatible&&(next.regionId!==current.regionId||next.topicId!==current.topicId)))return false;const main=document.querySelector('#main');refreshActivityBand(next);main.querySelector('.activity-details').outerHTML=activityDetails(next);const url=nativeURL(next),view=anatomyViewFromRoute(next);shell.dataset.playerAsset=next.id;if(view)shell.dataset.anatomyView=JSON.stringify(view);else delete shell.dataset.anatomyView;delete shell.dataset.ready;showRecovery(shell,url);frame.title=`${next.title} interactive resource`;publishPage();frame.contentWindow.postMessage({type:'devpt-teaching-select',activity:next.nativeId||next.id,...(view?{view}:{})},url.origin);scheduleRecovery(shell,url,next.id);return true;}
function anatomySaveButton(workspace,shown){const view=anatomyViewFromRoute(workspace);if(!view)return addButton(shown);const exact=selected(shown.id)&&JSON.stringify(savedViews[shown.id])===JSON.stringify(view),label=exact?'Remove saved view':selected(shown.id)?'Update saved view':'Save current view';return `<button class="button small icon-add ${exact?'added':'secondary'}" data-add="${shown.id}" data-save-view aria-pressed="${exact}" aria-label="${label}" title="${label}">${icon(exact?'check':'plus')}</button>`;}
function refreshActivityBand(asset){const band=document.querySelector('#main .page-band'),key=band?.contains(document.activeElement)?focusKey(document.activeElement):null;if(band)band.outerHTML=routeLinks(activityBand(asset));if(key)findFocus(key)?.focus({preventScroll:true});}
function savedPage(params){
 const shared=sharedCollection(params),entries=shared?.items||collectionItems(),resolved=entries.map(entry=>({...entry,asset:byId(entry.id)})),items=resolved.filter(entry=>entry.asset),unknown=resolved.filter(entry=>!entry.asset),ids=entries.map(entry=>entry.id);
 const issue=shared?.status==='loading'?'<p role="status">Opening shared collection…</p>':shared?.status==='error'?`<p role="alert">${esc(shared.error)}</p>`:'';
 const invalidViews=items.filter(item=>item.view&&!savedView(item.id,item.view));
 const viewIssue=invalidViews.length?`<p role="status">${invalidViews.length} saved views are no longer supported. Their resources open at the default view; the original settings are retained in this collection.</p>`:'';
 const unavailable=unknown.length?`<p role="status">${unknown.length} resources are not available in the current catalog. Their IDs are retained.</p><ul>${unknown.map(item=>`<li>${esc(item.id)}</li>`).join('')}</ul>`:'';
 return `<main class="main wrap" id="main" tabindex="-1"><div class="page-band"><div class="page-head"><div><h1>${shared?'Shared resources':'Saved resources'}</h1><span class="activity-meta">${items.length} resources${shared?'':' · in this browser'}</span></div>${entries.length?`<div class="actions"><button class="button small" data-share-saved="${esc(ids.join(','))}">${icon('share')} Share</button><button class="button small secondary" data-collection-actions aria-label="More saved-resource actions">${icon('menu')}</button></div>`:''}</div></div>${issue}${unavailable}${viewIssue}${items.length?`<ul class="ref-results">${items.map(({asset,view})=>resultRow(asset,view)).join('')}</ul>`:!issue&&!unknown.length?`<div class="empty"><h2>Keep useful resources together.</h2><p>Use + to save a resource.</p><a href="#/regions" class="button">Browse regions ${icon('arrow')}</a></div>`:''}</main>`;
}
function collectionActions(){const shared=!!sharedCollection(route().params),ids=displayedCollection().map(item=>item.id);openDialog('Saved-resource actions',`<div class="modal-body"><div class="actions"><button class="button secondary" data-copy-resources="${esc(ids.join(','))}">Copy all available links</button>${shared?`<button class="button" data-save-ids="${esc(ids.join(','))}">Save all</button>`:'<button class="button secondary" data-clear-saved>Clear saved resources</button>'}</div></div>`);}

function tray(){return saved.length&&route().path!=='saved'?`<aside class="lesson-tray resource-tray" aria-label="Saved resources"><span class="tray-icon">${icon('layers')}</span><div class="tray-copy"><strong><span data-tray-count>${saved.length}</span> saved</strong></div><button class="button secondary small" data-share-saved="${saved.join(',')}">${icon('share')} Share</button><a class="button small" href="#/saved">View ${icon('arrow')}</a></aside>`:'';}
function productPage(){return `<main class="main wrap products-page" id="main" tabindex="-1"><div class="page-band"><div class="page-head"><h1>DevPT products</h1><a href="#/contact" class="button secondary small">Let’s talk ${icon('arrow')}</a></div></div><div class="product-grid site-products"><article
                class="product-tile product-simlab"
                id="app-lab"
                data-product="simlab"
              >
                <header class="product-heading">
                  <h2>
                    <img
                      src="/assets/brand/simlab-wordmark-122.png"
                      srcset="/assets/brand/simlab-wordmark-245.png 2x, /assets/brand/simlab-wordmark-367.png 3x"
                      width="122"
                      height="36"
                      alt=""
                    /><span
                      class="sr-only"
                      >simLAB</span
                    >
                  </h2>
                  <p>Clinical simulation</p>
                </header>
                <div class="product-content">
                  <div class="feature-gallery">
                    <figure class="feature-preview" data-workspace-preview="interview">
                      <figcaption>
                        <h3 id="simlab-interview">Patient interview</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://lab.devpt.app/showcase/?presentation=workspace&amp;section=interview"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="simlab-interview"
                        >
                          <img
                            src="/assets/features/simlab/public-interview.jpg"
                            alt="Practice guest interview with James Morgan in the clinical room and the patient conversation."
                            width="1280"
                            height="800"
                            loading="eager"
                            fetchpriority="high"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Patient interview"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="reason">
                      <figcaption>
                        <h3 id="simlab-differentials">Connect differentials</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://lab.devpt.app/showcase/?presentation=workspace&amp;section=reason"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="simlab-differentials"
                        >
                          <img
                            src="/assets/features/simlab/public-reason.jpg"
                            alt="simLAB guest reasoning workspace with the referral, differential diagnoses and interview plan."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Connect differentials"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="examine">
                      <figcaption>
                        <h3 id="simlab-objective-exam">Objective Exam &amp; Observation</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://lab.devpt.app/showcase/?presentation=workspace&amp;section=examine"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="simlab-objective-exam"
                        >
                          <img
                            src="/assets/features/simlab/public-examine.jpg"
                            alt="simLAB guest objective examination with James Morgan and a plan for range of motion, reflex and balance tests."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Objective Exam &amp; Observation"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                  </div>
                  <p class="product-description">
                    Patient encounters, examinations, clinical reasoning and
                    learning labs in one teaching environment.
                  </p>
                  <a class="product-walkthrough btn btn-green" href="/simlab/"
                    >Explore simLAB</a
                  >
                </div>
              </article>
<article
                class="product-tile product-emrs"
                id="app-emrs"
                data-product="emrs"
              >
                <header class="product-heading">
                  <h2 class="emr-logo-pair">
                    <img
                      src="/assets/brand/simemr-wordmark.png"
                      alt="simEMR"
                    /><img
                      src="/assets/brand/probonoemr-wordmark.png"
                      alt="proBonoEMR"
                    />
                  </h2>
                  <p>Documentation experience</p>
                </header>
                <div class="product-content">
                  <div class="feature-gallery">
                    <figure class="feature-preview" data-workspace-preview="documentation">
                      <figcaption>
                        <h3 id="emrs-workspace">Clinical workspace</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://simemr.devpt.app/showcase/?presentation=workspace&amp;section=documentation"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="emrs-workspace"
                        >
                          <img
                            src="/assets/features/emrs/workspace.png"
                            alt="simEMR note workspace with structured documentation and the Note Guide."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Clinical workspace"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="schedule">
                      <figcaption>
                        <h3 id="emrs-student-schedule">Student schedule</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://simemr.devpt.app/showcase/?presentation=workspace&amp;section=schedule"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="emrs-student-schedule"
                        >
                          <img
                            src="/assets/features/emrs/student-schedule.png"
                            alt="Student clinic schedule with booked visits and available appointment times, using practice patients."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Student schedule"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="feedback">
                      <figcaption>
                        <h3 id="emrs-faculty-feedback">Faculty feedback</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://simemr.devpt.app/showcase/?presentation=workspace&amp;section=feedback"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="emrs-faculty-feedback"
                        >
                          <img
                            src="/assets/features/emrs/faculty-feedback.png"
                            alt="Faculty feedback on a practice patient note with instructional comments."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Faculty feedback"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                  </div>
                  <p class="product-description">
                    Practice documentation with Virtual Standardized Patients
                    (VSPs) in simEMR, or support authorized clinic care with
                    proBonoEMR.
                  </p>
                  <a class="product-walkthrough btn btn-green" href="/emrs/"
                    >Explore EMRs</a
                  >
                </div>
              </article>
<article
                class="product-tile product-painmap"
                id="app-painmap"
                data-product="painmap"
              >
                <header class="product-heading">
                  <h2>
                    <img src="/assets/brand/3dpain-wordmark.png" alt="" /><span
                      class="sr-only"
                      >3Dpain.app</span
                    >
                  </h2>
                  <p>3D symptom mapping</p>
                </header>
                <div class="product-content">
                  <div class="feature-gallery">
                    <figure class="feature-preview" data-workspace-preview="mapping">
                      <figcaption>
                        <h3 id="painmap-mapping">Map symptoms</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://www.3dpain.app/showcase/?presentation=workspace&amp;section=mapping"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="painmap-mapping"
                        >
                          <img
                            src="/assets/features/painmap/mapping.png"
                            alt="3Dpain.app body map showing a sample pain region."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Map symptoms"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="movement">
                      <figcaption>
                        <h3 id="painmap-movement">Pose &amp; movement</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://www.3dpain.app/showcase/?presentation=workspace&amp;section=movement"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="painmap-movement"
                        >
                          <img
                            src="/assets/features/painmap/movement.png"
                            alt="3Dpain.app pose and movement features on a three-dimensional body."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Pose &amp; movement"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                    <figure class="feature-preview" data-workspace-preview="timeline">
                      <figcaption>
                        <h3 id="painmap-timeline">Pain progression</h3>
                      </figcaption>
                      <div class="feature-media">
                        <a
                          class="feature-still"
                          data-workspace-launch
                          href="https://www.3dpain.app/showcase/?presentation=workspace&amp;section=timeline"
                          target="_blank"
                          rel="noopener"
                          aria-labelledby="painmap-timeline"
                        >
                          <img
                            src="/assets/features/painmap/timeline.png"
                            alt="3Dpain.app timeline reviewing changes in a sample pain map over time."
                            width="1280"
                            height="800"
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                        <div class="workspace-controls">
                          <button
                            type="button"
                            class="workspace-expand"
                            data-workspace-expand
                            hidden
                            aria-haspopup="dialog"
                            aria-controls="workspace-live-dialog"
                            aria-label="Expand Pain progression"
                          >
                            <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
                              <path d="M7 3H3v4m0-4 5 5m5-5h4v4m0-4-5 5M3 13v4h4m-4 0 5-5m9 1v4h-4m4 0-5-5" />
                            </svg>
                            <span>Expand</span>
                          </button>
                        </div>
                      </div>
                    </figure>
                  </div>
                  <p class="product-description">
                    Describe symptom location, quality and intensity on a
                    three-dimensional body, and explore how maps change over
                    time.
                  </p>
                  <a class="product-walkthrough btn btn-green" href="/3dpain/"
                    >Explore 3Dpain.app</a
                  >
                </div>
              </article></div></main>`;}

function contact(){return `<main class="main wrap" id="main" tabindex="-1"><section class="contact-card" id="contact"><span class="icon-box">${icon('comment')}</span><h1>Let's talk.</h1><p>Courses, classrooms, and what comes next.</p><a class="button" data-inquiry href="mailto:daniel.j.stone@und.edu?subject=DevPT%20product%20walkthrough&body=Institution%20or%20organization%3A%0AInterested%20in%3A%0AWhat%20you%27d%20like%20to%20explore%3A%0A">Request a walkthrough ${icon('arrow')}</a><a class="contact-email" href="mailto:daniel.j.stone@und.edu">daniel.j.stone@und.edu</a></section>${productStrip()}</main>`;}
function faculty(){return `<main class="main wrap" id="main" tabindex="-1"><div class="page-band"><div class="page-head"><h1>For faculty</h1><span class="tag">No account needed</span></div></div><div class="guide-grid compact-guide">${[['layers','Find','Pick a region or topic.'],['play','Explore','Open any resource.'],['share','Share','A region, topic or saved list. One link.']].map(([symbol,title,copy])=>`<article class="guide-card"><span class="icon-box">${icon(symbol)}</span><h2>${title}</h2><p>${copy}</p></article>`).join('')}</div><div class="actions" style="margin-top:24px"><a href="#/topics" class="button">Explore topics ${icon('arrow')}</a><a href="#/saved" class="button secondary">Saved resources ${icon('layers')}</a></div></main>`;}
function ebpCard(asset,badge){
  return `<article class="ebp-card" data-ebp-lab="${esc(asset.id)}">
    <div class="ebp-card-top">
      <span class="ebp-card-badge">${esc(badge)}</span>
      ${asset.level?`<span class="ebp-card-level">${esc(asset.level)}</span>`:''}
    </div>
    <h3 class="ebp-card-title"><a href="#/activity/${esc(asset.id)}">${esc(asset.title)}</a></h3>
    <p class="ebp-card-desc">${esc(asset.desc)}</p>
    <p class="ebp-card-outcome"><span class="ebp-outcome-label">Learning outcome</span> ${esc(asset.outcome)}</p>
    <div class="ebp-card-actions">
      <a class="button small ebp-launch" href="#/activity/${esc(asset.id)}">Launch Lab ${icon('arrow')}</a>
      <button type="button" class="button secondary small ebp-copy" data-ebp-copy="${esc(asset.id)}" aria-label="Copy classroom link for ${esc(asset.title)}">${icon('link')} <span>Copy classroom link</span></button>
    </div>
  </article>`;
}
function ebpModule(){
  const curriculum=window.DEVPT_EBP_CURRICULUM;
  const plan=curriculum?curriculum.buildCurriculum(LISTED):{totalCount:0,steps:[],additional:{id:'additional',label:'Additional EBP labs',subtitle:'',items:[],count:0}};
  const countLabel=n=>`${n} ${n===1?'lab':'labs'}`;
  const pills=[
    `<button type="button" class="ebp-pill active" data-ebp-filter="all" aria-pressed="true"><span>All ${plan.totalCount} Labs</span></button>`,
    ...plan.steps.map(step=>`<button type="button" class="ebp-pill" data-ebp-filter="${esc(step.id)}" aria-pressed="false"><span>Step ${step.step} · ${esc(step.label)}</span><span class="ebp-pill-count">${step.count}</span></button>`),
    ...(plan.additional.count?[`<button type="button" class="ebp-pill" data-ebp-filter="additional" aria-pressed="false"><span>${esc(plan.additional.label)}</span><span class="ebp-pill-count">${plan.additional.count}</span></button>`]:[]),
  ].join('');
  const stepHtml=plan.steps.map(step=>{
    let body='';
    if(!step.count){
      body=`<p class="ebp-step-empty">Evidence Labs mapped to Step ${step.step} (${esc(step.label)}) appear here automatically as they are published in the live DevPT catalog.</p>`;
    }else if(step.groups){
      body=step.groups.filter(group=>group.count).map(group=>`<div class="ebp-subgroup" data-ebp-group="${esc(group.id)}">
        <div class="ebp-subgroup-head"><h3>${esc(group.label)}</h3><span class="ebp-subgroup-count">${countLabel(group.count)}</span></div>
        <div class="ebp-card-grid">${group.items.map(asset=>ebpCard(asset,`Step ${step.step} · ${group.label}`)).join('')}</div>
      </div>`).join('');
    }else{
      body=`<div class="ebp-card-grid">${step.items.map(asset=>ebpCard(asset,`Step ${step.step} · ${step.label}`)).join('')}</div>`;
    }
    return `<section class="ebp-step-section" id="ebp-step-${esc(step.id)}" data-ebp-step="${esc(step.id)}" aria-labelledby="ebp-heading-${esc(step.id)}">
      <header class="ebp-step-head">
        <div class="ebp-step-title-row">
          <span class="ebp-step-num">Step ${step.step}</span>
          <h2 id="ebp-heading-${esc(step.id)}">${esc(step.label)}</h2>
          <span class="tag">${esc(step.capte)}</span>
          <span class="ebp-step-count">${countLabel(step.count)}</span>
        </div>
        <p class="ebp-step-sub">${esc(step.subtitle)}</p>
      </header>
      ${body}
    </section>`;
  }).join('');
  const additionalHtml=plan.additional.count?`<section class="ebp-step-section" id="ebp-step-additional" data-ebp-step="additional" aria-labelledby="ebp-heading-additional">
    <header class="ebp-step-head">
      <div class="ebp-step-title-row">
        <span class="ebp-step-num ebp-step-num-alt">New</span>
        <h2 id="ebp-heading-additional">${esc(plan.additional.label)}</h2>
        <span class="ebp-step-count">${countLabel(plan.additional.count)}</span>
      </div>
      <p class="ebp-step-sub">${esc(plan.additional.subtitle)}</p>
    </header>
    <div class="ebp-card-grid">${plan.additional.items.map(asset=>ebpCard(asset,'Additional EBP lab')).join('')}</div>
  </section>`:'';
  const shelfHref=topicById('measurement-evidence')?'#/topic/measurement-evidence':'#/topics';
  return `<main class="main wrap ebp-page" id="main" tabindex="-1">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="#/home">Reference library</a>${icon('chevron')}<a href="${shelfHref}">Measurement &amp; evidence</a>${icon('chevron')}<span aria-current="page">EBP Module</span></nav>
    <section class="ebp-hero" aria-labelledby="ebp-hero-title">
      <div class="ebp-hero-copy">
        <p class="eyebrow">APTA Academy of Physical Therapy Research · EBP SIG</p>
        <h1 id="ebp-hero-title">DevPT Evidence-Based Practice Module</h1>
        <p class="ebp-hero-lead">${plan.totalCount} free, zero-login interactive simulations mapped to the <strong>APTA EBP SIG DPT Curriculum Guidelines</strong> (Ask → Acquire → Appraise → Apply → Assess) and <strong>CAPTE Standard 7D</strong>.</p>
        <div class="ebp-hero-badges" aria-label="Module highlights">
          <span class="tag">5-Step EBP Sequence</span>
          <span class="tag">CAPTE 7D9 · 7D11 · 7D22 · 7D31</span>
          <span class="tag">Zero login · No student data</span>
        </div>
      </div>
      <div class="ebp-hero-actions">
        <a href="${shelfHref}" class="button">Browse Measurement &amp; Evidence shelf ${icon('arrow')}</a>
        <a href="#ebp-stage-prototype" class="button secondary">Interactive Stage Prototype ↓</a>
        <button type="button" class="button secondary" data-ebp-copy-module>${icon('link')} Copy module link</button>
      </div>
    </section>
    <nav class="ebp-filter-bar" aria-label="Filter labs by APTA 5-step sequence">
      <div class="ebp-pills" role="group" aria-label="APTA EBP 5-step filter">${pills}</div>
    </nav>
    <div class="ebp-steps" data-ebp-steps>${stepHtml}${additionalHtml}</div>
    <section class="ebp-prototype-band" id="ebp-stage-prototype" aria-labelledby="ebp-prototype-heading">
      <header class="ebp-prototype-head">
        <div class="ebp-prototype-copy">
          <div class="ebp-prototype-badges">
            <span class="ebp-prototype-badge">Prototype · Concept Preview</span>
            <span class="tag">In Development · Next-Gen Evidence Stage</span>
          </div>
          <h2 id="ebp-prototype-heading">Interactive Evidence Stage Prototype</h2>
          <p class="ebp-prototype-sub">An experimental, standalone visual stage prototype exploring grounded 2.5D progressive disclosure across three core EBP concepts: a finite <strong>PICO Literature Funnel</strong>, a <strong>Trial Bias &amp; LEFS MCID Tide Gauge</strong>, and a <strong>200-Patient Diagnostic Stream</strong>. Shared here for faculty and learner review alongside the ${plan.totalCount} production Evidence Labs above.</p>
        </div>
        <div class="ebp-prototype-actions">
          <a href="/ebp-stage-prototype.html" target="_blank" rel="noopener" class="button">Open full-screen prototype ${icon('arrow')}</a>
        </div>
      </header>
      <div class="ebp-prototype-frame-wrap">
        <iframe
          class="ebp-prototype-frame"
          src="/ebp-stage-prototype.html"
          title="DevPT Interactive Evidence Stage Prototype (PICO Funnel, Trial Bias & MCID Tide Gauge, 200-Patient Diagnostic Stream)"
          loading="lazy"
        ></iframe>
      </div>
    </section>
    <section class="ebp-faculty-strip" aria-labelledby="ebp-faculty-heading">
      <header class="ebp-faculty-head">
        <p class="eyebrow">Faculty quick-start</p>
        <h2 id="ebp-faculty-heading">Ready for DPT &amp; PTA coursework</h2>
      </header>
      <div class="ebp-faculty-grid">
        <article class="ebp-faculty-card">
          <span class="icon-box">${icon('calendar')}</span>
          <h3>Suggested 1-semester sequence</h3>
          <p><strong>Weeks 1–2:</strong> Ask &amp; Acquire (clinical questions, study designs). <strong>Weeks 3–9:</strong> Appraise (measurement quality, distributions, hypothesis testing, bias &amp; meta-analysis). <strong>Weeks 10–13:</strong> Apply (diagnostic accuracy, test clusters, treatment effects). <strong>Weeks 14–15:</strong> Assess (MDC, MCID &amp; meaningful change).</p>
        </article>
        <article class="ebp-faculty-card">
          <span class="icon-box">${icon('info')}</span>
          <h3>Zero-login &amp; privacy-first</h3>
          <p>Students open any lab directly in the browser with no account, no paywall, and no student data stored. Use <em>Copy classroom link</em> on any card to paste straight into Canvas, Blackboard, or a syllabus.</p>
        </article>
        <article class="ebp-faculty-card">
          <span class="icon-box">${icon('book')}</span>
          <h3>Open educational scope</h3>
          <p>Every lab title, learning outcome, and player link synchronizes live from the DevPT Reference Library. Aligned to the APTA Academy of Physical Therapy Research (EBP SIG) DPT Curriculum Guidelines and CAPTE Standard 7D.</p>
        </article>
      </div>
    </section>
  </main>`;
}
function missing(title='Resource unavailable',copy='Choose a resource from the current library.'){return `<main class="main wrap" id="main" tabindex="-1"><div class="empty"><h1>${esc(title)}</h1><p>${esc(copy)}</p><a href="#/library" class="button">Search the library ${icon('arrow')}</a></div></main>`;}
function catalogUnavailable(){if(window.DEVPT_CATALOG_STATE==='loading')return `<main class="main wrap" id="main" tabindex="-1"><div class="empty" role="status"><h1>Loading resources…</h1></div>${productStrip()}</main>`;return `<main class="main wrap" id="main" tabindex="-1"><div class="empty" role="alert"><span class="icon-box" style="margin:0 auto 18px">${icon('info')}</span><h1>Library unavailable</h1><p>The source teaching catalog could not be loaded.</p><button class="button secondary" data-reload-catalog>Reload</button></div>${productStrip()}</main>`;}
// A background catalog refresh updates metadata without replacing an active game
// or its fullscreen owner. Clinical pages can also park in place while browsing.
function retainActivePlayer(){
  const [page,id]=route().path.split('/'),asset=page==='activity'?byId(id):null;
  const shell=document.querySelector('.native-player.native-active'),main=document.querySelector('#main');
  if(!asset||asset.nativeAvailable===false||!shell?.querySelector('iframe')||shell.dataset.playerAsset!==asset.id||!main?.contains(shell))return false;
  const band=main.querySelector('.page-band'),details=main.querySelector('.activity-details');
  if(band)refreshActivityBand(asset);
  if(details)details.outerHTML=activityDetails(asset);
  app.removeAttribute('aria-busy');publishPage();trackReadyResource(shell);syncSelectionPresentation();return true;
}
// Keep one source-qualified 3D workspace in its original DOM position: reparenting an iframe reloads it on Safari.
// Browsing pauses it. Opening a different workspace evicts it, bounding GPU memory.
function retainedWorkspace(asset){
 if(asset?.playerSession!==undefined)return typeof asset.playerSession==='string'&&/^[a-z0-9:-]{1,200}$/.test(asset.playerSession)?asset.playerSession:null;
 // Compatibility with the previous source catalog during publication.
 return ['posture','evidence'].includes(asset?.launch?.kind||asset?.kind)?'clinical-workbench':null;
}
function cachedAnatomyView(shell,asset){try{return validateAnatomyView(JSON.parse(shell.dataset.anatomyView||'null'),asset);}catch{return null;}}
let retainedPlayerPage=null;
const EMR_SHELL_PAGES=new Set(['home','regions','topics','section','region','topic','library','saved']);
function wrapShell(page,content){
 const activeId=route().path.split('/')[1]||'';
 if(!catalogValid||!EMR_SHELL_PAGES.has(page))return header(page)+content+footer();
 return `<div class="emr-shell">${emrSidebar(page,activeId)}<div class="emr-main">${header(page)}${content}${footer()}</div></div>`;
}
function paintRoute(page,content){
 const asset=page==='activity'?byId(route().path.split('/')[1]):null;
 const current=document.querySelector('#main'),currentShell=current?.querySelector('.native-player.native-active');
 if(currentShell&&retainedWorkspace(byId(currentShell.dataset.playerAsset)))retainedPlayerPage=current;
 if(asset&&(!retainedWorkspace(asset)||retainedPlayerPage&&retainedWorkspace(asset)!==retainedWorkspace(byId(retainedPlayerPage.querySelector('.native-player')?.dataset.playerAsset)))){retainedPlayerPage?.remove();retainedPlayerPage=null;}
 const retained=retainedPlayerPage?.isConnected?retainedPlayerPage:null;
 if(!retained){app.innerHTML=routeLinks(wrapShell(page,content)+'<div id="selection-tray">'+tray()+'</div>');return;}
 if(retained){retained.hidden=true;retained.inert=true;retained.removeAttribute('id');retained.setAttribute('data-retained-workspace','');
   const shell=retained.querySelector('.native-player');shell.classList.remove('fullscreen');shell.setAttribute('role','region');shell.removeAttribute('aria-modal');updatePlayerScreenButton(shell,false);
   shell.querySelector('iframe')?.contentWindow.postMessage({type:'devpt-teaching-fullscreen',on:false},nativeURL(byId(shell.dataset.playerAsset)).origin);
 }
 for(const child of [...app.childNodes])if(child!==retained)child.remove();
 const ending=routeLinks(footer()+'<div id="selection-tray">'+tray()+'</div>');
 if(retained&&retainedWorkspace(asset)){
   retained.id='main';retained.hidden=false;retained.inert=false;
   app.insertAdjacentHTML('afterbegin',routeLinks(header(page)));app.insertAdjacentHTML('beforeend',ending);
   const shell=retained.querySelector('.native-player'),frame=shell.querySelector('iframe'),view=anatomyViewFromRoute(asset),changed=shell.dataset.playerAsset!==asset.id||isAnatomyWorkspace(asset)&&(shell.dataset.anatomyView||'null')!==JSON.stringify(view);
   if(view)shell.dataset.anatomyView=JSON.stringify(view);else delete shell.dataset.anatomyView;
   refreshActivityBand(asset);retained.querySelector('.activity-details').outerHTML=routeLinks(activityDetails(asset));
   if(changed){const connected=!!shell.dataset.connected,previous=byId(shell.dataset.playerAsset);if(!connected)shell.dataset.pendingRetainedFrom||=previous.nativeId||previous.id;shell.dataset.playerAsset=asset.id;delete shell.dataset.ready;frame.title=asset.title+' interactive resource';const url=nativeURL(asset);showRecovery(shell,url);if(connected)frame.contentWindow.postMessage({type:'devpt-teaching-select',activity:asset.nativeId||asset.id,...(view?{view}:{})},url.origin);scheduleRecovery(shell,url,asset.id);}
   else if(!shell.dataset.ready&&shell.dataset.loading!=='failed')scheduleRecovery(shell,nativeURL(asset),asset.id);
   sendNativeVisibility(!document.hidden&&!modal.open);
   if(phoneScreen()&&opensFull(asset)||history.state?.devptPlayer==='fullscreen')playerScreen(true,true);
 }else app.insertAdjacentHTML('beforeend',routeLinks(wrapShell(page,content))+'<div id="selection-tray">'+routeLinks(tray())+'</div>');
}
function render({focus=false}={}){
  const legacyEntry=location.hash?.startsWith('#/');
  if(!window.DEVPT_STATIC_RENDER)canonicalizeAnatomyRoute();
  const snapshot=history.state?.devptNav;
  if(initialPlayerAsset){
    const shell=document.querySelector('.native-player.native-active');
    const frame=shell?.querySelector('iframe');
    const [page,id]=route().path.split('/'),asset=page==='activity'?byId(id):null;
    if(frame&&(!asset||asset.nativeAvailable===false||frame.src!==nativeURL(asset).href)){
      sendNativeVisibility(false);
      shell.classList.remove('native-active');
      frame.remove();
    }
  }
  if(retainActivePlayer()){
    if(initialPlayerAsset)restoreNavigation(snapshot,focus);
    return;
  }
  document.dispatchEvent(new Event('devpt:before-render'));
  releasePlayerPage();playerEntryHash=null;playerReturnFocus=null;playerReturnScroll=null;
  document.documentElement?.classList.remove('player-fullscreen');playerHistory=false;
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  sendNativeVisibility(false);clearTimeout(nativeTimer);
  let {path,params}=route(),[page,id]=path.split('/');
  if(page==='collection'&&LEGACY_COLLECTIONS[id]&&catalogValid){
    const target=LEGACY_COLLECTIONS[id],[kind,key]=target.split('/');
    const only=LISTED.filter(asset=>asset[kind+'Id']===key);
    go(only.length===1?'activity/'+only[0].id:target,true);return;
  }
  if(['lesson','teach'].includes(page)){go('saved'+(params.size?'?'+params:''),true);return;}
  const canonicalAsset=page==='activity'?byId(id):null;
  if(!localReview&&routeMap){
    const canonicalRoute=canonicalAsset?'activity/'+canonicalAsset.id:path;
    const href=routeMap.href(canonicalRoute);
    if(href&&(location.hash?.startsWith('#/')||canonicalAsset&&canonicalAsset.id!==id)&&(catalogValid||!['region','topic','section'].includes(page))){
      history.replaceState(history.state,'',href+(params.size?'?'+params:''));
      ({path,params}=route());[page,id]=path.split('/');
    }
  }
  let content;
  if(page==='products')content=productPage();
  else if(page==='contact')content=contact();
  else if(page==='faculty'||page==='about')content=faculty();
  else if(!catalogValid)content=page==='home'&&window.DEVPT_CATALOG_STATE==='loading'?home(true):catalogUnavailable();
  else if(page==='regions'||page==='collections')content=indexPage('region');
  else if(page==='topics'||page==='lessons')content=indexPage('topic');
  else if(page==='ebp')content=ebpModule();
  else if(page==='section')content=sectionById(id)?shelvedIndex(sectionById(id)):missing('Section unavailable','Choose a topic from the library.');
  else if(page==='region'||page==='topic'){
    const only=LIBRARY.filter({[page]:id});
    if(only.length===1&&legacyEntry&&!window.DEVPT_STATIC_RENDER){go('activity/'+only[0].id,true);return;}
    content=referencePage(page,id);
  }else if(page==='collection')content=missing('Collection unavailable','Browse the regions and topics instead.');
  else if(page==='library'){
    for(const key of ['q','region','topic','format','scope'])query[key]=params.get(key)||'';
    query.limit=snapshot?.key===routeKey()?snapshot.limit||120:120;
    if(query.region&&!regionById(query.region))query.region='';
    if(query.topic&&!topicById(query.topic))query.topic='';const legacy=topicById(query.topic)?.legacyFormatId;if(legacy){query.format=legacy;query.topic='';}if(query.format&&!FORMATS.some(format=>format.id===query.format))query.format='';if(!['','regional','whole-body','nonregional','unassigned'].includes(query.scope))query.scope='';content=library();
  }else if(page==='activity')content=activity(id);
  else if(page==='saved')content=savedPage(params);
  else if(page==='home')content=home();
  else content=missing('Page not found','This address is not a library page. Search the library or use Regions.');
  paintRoute(page,content);
  if(!window.DEVPT_STATIC_RENDER)app.removeAttribute?.('aria-busy');
  if(catalogValid||!['activity','region','topic','section','collection'].includes(page))publishPage();
  renderedRouteKey=routeKey();document.dispatchEvent(new Event('devpt:render'));
  const asset=page==='activity'?byId(id):null;
  if(caseBriefMission(asset))track('resource_ready',{resource_id:asset.id,region_id:asset.regionId,topic_id:asset.topicId});
  else if(asset&&autoLaunch())launchNative(asset.id);
  trackReadyResource(document.querySelector('#main .native-player.native-active'));
  restoreNavigation(snapshot,focus);
}
/** Hide what does not match the region or topic page's filter, and the headings and sections left empty. */
function filterPage(input){
  const terms=words(input.value),main=input.closest('main');let any=false;
  if(terms.length&&main.querySelector('[data-ref-workspaces]')&&!main.querySelector('[data-ref-all]')){
    const val=input.value;refViewMode='all';render();
    const fresh=document.querySelector('[data-filter-page]');
    if(fresh){fresh.value=val;fresh.focus();filterPage(fresh);}
    return;
  }
  const matches=item=>{const all=item.dataset.words.split(' ');return terms.every(term=>all.some(word=>word.startsWith(term)));};
  main.querySelectorAll('.ref-section').forEach(section=>{
    let count=0;
    section.querySelectorAll('li[data-words]:not(.study-group)').forEach(item=>{item.hidden=!matches(item);if(!item.hidden)count++;});
    section.querySelectorAll('.study-group').forEach(group=>{group.hidden=![...group.querySelectorAll('.study-variant-list>li')].some(item=>!item.hidden);if(terms.length&&!group.hidden)group.querySelector('details').open=true;});
    section.querySelectorAll('.ref-group').forEach(group=>{group.hidden=!group.querySelector('li:not([hidden])');});
    if(terms.length)section.querySelectorAll('details.ref-more').forEach(details=>{details.open=true;});
    section.hidden=!count;any||=count>0;
  });
  main.querySelectorAll('.ref-chapter').forEach(chapter=>{chapter.hidden=!chapter.querySelector('.ref-section:not([hidden])');});
  main.querySelector('[data-filter-empty]').hidden=any;
  main.querySelectorAll('.ref-jump button').forEach(button=>{button.hidden=!!document.getElementById(button.dataset.jump)?.hidden;});
}
function syncSelectionPresentation(){document.querySelectorAll('[data-add]').forEach(button=>{const asset=byId(button.dataset.add);if(!asset)return;if(button.hasAttribute('data-save-view')){const workspace=byId(route().path.split('/')[1]);button.outerHTML=anatomySaveButton(workspace,asset);return;}const yes=selected(asset.id);button.classList.toggle('added',yes);button.classList.toggle('secondary',!yes);button.setAttribute('aria-pressed',String(yes));button.setAttribute('aria-label',yes?'Remove '+asset.title+' from saved resources':'Save '+asset.title);button.innerHTML=icon(yes?'check':'plus')+(button.dataset.compact?'':yes?'Saved':'Save resource');button.title=yes?'Remove from saved resources':'Save resource';});document.querySelectorAll('[data-saved-count]').forEach(count=>count.textContent=String(saved.length));document.querySelector('.nav-lesson')?.setAttribute('aria-label','Saved resources, '+saved.length);document.querySelector('#selection-tray').innerHTML=routeLinks(tray());}
function toggleResource(id,asView=false){const asset=byId(id);if(!asset)return;id=asset.id;const view=asView?anatomyViewFromRoute(byId(route().path.split('/')[1])):null;if(asView&&!view)return;const had=selected(id),same=view&&JSON.stringify(view)===JSON.stringify(savedViews[id]),remove=had&&(!view||same);if(remove){saved=saved.filter(value=>value!==id);delete savedViews[id];}else{if(!had)saved.push(id);if(view)savedViews[id]=view;}persist();track(remove?'resource_remove':'resource_save',{resource_id:id});if(route().path==='saved')render();else syncSelectionPresentation();notify(remove?'Removed from saved resources':view?'Current view saved':'Resource saved');}
function openDialog(title,body){dialogOrigin={element:document.activeElement,key:focusKey(document.activeElement),path:route().path,shell:document.querySelector('.native-player.native-active')};modal.innerHTML=`<div class="modal-head"><h2 id="resource-dialog-title">${esc(title)}</h2><button class="icon-button" data-close-dialog aria-label="Close dialog">${icon('close')}</button></div>${body}`;modal.setAttribute('aria-labelledby','resource-dialog-title');modal.showModal();sendNativeVisibility(false);modal.querySelector('button,input')?.focus();}
function closeDialog(){modal.close();}
/** What a report is about: the open resource, or the region, topic or page on screen. */
function reportSubject(id){const asset=id&&byId(id);if(asset)return {label:`${asset.title} — ${asset.region} › ${asset.topic}`,lines:[`Resource: ${asset.title} (${asset.id})`,`Filed under: ${asset.region} › ${asset.topic}${asset.group&&asset.group!==asset.region?` › ${asset.group}`:''}`,`simLAB link: ${asset.url||nativeURL(asset).href}`]};const [page,entryId]=route().path.split('/'),entry=page==='region'?regionById(entryId):page==='topic'?topicById(entryId):null;const label=entry?`${entry.label} (${page})`:document.title.replace(/ · DevPT$/,'');return {label,lines:[`Page: ${label}`]};}
function reportText(form,subject){const data=new FormData(form),kind=REPORT_KINDS.find(([id])=>id===data.get('kind'))?.[1]||'Something else';return {title:`[Reference library] ${kind}: ${subject.label}`.slice(0,180),body:[`Issue: ${kind}`,'',String(data.get('details')||'').trim()||'(no details)','',...subject.lines,`Page link: ${location.href}`,data.get('reply')?`Reply to: ${String(data.get('reply')).trim()}`:'',`Catalog build: ${window.DEVPT_TEACHING_CATALOG?.build||'unknown'}`,`Browser: ${navigator.userAgent}`,`Screen: ${innerWidth}×${innerHeight} @${devicePixelRatio}x`,`Reported: ${new Date().toISOString()}`].filter(line=>line!=='').join('\n')};}
function reportDialog(id){const subject=reportSubject(id);openDialog('Report an issue',`<form class="modal-body report-form" data-report-form data-report-id="${esc(id||'')}"><p class="report-about"><span>About</span><strong>${esc(subject.label)}</strong></p><fieldset><legend>What’s wrong?</legend>${REPORT_KINDS.map(([value,label],index)=>`<label class="report-kind"><input type="radio" name="kind" value="${value}" ${index===0?'checked':''}><span>${esc(label)}</span></label>`).join('')}</fieldset><label class="report-field"><span>Details</span><textarea name="details" rows="4" maxlength="1500" required placeholder="What did you expect, and what did you see? For an animation, say which step or moment."></textarea></label><label class="report-field"><span>Your email <em>(optional, for a reply)</em></span><input type="email" name="reply" autocomplete="email"></label><p class="report-note">${icon('info')} <span>Send by email opens your email app with the report and this page’s details filled in. Nothing is sent until you press send there.</span></p><div class="report-actions"><button class="button" type="submit">${icon('flag')} Send by email</button><button class="button secondary" type="button" data-copy-report>Copy report</button></div></form>`);modal.querySelector('textarea')?.focus();}
modal.addEventListener('close',()=>{const origin=dialogOrigin;dialogOrigin=null;if(origin&&(origin.path===route().path||origin.shell?.isConnected)){const target=origin.element?.isConnected?origin.element:findFocus(origin.key)||(origin.key?.attr?document.querySelector('.page-band ['+origin.key.attr+']'):null)||document.querySelector('#main');target?.focus({preventScroll:true});}sendNativeVisibility(!document.hidden);});
modal.addEventListener('click',event=>{if(event.target!==modal)return;const rect=modal.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog();});
function localURL(value){return new URL(routeHref(value.replace(/^#?\//,'')),location.href).href;}
const EMBED_HEIGHT=700;
/** The iframe a Canvas page or Blackboard item takes: the public player for one resource, framed as this site frames it. */
function embedCode(asset,view){const src=nativeURL(asset,{view}).href.replace(/&/g,'&amp;');return `<iframe src="${src}" title="${esc(asset.title)} · DevPT" width="100%" height="${EMBED_HEIGHT}" style="border:0;max-width:100%" allow="fullscreen" loading="lazy"></iframe>`;}
// The QR encoder (assets/vendor/qrcode.min.js, MIT) loads when a share dialog first opens; links never leave the page.
let qrLoading=null;
function loadQR(){if(typeof qrcode==='function')return Promise.resolve();return qrLoading||=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='/assets/vendor/qrcode.min.js';script.onload=resolve;script.onerror=()=>{qrLoading=null;reject(new Error('QR code unavailable'));};document.head.append(script);});}
function qrSvg(text){const code=qrcode(0,'M');code.addData(text);code.make();const count=code.getModuleCount(),quiet=2,size=count+quiet*2;let path='';for(let row=0;row<count;row++)for(let column=0;column<count;column++)if(code.isDark(row,column))path+=`M${column+quiet} ${row+quiet}h1v1h-1z`;return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code for the share link" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#fff" stroke="none"/><path d="${path}" fill="#050a07" stroke="none"/></svg>`;}
/** Shows a link in the open share dialog: its field, its QR code and, for one resource, its embed code. */
function paintShare(url,asset,view){const input=document.querySelector('#share-url');if(input)input.value=url;const box=document.querySelector('[data-share-qr]');if(box)loadQR().then(()=>{if(document.querySelector('#share-url')?.value===url)box.innerHTML=qrSvg(url);}).catch(()=>{box.innerHTML='<p>QR unavailable for this link. Use Copy link.</p>';});const embed=document.querySelector('#share-embed');if(embed&&asset)embed.value=embedCode(asset,view);}
function shareDialog(title,url,{asset=null,view=true}={}){sharing={resource_id:asset?shownAnatomyResource(asset).id:undefined,share_type:'link'};const embeddable=!!asset&&!localReview&&asset.nativeAvailable!==false;openDialog(title,`<div class="modal-body share-body">${embeddable?`<div class="share-modes" role="radiogroup" aria-label="Share as"><label class="report-kind"><input type="radio" name="share-mode" value="link" checked><span>Link</span></label><label class="report-kind"><input type="radio" name="share-mode" value="embed"><span>Embed</span></label></div>`:''}<section data-share-panel="link"><div class="share-link"><div class="share-link-fields"><div class="copy-box"><input readonly id="share-url" value="${esc(url)}" aria-label="Resource share link"><button class="button small" data-copy-url>Copy link</button></div><p>Scan the code to open this on a phone or projector.</p>${localReview?'<p class="share-local-note">Local build · recipients need access to this site.</p>':''}</div><div class="share-qr" data-share-qr></div></div></section>${embeddable?`<section data-share-panel="embed" hidden><textarea readonly id="share-embed" rows="4" spellcheck="false" aria-label="Embed code">${esc(embedCode(asset,view))}</textarea><div class="share-embed-actions"><button class="button small" data-copy-embed>Copy embed code</button></div><p>Paste it into the HTML view of a Canvas page or a Blackboard content item. Some schools first ask their LMS administrator to allow <strong>lab.devpt.app</strong>.</p></section>`:''}</div>`);paintShare(url,embeddable?asset:null,view);}
async function copy(value){try{await navigator.clipboard.writeText(value);notify('Copied');return true;}catch{const area=document.createElement('textarea');area.value=value;area.style.position='fixed';area.style.top='-1000px';document.body.append(area);area.select();const okay=document.execCommand('copy');area.remove();notify(okay?'Copied':'Select and copy the link');return okay;}}
function copyResourceLinks(ids){const entries=displayedCollection();copy(ids.map(id=>({asset:byId(id),view:entries.find(item=>item.id===id)?.view})).filter(item=>item.asset).map(({asset,view})=>asset.title+'\n'+localURL(resourceHash(asset,view))).join('\n\n'));}
document.addEventListener('click',event=>{const button=event.target.closest('button,a,[data-sidebar-close]');if(!button)return;if(button.hasAttribute('data-ebp-filter')){const target=button.dataset.ebpFilter;const host=button.closest('.ebp-page');if(host){host.querySelectorAll('[data-ebp-filter]').forEach(pill=>{const active=pill.dataset.ebpFilter===target;pill.classList.toggle('active',active);pill.setAttribute('aria-pressed',String(active));});host.querySelectorAll('.ebp-step-section').forEach(section=>{section.hidden=target!=='all'&&section.dataset.ebpStep!==target;});}return;}if(button.hasAttribute('data-ebp-copy')){const id=button.dataset.ebpCopy,asset=byId(id);if(asset){copy(localURL('/activity/'+asset.id)).then(okay=>{if(okay){track('resource_share',{resource_id:asset.id,share_type:'link'});const label=button.querySelector('span');if(label){const prev=label.textContent;label.textContent='Copied';clearTimeout(button._ebpCopyTimer);button._ebpCopyTimer=setTimeout(()=>{label.textContent=prev;},1800);}}});}return;}if(button.hasAttribute('data-ebp-copy-module')){copy(localURL('/ebp')).then(okay=>{if(okay)track('resource_share',{share_type:'link'});});return;}if(button.hasAttribute('data-sidebar-close')){const shell=document.querySelector('.emr-shell');if(shell){shell.classList.remove('sidebar-open');const bd=shell.querySelector('.sb-backdrop');if(bd)bd.hidden=true;document.querySelector('[data-menu]')?.setAttribute('aria-expanded','false');}return;}if(button.hasAttribute('data-ws-toggle')){const id=button.dataset.wsToggle,drawer=button.closest('.ws-entry')?.querySelector(`[data-ws-drawer="${id}"]`);if(drawer){const open=drawer.hidden;drawer.hidden=!open;button.setAttribute('aria-expanded',String(open));button.querySelector('.ws-chev')?.classList.toggle('open',open);}return;}if(button.hasAttribute('data-ref-mode')){refViewMode=button.dataset.refMode;render();return;}if(button.classList.contains('skip')){event.preventDefault();document.querySelector('#main')?.focus();document.querySelector('#main')?.scrollIntoView({block:'start'});}else if(button.classList.contains('native-direct')&&phoneScreen()&&document.querySelector('.native-player.native-active')){event.preventDefault();playerScreen(true,true);}else if(button.hasAttribute('data-reload-catalog'))location.reload();else if(button.hasAttribute('data-report'))reportDialog(button.dataset.report);else if(button.hasAttribute('data-copy-report')){const form=button.closest('[data-report-form]'),report=reportText(form,reportSubject(form.dataset.reportId));copy(`${report.title}\n\n${report.body}`);}else if(button.hasAttribute('data-menu')){const shell=document.querySelector('.emr-shell');if(shell){const open=shell.classList.toggle('sidebar-open');const bd=shell.querySelector('.sb-backdrop');if(bd)bd.hidden=!open;button.setAttribute('aria-expanded',String(open));}else{const open=document.querySelector('.topbar').classList.toggle('menu-open');button.setAttribute('aria-expanded',String(open));}}else if(button.hasAttribute('data-preview-info'))openDialog('Local build',`<div class="modal-body"><p>Development only. Public release review is pending. Resources stay connected to their original source applications.</p></div>`);else if(button.hasAttribute('data-player-screen'))playerScreen(!document.documentElement.classList.contains('player-fullscreen'),true);else if(button.hasAttribute('data-player-retry'))retryPlayer();else if(button.hasAttribute('data-launch-native'))launchNative(button.dataset.launchNative);else if(button.hasAttribute('data-add'))toggleResource(button.dataset.add,button.hasAttribute('data-save-view'));else if(button.hasAttribute('data-share-resource')){const asset=byId(button.dataset.shareResource);if(asset){const view=anatomyViewFromRoute(asset),caption=anatomyViewCaption(asset);shareDialog(caption||asset.title,view?localURL('/activity/'+asset.id+'?'+new URLSearchParams({view:view.resource,side:view.side,cohort:view.cohort,...(view.practice?{practice:view.practice}:{})})):localURL('/activity/'+asset.id),{asset,view:!!view});if(view)modal.querySelector('[data-share-panel="link"]').insertAdjacentHTML('beforeend',`<p class="share-view-note">This link opens the current demonstration. <button type="button" class="text-link" data-share-explorer="${asset.id}">Use explorer start link instead</button></p>`);}}else if(button.hasAttribute('data-share-explorer')){const input=document.querySelector('#share-url'),asset=byId(button.dataset.shareExplorer);if(input&&asset){paintShare(localURL('/activity/'+asset.id),asset,false);input.focus();input.select();}}else if(button.hasAttribute('data-share-route'))shareDialog(button.dataset.shareTitle,localURL('/'+button.dataset.shareRoute));else if(button.hasAttribute('data-jump')){const target=document.getElementById(button.dataset.jump);target?.scrollIntoView({block:'start'});const focusable=target?.querySelector('h2 a, h3 a');focusable?.focus({preventScroll:true});}else if(button.hasAttribute('data-show-more')){query.limit+=120;document.querySelector('#library-results').innerHTML=routeLinks(results());rememberNavigation();}else if(button.hasAttribute('data-collection-actions'))collectionActions();else if(button.hasAttribute('data-save-ids')){const entries=displayedCollection();for(const item of entries){const id=byId(item.id)?.id||item.id;if(!saved.includes(id))saved.push(id);if(item.view&&savedView(id,item.view))savedViews[id]=item.view;}persist();syncSelectionPresentation();closeDialog();track('resources_save',{resource_count:entries.length});notify('Resources saved');}else if(button.hasAttribute('data-share-saved'))shareCollection(button.dataset.shareSaved.split(','));else if(button.hasAttribute('data-copy-resources'))copyResourceLinks(button.dataset.copyResources.split(','));else if(button.hasAttribute('data-clear-saved')){saved=[];savedViews={};persist();closeDialog();render();notify('Saved resources cleared');}else if(button.hasAttribute('data-copy-url'))copy(document.querySelector('#share-url').value).then(okay=>{if(okay)track('resource_share',sharing||{share_type:'link'});});else if(button.hasAttribute('data-copy-embed'))copy(document.querySelector('#share-embed').value).then(okay=>{if(okay)track('resource_share',{...sharing,share_type:'embed'});});else if(button.hasAttribute('data-close-dialog'))closeDialog();else if(button.hasAttribute('data-home-tab')){homeTab=button.dataset.homeTab;document.querySelectorAll('[data-home-tab]').forEach(tab=>tab.setAttribute('aria-selected',String(tab.dataset.homeTab===homeTab)));const reg=document.getElementById('home-regions-panel'),top=document.getElementById('home-topics-panel');if(reg)reg.hidden=homeTab==='topics';if(top)top.hidden=homeTab==='regions';}else if(button.hasAttribute('data-clear-filters')){query={q:'',region:'',topic:'',format:'',scope:'',sort:'recommended',limit:120};updateSearchRoute();render();}});
document.addEventListener('input',event=>{if(event.target.id==='library-search'){query.q=event.target.value;query.limit=120;document.querySelector('#library-results').innerHTML=routeLinks(results());updateSearchRoute();}else if(event.target.hasAttribute('data-filter-page')){filterPage(event.target);rememberNavigation();}});
document.addEventListener('submit',event=>{const report=event.target.closest('[data-report-form]');if(report){event.preventDefault();const {title,body}=reportText(report,reportSubject(report.dataset.reportId));location.href=`mailto:${REPORT_TO}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;closeDialog();notify('Report ready in your email app');return;}const form=event.target.closest('[data-search-form]');if(!form)return;event.preventDefault();const q=String(new FormData(form).get('q')||'').trim();query={q,region:'',topic:'',format:'',scope:'',sort:'recommended',limit:120};go('library?q='+encodeURIComponent(q));track('library_search',{result_count:search({q}).length});});
let switchFocus=false;
document.addEventListener('change',event=>{const key={'topic-select':'topic','region-select':'region','format-select':'format','scope-select':'scope','sort-select':'sort'}[event.target.id];if(key){query[key]=event.target.value;query.limit=120;document.querySelector('#library-results').innerHTML=routeLinks(results());if(key!=='sort')updateSearchRoute();}else if(event.target.matches('select[data-switch]')){rememberNavigation();switchFocus=true;go('activity/'+event.target.value);}else if(event.target.name==='share-mode')modal.querySelectorAll('[data-share-panel]').forEach(panel=>{panel.hidden=panel.dataset.sharePanel!==event.target.value;});});
document.addEventListener('devpt:catalog-ready',()=>{
  rememberNavigation();updateCatalog();
  if(catalogValid){
    const retained=[...new Set(saved.map(id=>byId(id)?.id||id))];
    if(retained.join()!==saved.join()){saved=retained;persist();}
  }
  if(!['products','contact','faculty','about'].includes(route().path.split('/')[0])){
    const typing=document.activeElement?.matches?.('.ref-search input')?document.activeElement.value:null;
    render();
    if(typing!==null){
      const input=document.querySelector('.ref-search input');
      if(input){input.value=typing;input.focus();}
    }
  }
  initialPlayerAsset=undefined;
  if(initialPlayerIntent){
    const event=initialPlayerIntent;
    initialPlayerIntent=undefined;
    receiveNativeMessage(event);
  }
});
window.addEventListener('hashchange',onNavigation);
if(!localReview&&routeMap)window.addEventListener('popstate',onNavigation);
// Real hrefs work without JavaScript and with modified clicks. Ordinary local
// navigation keeps the current player when switching within its resource family.
document.addEventListener('click',event=>{
  if(localReview||!routeMap||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest('a[href]');if(!link||link.target||link.hasAttribute('download'))return;
  const url=new URL(link.href,location.href),path=routeMap.fromPath(url.pathname);
  if(url.origin!==location.origin||!path||url.hash)return;
  event.preventDefault();go(path+url.search);
});
// Keep generated content readable while its authoritative live catalog loads.
// A failed/unpublished catalog still replaces the view with the unavailable state.
const pendingGenerated=!window.DEVPT_STATIC_RENDER&&!localReview&&document.getElementById?.('library-page-data')&&window.DEVPT_CATALOG_STATE==='loading'&&!location.hash?.startsWith('#/');
if(pendingGenerated){
  app.setAttribute('aria-busy','true');
  // View links need the full model to validate their anatomy and practice selections.
  const seed=document.getElementById('library-player-data');
  const {path,params}=route();
  if(seed&&!['view','side','cohort','practice'].some(key=>params.has(key))){
    const asset=JSON.parse(seed.textContent);
    if(idPattern.test(asset.id)&&idPattern.test(asset.nativeId)&&path==='activity/'+asset.id){
      initialPlayerAsset=asset;
      renderedRouteKey=routeKey();
      if(autoLaunch())launchNative(asset.id);
    }
  }
}else render();
/** A region's model turns while the pointer or focus is on it; its frames load on first use. */
// Region turntables are short muted loops fetched only on hover or focus; the poster is their first frame, so the swap is seamless.
// VP9 WebM is the smaller file; H.264 MP4 covers browsers without VP9.
const prefers=query=>typeof matchMedia==='function'&&matchMedia(query).matches;
function spin(media,on){if(!media||prefers('(prefers-reduced-motion: reduce)'))return;let video=media.querySelector('video');if(!on){if(video){video.pause();media.classList.remove('turning');}return;}if(!video){video=document.createElement('video');Object.assign(video,{muted:true,loop:true,playsInline:true,preload:'auto'});video.setAttribute('aria-hidden','true');video.className='turn-video';video.src=media.dataset.turn+(video.canPlayType('video/webm; codecs="vp9"')?'.webm':'.mp4');video.addEventListener('playing',()=>media.classList.contains('want-turn')&&media.classList.add('turning'));media.append(video);}media.classList.add('want-turn');video.play().catch(()=>{});}
for(const [type,on] of [['pointerover',true],['pointerout',false],['focusin',true],['focusout',false]])document.addEventListener(type,event=>{const host=event.target.closest?.('.region-card,.ref-head-media');if(!host||(event.relatedTarget&&host.contains(event.relatedTarget)))return;const media=host.matches('[data-turn]')?host:host.querySelector('[data-turn]');if(type.startsWith('pointer')&&!prefers('(hover: hover)'))return;if(!on)media?.classList.remove('want-turn');spin(media,on);});
