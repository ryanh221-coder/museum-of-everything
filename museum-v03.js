'use strict';
function museumV03Tuning(){
 const original=museumV02Rules;
 museumV02Rules=()=>{const r=original();for(const t of r.tech){t.cost=Math.ceil(t.cost*1.35);t.cash=Math.ceil(t.cash*1.35)}return r};
}
function installMuseumV03(){
 // Calibrate the inherited economy without changing saved balances or ownership.
 for(const site of SITES){site.time=Math.round(site.time*2.5);site.cost=Math.ceil(site.cost*1.25)}
 for(const u of UPG){const cost=u.cost,research=u.research;u.cost=l=>Math.ceil(cost(l)*1.45);u.research=l=>Math.ceil(research(l)*1.25)}
 const originalRates=rates,originalStats=renderStats,originalProgress=renderProgression,originalDetail=renderDetail;
 rates=()=>{const r=originalRates();return {...r,cash:r.cash*.58/Math.pow(1+Math.max(0,r.cash-30)/120,.38),research:r.research*.65/Math.pow(1+Math.max(0,r.research-8)/25,.25)}};
 const pageInfo={
 gallery:['Exhibition gallery','Build a connected exhibition. Examine your finds and curate the collection.'],
 fieldwork:['Field operations','Send expeditions, monitor discoveries, and excavate sites yourself.'],
 institute:['Research institute','Investigate new capabilities and conserve valuable artifacts.'],
 catalog:['Collection archive','Review discoveries, complete collections and choose specializations.'],
 development:['Museum development','Expand the museum and invest in infrastructure and automation.']
 };
 let workspace='gallery',instituteTab='research';
 const known=()=>s.found.length>=3||s.up.lab>0, has=id=>!!s.x?.tech?.includes(id);
 function nav(name,sub){
  if(!pageInfo[name])return;
  workspace=name;
  if(name==='institute'&&sub)instituteTab=sub;
  if(name==='institute'&&instituteTab==='workshop'&&!has('workshop'))instituteTab='research';
  tab=name==='fieldwork'&&has('survey')?'excavation':name==='institute'&&known()?instituteTab:name==='catalog'?'collections':'upgrades';
  render();
  if(window.scrollTo)window.scrollTo({top:0,behavior:'instant'});
 }
 globalThis.museumNavigate=nav;
 setTab=t=>{if(t==='research'||t==='workshop')nav('institute',t);else if(t==='excavation')nav('fieldwork');else if(t==='collections')nav('catalog');else nav('development')};
 function task(){
  if(s.totalExp===0)return ['Begin your collection','Fund a Badlands expedition. Each trip takes about '+SITES[0].time+' seconds.','fieldwork'];
  if(s.grid.filter(Boolean).length<Math.min(3,s.artifacts.length))return ['Prepare an exhibition','Place additional artifacts in display cases to earn income.','gallery'];
  if(!known())return ['Build a diverse catalog','Discover three different artifact types ('+s.found.length+'/3).','fieldwork'];
  if(!has('survey')&&!has('workshop'))return ['Choose a research direction','Field surveying opens active digs; conservation opens crafting.','institute'];
  if(has('survey')&&!s.x.digs&&!s.x.dig)return ['Explore a dig site','Use geological signals and choose your excavation tool.','fieldwork'];
  if(has('workshop')&&!s.x.recipes.length)return ['Discover a treatment','Experiment with different conservation supplies.','institute'];
  if(!s.claimed.length)return ['Earn your first accreditation','Complete a six-artifact collection to unlock a specialization.','catalog'];
  if(!has('interpretation'))return ['Expand your research','Investigate classification, publishing and historical interpretation.','institute'];
  if(!s.x.secret)return ['Investigate the mystery','Find the three clues required by historical interpretation.','institute'];
  return ['Expand the archive','Discover the hidden collection and refine your museum layout.','catalog'];
 }
 function updateNav(){
  const layout=$('museum-layout');layout.dataset.workspace=workspace;layout.dataset.institute=instituteTab;
  for(const k of Object.keys(pageInfo)){const b=$('nav-'+k);b.classList.toggle('current',workspace===k);b.setAttribute('aria-current',workspace===k?'page':'false')}
  $('workspace-title').textContent=pageInfo[workspace][0];$('workspace-description').textContent=pageInfo[workspace][1];
  $('nav-field-status').textContent=s.exp?' • '+Math.max(0,Math.ceil((s.exp.end-Date.now())/1000))+'s':s.x?.dig?' • Dig open':'';
  const t=task();$('goal-title').textContent=t[0];$('goal-text').textContent=t[1];$('goal-link').dataset.page=t[2];
  $('exhibit-status').textContent=s.grid.filter(Boolean).length+' / '+capacity()+' occupied';
 }
 renderStats=()=>{originalStats();updateNav()};
 renderProgression=()=>{
  if(workspace==='gallery')return;
  if(workspace==='fieldwork'){
   if(!has('survey')){$('progression').innerHTML='<h2>Excavation bureau</h2><p class="muted">Field surveying unlocks hands-on excavations. Expeditions continue to operate while you work elsewhere.</p><button onclick="museumNavigate(\'institute\')">Visit research institute</button>';return}tab='excavation';
  }else if(workspace==='institute'){
   if(!known()){$('progression').innerHTML='<h2>Institute not yet established</h2><p class="muted">Discover three distinct artifact types or construct a research laboratory. Current catalog: '+s.found.length+'/3.</p><button onclick="museumNavigate(\'fieldwork\')">Dispatch expeditions</button>';return}
   if(instituteTab==='workshop'&&!has('workshop'))instituteTab='research';tab=instituteTab;
  }else tab=workspace==='catalog'?'collections':'upgrades';
  originalProgress();
  for(const k of ['upgrades','collections','excavation'])$('tab-'+k).hidden=true;
  $('tab-research').hidden=workspace!=='institute'||!known();
  $('tab-workshop').hidden=workspace!=='institute'||!has('workshop');
 };
 renderFloor=()=>{
  let h='';
  for(let i=0;i<16;i++){
   let a=artifact(s.grid[i]);
   if(i>=capacity()){h+='<button class="tile empty locked-case" disabled><span class="case-number">CASE '+String(i+1).padStart(2,'0')+'</span><span class="case-lock">▧</span><small>Expansion required</small></button>';continue}
   if(!a){h+='<button class="tile empty open-case" onclick="caseClick('+i+')"><span class="case-number">CASE '+String(i+1).padStart(2,'0')+'</span><span class="case-lock">+</span><small>Place an artifact</small></button>';continue}
   let t=BY[a.type],b=bonus(i);
   h+='<button class="tile filled '+RAR[a.rarity].name+(selection===a.uid?' active':'')+'" onclick="caseClick('+i+')" aria-label="'+esc(t.name)+'"><span class="case-number">CASE '+String(i+1).padStart(2,'0')+'</span><div class="art-frame">'+museumArtifactArt(a.type)+'</div><span class="rarity">'+RAR[a.rarity].name+'</span><span class="name">'+esc(t.name)+'</span><span class="condition-track"><i style="width:'+a.condition+'%"></i></span><small class="good">$'+num(base(a)*(1+b))+'/s'+(b?' · +'+Math.round(b*100)+'% adjacency':'')+'</small></button>'
  }
  $('floor').innerHTML=h;
 };
 renderInventory=()=>{
  let inv=s.artifacts.filter(a=>!s.grid.includes(a.uid));inv.sort((a,b)=>sortMode===0?b.uid-a.uid:sortMode===1?base(b)-base(a):BY[a.type].name.localeCompare(BY[b.type].name));
  $('stock').textContent=inv.length+' in storage';$('sort').textContent='Sort: '+['newest','value','name'][sortMode];
  $('inventory').innerHTML=inv.length?inv.map(a=>'<button class="artifact '+RAR[a.rarity].name+(selection===a.uid?' active':'')+'" onclick="selectArtifact('+a.uid+')"><div class="storage-art">'+museumArtifactArt(a.type)+'</div><div class="storage-meta"><span class="rarity">'+RAR[a.rarity].name+'</span><strong>'+esc(BY[a.type].name)+'</strong><small>'+a.condition+'% · $'+num(base(a))+'/s</small></div></button>').join(''):'<div class="empty-note">Your storage is empty. Discover something worth exhibiting.</div>';
 };
 renderDetail=()=>{originalDetail();let a=artifact(selection);if(a)$('detail').insertAdjacentHTML('afterbegin','<div class="inspector-art '+RAR[a.rarity].name+'">'+museumArtifactArt(a.type)+'</div>')};
 // Reconcile live panels only when their markup changes to avoid replacing buttons on every tick.
 globalThis.renderMuseumLive=()=>{
  for(const [id,fn] of [['sites',renderSites],['progression',renderProgression]]){
   if(id==='sites'&&workspace!=='fieldwork'||id==='progression'&&workspace==='gallery')continue;
   const target=$(id),temp=document.createElement('div');
   renderTarget={id,el:temp};try{fn()}finally{renderTarget=null}
   if(target.innerHTML!==temp.innerHTML)target.innerHTML=temp.innerHTML;
  }
 };
}
