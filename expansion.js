'use strict';
function museumV02Rules(){
 const tech=[
  {id:'survey',name:'Field surveying',cost:12,cash:80,req:[],desc:'Unlock interactive excavation sites.'},
  {id:'workshop',name:'Conservation workshop',cost:18,cash:110,req:[],desc:'Discover recipes by mixing fictional conservation supplies.'},
  {id:'classification',name:'Comparative classification',cost:25,cash:180,req:['survey'],desc:'Expeditions have a better chance of returning unusual artifacts.'},
  {id:'precision',name:'Precision instruments',cost:40,cash:250,req:['survey'],desc:'Gain 4 energy on every future excavation.'},
  {id:'analysis',name:'Material analysis',cost:35,cash:240,req:['workshop'],desc:'Reveals the material best suited to each treatment. Treatments cost fewer supplies.'},
  {id:'publications',name:'Academic publishing',cost:55,cash:400,req:['classification'],desc:'Earn additional research from every new catalog entry.'},
  {id:'interpretation',name:'Historical interpretation',cost:75,cash:550,req:['classification','publications'],desc:'Interpret three ancient clues to uncover an uncharted excavation.'},
  {id:'fieldoffice',name:'Field office',cost:90,cash:750,req:['precision'],desc:'After three manual excavations, ordinary expeditions recover extra supplies.'},
  {id:'mastery',name:'Master conservation',cost:100,cash:800,req:['analysis'],desc:'Unlock a fourth treatment that boosts both income and research.'}
 ];
 const relics=[
 ['star','Star Chart','✶','Lost Archives','Ancient',52],['lens','Obsidian Lens','◈','Lost Archives','Ancient',48],['dial','Celestial Dial','⊕','Lost Archives','Ancient',60],['tablet2','Palimpsest Tablet','▤','Lost Archives','Ancient',56],['key','Ivory Archive Key','⚿','Lost Archives','Ancient',44],['atlas','Impossible Atlas','▣','Lost Archives','Ancient',78]];
 const powers=[
 {name:'Resonance',desc:'Gives all adjacent artifacts +35% income, even across collections.'},
 {name:'Patron magnet',desc:'Adds 8% to museum-wide ticket income.'},
 {name:'Living archive',desc:'Adds 0.6 research per second while displayed.'},
 {name:'Expedition beacon',desc:'Every fifth completed expedition brings an extra artifact while displayed.'},
 {name:'Bridge of eras',desc:'Grants adjacent artifacts +30% income if they belong to a different era.'},
 {name:'Conservator’s touch',desc:'Reduces all ordinary restoration costs by 15% while displayed (maximum 60% reduction).'}
 ];
 const recipes={
 'binder+dust':{id:'seal',name:'Protective seal',cost:['binder','dust'],group:'Fossils',finish:'sealed',desc:'Stabilizes fossil surfaces; +15% income (matching material +30%).'},
 'dust+solvent':{id:'polish',name:'Optical polish',cost:['dust','solvent'],group:'Minerals',finish:'polished',desc:'Enhances mineral clarity; +15% income (matching material +30%).'},
 'binder+solvent':{id:'study',name:'Revealing wash',cost:['binder','solvent'],group:'Antiquities',finish:'studied',desc:'Exposes details; +50% artifact research (matching material +100%).'},
 'binder+dust+solvent':{id:'master',name:'Archival treatment',cost:['binder','dust','solvent'],group:'Lost Archives',finish:'archival',desc:'+20% artifact income and +50% research (matching material doubles both).',req:'mastery'}
 };
 const supplies=['binder','dust','solvent'];
 function fresh(){return {tech:[],materials:{binder:0,dust:0,solvent:0},recipes:[],special:{},dig:null,digs:0,secret:false,experiments:0}}
 function power(a){if(!a||a.rarity<2)return -1;return (a.uid+a.type.split('').reduce((n,c)=>n+c.charCodeAt(0),0))%powers.length}
 function recipeFor(parts){return recipes[parts.slice().sort().join('+')]}
 function valid(x){
  if(!x||!Array.isArray(x.tech)||!x.tech.every(id=>tech.some(t=>t.id===id))||new Set(x.tech).size!==x.tech.length||!x.materials||!supplies.every(k=>Number.isSafeInteger(x.materials[k])&&x.materials[k]>=0)||!Array.isArray(x.recipes)||!x.recipes.every(id=>Object.values(recipes).some(r=>r.id===id))||!x.special||!Object.entries(x.special).every(([g,v])=>['Fossils','Minerals','Antiquities','Ocean'].includes(g)&&['curation','scholarship','fieldwork'].includes(v))||!Number.isSafeInteger(x.digs)||x.digs<0||typeof x.secret!=='boolean'||!Number.isSafeInteger(x.experiments)||x.experiments<0)return false;
  let d=x.dig;return d===null||!!(d&&Number.isInteger(d.site)&&d.site>=0&&d.site<=3&&Number.isInteger(d.energy)&&d.energy>=0&&d.energy<=16&&Array.isArray(d.tiles)&&d.tiles.length===25&&d.tiles.every(t=>t&&['artifact','binder','dust','solvent','empty'].includes(t.kind)&&typeof t.open==='boolean')&&Number.isInteger(d.recovered)&&d.recovered>=0&&d.recovered<=4);
 }
 function newDig(site,extra,rng=Math.random){
  let kinds=['artifact','artifact','artifact','artifact','binder','binder','dust','dust','solvent','solvent',...Array(15).fill('empty')];
  for(let i=kinds.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[kinds[i],kinds[j]]=[kinds[j],kinds[i]]}
  return {site,energy:12+extra,tiles:kinds.map(kind=>({kind,open:false})),recovered:0}
 }
 function nearby(i){return [i>=5?i-5:-1,i<20?i+5:-1,i%5?i-1:-1,i%5<4?i+1:-1].filter(j=>j>=0)}
 function signal(d,i){return nearby(i).filter(j=>d.tiles[j].kind==='artifact'&&!d.tiles[j].open).length}
 function digTile(d,i,tool){let t=d.tiles[i],cost=tool==='brush'?2:1;if(!t||t.open||d.energy<cost||!['brush','pick'].includes(tool))return null;t.open=true;d.energy-=cost;if(t.kind==='artifact')d.recovered++;return {kind:t.kind,careful:tool==='brush'} }
 return {tech,relics,powers,recipes,supplies,fresh,power,recipeFor,valid,newDig,signal,digTile};
}
function installMuseumV02(){
 const R=museumV02Rules(), groups=['Fossils','Minerals','Antiquities','Ocean'], techBy=Object.fromEntries(R.tech.map(t=>[t.id,t])), recBy=Object.fromEntries(Object.values(R.recipes).map(r=>[r.id,r]));
 R.relics.forEach(([id,name,icon,group,era,base])=>{const t={id,name,icon,group,era,base};TYPES.push(t);BY[id]=t});
 const ext=()=>s.x||(s.x=R.fresh()), has=id=>ext().tech.includes(id), known=()=>s.found.length>=3||s.up.lab>0;
 const displayed=()=>s.grid.map(artifact).filter(Boolean), countPower=p=>displayed().filter(a=>R.power(a)===p).length;
 const oldValid=valid, oldBase=base,oldBonus=bonus,oldRates=rates,oldRoll=roll,oldFinish=finishExp,oldRestoreCost=restoreCost,oldDetail=renderDetail,oldProgress=renderProgression,oldStats=renderStats;
 valid=x=>oldValid(x)&&(!('x' in x)||R.valid(x.x))&&x.artifacts.every(a=>!a.finish||['sealed','polished','studied','archival'].includes(a.finish));
 function finishBoost(a,kind){let r=Object.values(R.recipes).find(r=>r.finish===a.finish);if(!r)return 0;let m=BY[a.type].group===r.group?2:1;return kind==='cash'?(r.id==='seal'||r.id==='polish'?.15:r.id==='master'?.20:0)*m:(r.id==='study'||r.id==='master'?.5:0)*m}
 base=a=>oldBase(a)*(1+finishBoost(a,'cash'));
 bonus=i=>{let a=artifact(s.grid[i]);if(!a)return 0;let g=BY[a.type].group;return oldBonus(i)+(ext().special[g]==='curation'?.25:0)+neighbors(i).reduce((n,j)=>{let b=artifact(s.grid[j]);if(!b)return n;let p=R.power(b);return n+(p===0?.35:0)+(p===4&&BY[b.type].era!==BY[a.type].era?.30:0)},0)};
 rates=()=>{let r=oldRates();r.cash*=1+.08*countPower(1);let add=0;for(const a of displayed()){let b=(.12+.11*a.rarity)*(a.condition/100)*(a.trait==='scholarly'?2:1);add+=b*(finishBoost(a,'research')+(ext().special[BY[a.type].group]==='scholarship'?.6:0))}r.research+=add*(1+.3*s.up.lab)+.6*countPower(2);return r};
 restoreCost=a=>Math.ceil(oldRestoreCost(a)*Math.max(.4,1-.15*countPower(5)));
 roll=i=>{let a=oldRoll(i);if(has('classification')&&a.rarity<2&&Math.random()<.16)a.rarity++;return a};
 function addMaterial(k,n=1){ext().materials[k]+=n}
 function supplies(n){for(let i=0;i<n;i++)addMaterial(R.supplies[Math.floor(Math.random()*3)])}
 function recover(a,source){let isNew=!s.found.includes(a.type);s.artifacts.push(a);if(isNew){s.found.push(a.type);if(has('publications'))s.research+=12}log(source+': '+cap(RAR[a.rarity].name)+' '+BY[a.type].name+' ('+a.condition+'%).'+(isNew?' New catalog entry!':''));}
 finishExp=()=>{let i=s.exp.site,before=s.found.length;oldFinish();if(has('publications')&&s.found.length>before)s.research+=12;let x=ext();if(has('workshop'))supplies(2);if(has('fieldoffice')&&x.digs>=3)supplies(3);if(countPower(3)>0&&s.totalExp%5===0)recover(roll(i),'Expedition beacon bonus');if(SITES[i].groups.some(g=>x.special[g]==='fieldwork')&&Math.random()<.25)recover(roll(i),'Collection specialist bonus')};
 function refresh(){render();save()}
 function buyTech(id){let t=techBy[id],x=ext();if(!known()||!t||has(id)||!t.req.every(has)||s.cash<t.cash||s.research<t.cost)return;s.cash-=t.cash;s.research-=t.cost;x.tech.push(id);if(id==='workshop'){R.supplies.forEach(k=>addMaterial(k,3))}log('Research breakthrough: '+t.name+'.');refresh()}
 const digSites=[{name:'Badlands trench',cost:45,unlock:()=>true},{name:'Citadel foundations',cost:140,unlock:()=>s.up.lab>=1},{name:'Coastal wreck',cost:320,unlock:()=>s.up.lab>=2},{name:'The Lost Archive',cost:900,unlock:()=>ext().secret}];
 function openDig(i){let x=ext(),site=digSites[i];if(!has('survey')||x.dig||!site||!site.unlock()||s.cash<site.cost)return;s.cash-=site.cost;x.dig=R.newDig(i,has('precision')?4:0);log('Opened excavation: '+site.name+'.');refresh()}
 let tool='brush',mix=[],notice='';
 function chooseTool(t){if(['brush','pick'].includes(t)){tool=t;renderProgression()}}
 function dig(i){let d=ext().dig;if(!d)return;let result=R.digTile(d,i,tool);if(!result)return;if(result.kind==='artifact'){let a;if(d.site===3){let t=R.relics[Math.floor(Math.random()*R.relics.length)];a={uid:s.nextId++,type:t[0],rarity:Math.random()<.18?3:2,condition:65,trait:'connector'}}else{a=roll(d.site);if(Math.random()<.22&&a.rarity<3)a.rarity++}a.condition=clamp(a.condition+(result.careful?15:-25),10,100);recover(a,'Excavation recovered')}else if(result.kind!=='empty'){addMaterial(result.kind,2);log('Recovered two units of '+result.kind+'.')}if(d.energy===0)log('Excavation energy depleted. Close the site to begin another.');refresh()}
 function closeDig(){let x=ext();if(!x.dig)return;if(x.dig.energy>0&&!confirm('Close this excavation? Unused energy and unexcavated finds will be lost.'))return;x.dig=null;x.digs++;log('Excavation closed.');refresh()}
 function selectMix(k){if(!R.supplies.includes(k))return;mix=mix.includes(k)?mix.filter(a=>a!==k):[...mix,k];renderProgression()}
 function supplyCost(r){return has('analysis')?1:2}
 function experiment(){let x=ext(),r=R.recipeFor(mix);if(!has('workshop')||mix.length<2||mix.some(k=>x.materials[k]<1))return;if(r?.req&&!has(r.req)){notice='The mixture requires advanced conservation research.';renderProgression();return}mix.forEach(k=>x.materials[k]--);x.experiments++;if(r&&!x.recipes.includes(r.id)){x.recipes.push(r.id);notice='Discovered '+r.name+'!';log('Workshop discovered '+r.name+'.')}else{notice=r?'Already known: '+r.name+'.':'No useful treatment discovered.';s.research+=2}mix=[];refresh()}
 function buySupplies(){if(!has('workshop')||s.cash<65)return;s.cash-=65;R.supplies.forEach(k=>addMaterial(k,2));refresh()}
 function treat(id){let x=ext(),r=recBy[id],a=artifact(selection);if(!has('workshop')||!r||!a||!x.recipes.includes(id)||a.finish===r.finish||r.cost.some(k=>x.materials[k]<supplyCost(r)))return;r.cost.forEach(k=>x.materials[k]-=supplyCost(r));a.condition=Math.min(100,a.condition+(BY[a.type].group===r.group?28:14));a.finish=r.finish;notice=r.name+' applied to '+BY[a.type].name+'.';log(notice);refresh()}
 function specialize(g,v){let x=ext();if(!groups.includes(g)||!s.claimed.includes(g)||x.special[g]||!['curation','scholarship','fieldwork'].includes(v))return;x.special[g]=v;log('Collection specialization: '+g+' / '+v+'.');refresh()}
 function revealSecret(){let x=ext();if(!has('interpretation')||x.secret||!['tablet','seal','astrolabe'].every(k=>s.found.includes(k)))return;x.secret=true;log('The clues point to a Lost Archive! A new excavation site is available.');refresh()}
 function btn(label,action,disabled=false,active=false){return '<button onclick="'+action+'" '+(disabled?'disabled ':'')+(active?'class="active"':'')+'>'+esc(label)+'</button>'}
 function h3(title,body){return '<div class="card"><h3>'+esc(title)+'</h3>'+body+'</div>'}
 function researchUI(){let x=ext();return '<h2>Research institute</h2><p class="muted">Purchase knowledge, not just multipliers. Every branch unlocks a new capability.</p>'+R.tech.filter(t=>t.req.every(has)||has(t.id)).map(t=>h3(t.name,'<p class="muted">'+t.desc+'</p>'+btn(has(t.id)?'Researched':money(t.cash)+' + '+t.cost+' research',"museumTech('"+t.id+"')",has(t.id)||s.cash<t.cash||s.research<t.cost))).join('')+(has('interpretation')?h3('An unfinished map','<p class="muted">Catalog a Clay Tablet, Cylinder Seal and Lost Astrolabe to reconstruct the archive’s location. '+['tablet','seal','astrolabe'].filter(k=>s.found.includes(k)).length+'/3 clues.</p>'+btn(x.secret?'Archive located':'Reconstruct the map','museumReveal()',x.secret||!['tablet','seal','astrolabe'].every(k=>s.found.includes(k)))):'')}
 function digUI(){let d=ext().dig;if(!d)return '<h2>Excavation</h2><p class="muted">Choose a dig site. Search carefully using neighboring artifact signals; brush finds safely, or pick faster at the cost of condition.</p>'+digSites.filter(t=>t.unlock()).map(t=>h3(t.name,btn('Open site · '+money(t.cost),'museumOpenDig('+digSites.indexOf(t)+')',s.cash<t.cost))).join('')+'<p class="muted">Completed excavations: '+ext().digs+'</p>';
 return '<div class="row"><h2>'+digSites[d.site].name+'</h2><span class="pill">'+d.energy+' energy</span></div><p class="muted">Number on each unopened tile = adjacent unrecovered artifacts (not the tile itself). Brush: 2 energy, +15 condition. Pick: 1 energy, −25 condition. Four buried artifacts per site.</p><div class="toolbar">'+btn('Brush (2)','museumTool(\'brush\')',false,tool==='brush')+btn('Pick (1)','museumTool(\'pick\')',false,tool==='pick')+'</div><div class="diggrid">'+d.tiles.map((t,i)=>'<button class="digcell '+(t.open?'dug':'')+'" onclick="museumDig('+i+')" '+(t.open||d.energy<(tool==='brush'?2:1)?'disabled':'')+' title="'+(t.open?t.kind:'Adjacent artifact signal: '+R.signal(d,i))+'">'+(t.open?({artifact:'◆',binder:'◉',dust:'✳',solvent:'◒',empty:'·'}[t.kind]):R.signal(d,i))+'</button>').join('')+'</div><p class="muted">Artifacts recovered: '+d.recovered+'/4. Supplies are delivered immediately.</p>'+btn('Close excavation','museumCloseDig()')}
 function workshopUI(){let x=ext(),a=artifact(selection);return '<h2>Conservation workshop</h2><p class="muted">Experiment with two different supplies to discover treatments; a third ingredient becomes useful with master conservation. Treatments replace the previous finish, so choose carefully.</p><div class="toolbar">'+R.supplies.map(k=>btn(cap(k)+' ('+x.materials[k]+')',"museumMix('"+k+"')",false,mix.includes(k))).join('')+'</div><div class="toolbar">'+btn('Experiment (1 of each selected)','museumExperiment()',mix.length<2||mix.some(k=>x.materials[k]<1))+btn('Buy supplies · $65','museumSupplies()',s.cash<65)+'</div><p class="good">'+esc(notice)+'</p><p class="muted">Recipes discovered: '+x.recipes.length+'/'+(has('mastery')?4:3)+' · select an artifact in the hall or storage to treat it.</p>'+x.recipes.map(id=>{let r=recBy[id];return h3(r.name,'<p class="muted">'+r.desc+'<br>Costs '+supplyCost(r)+' each: '+r.cost.join(', ')+(has('analysis')?' · Best on '+r.group:'')+'</p>'+btn(a?'Treat '+BY[a.type].name:'Select an artifact',"museumTreat('"+id+"')",!a||a.finish===r.finish||r.cost.some(k=>x.materials[k]<supplyCost(r))))}).join('')}
 oldProgress; // retain the original renderer for development and collections.
 renderProgression=()=>{let x=ext();const tabs=[['research',known()],['excavation',has('survey')],['workshop',has('workshop')]];for(const [id,show] of tabs){let el=$('tab-'+id);el.hidden=!show;el.classList.toggle('active',tab===id)}if(tabs.some(([id,show])=>tab===id&&!show))tab='upgrades';if(['research','excavation','workshop'].includes(tab)){$('tab-upgrades').classList.remove('active');$('tab-collections').classList.remove('active');$('progression').innerHTML=tab==='research'?researchUI():tab==='excavation'?digUI():workshopUI();return}oldProgress();if(tab==='upgrades'&&!known())$('progression').insertAdjacentHTML('afterbegin','<p class="muted">Next breakthrough: discover 3 different artifact types to unlock the research institute ('+s.found.length+'/3).</p>');if(tab==='collections'){for(const g of s.claimed){let v=x.special[g];$('progression').insertAdjacentHTML('beforeend',h3(g+' specialization',v?'<p class="good">'+cap(v)+' specialization active.</p>':'<p class="muted">Choose a permanent focus for this collection.</p><div class="toolbar">'+[['curation','Curation: +25% exhibit income'],['scholarship','Scholarship: +60% research'],['fieldwork','Fieldwork: 25% extra expedition loot']].map(([id,label])=>btn(label,"museumSpecial('"+g+"','"+id+"')")).join('')+'</div>'))}if(x.secret)$('progression').insertAdjacentHTML('beforeend',h3('Lost Archives','<div class="collection">'+R.relics.map(t=>'<span class="'+(s.found.includes(t[0])?'found':'unknown')+'">'+(s.found.includes(t[0])?t[1]:'???')+'</span>').join('')+'</div><p class="muted">Recover all six archive relics.</p>'))}};
 renderDetail=()=>{oldDetail();let a=artifact(selection);if(!a)return;let p=R.power(a);if(p>=0)$('detail').insertAdjacentHTML('beforeend','<p class="good"><strong>'+R.powers[p].name+'</strong> · '+R.powers[p].desc+'</p>');if(a.finish)$('detail').insertAdjacentHTML('beforeend','<p class="good">Conservation finish: '+cap(a.finish)+'</p>');if(has('workshop'))$('detail').insertAdjacentHTML('beforeend',btn('Open workshop','setTab(\'workshop\')'))};
 renderStats=()=>{oldStats();$('catalog').textContent=s.found.length+' / '+(ext().secret?TYPES.length:TYPES.length-R.relics.length)};
 Object.assign(globalThis,{museumTech:buyTech,museumOpenDig:openDig,museumTool:chooseTool,museumDig:dig,museumCloseDig:closeDig,museumMix:selectMix,museumExperiment:experiment,museumSupplies:buySupplies,museumTreat:treat,museumSpecial:specialize,museumReveal:revealSecret});
 // Keep tab state in the original game, with advanced panes added before initialization.
 document.querySelector('.tabs').insertAdjacentHTML('beforeend','<button id="tab-research" hidden onclick="setTab(\'research\')">Research</button><button id="tab-excavation" hidden onclick="setTab(\'excavation\')">Excavation</button><button id="tab-workshop" hidden onclick="setTab(\'workshop\')">Workshop</button>');
}
