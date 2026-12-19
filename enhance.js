const sizeNames=['Extra Extra Small','Extra Small','Small','Medium','Large','Extra Large'];
Object.assign(defaults,{buttonSize:2,showBack:false,pageOrder:[],buttonLayouts:{},pageSizeLocks:{}});settings={...defaults,...settings};
let backAdvance=null;
const newThemes={midnight:['Midnight Blue','#101827','#23334c','#eef5ff','#86baff'],ember:['Dark Ember','#241410','#47271e','#fff0dc','#ff9c58'],amethyst:['Dark Amethyst','#21152e','#39274e','#f5eaff','#c3a0ff'],jade:['Dark Jade','#10251e','#234438','#e4fff1','#73dfad'],graphite:['Graphite','#191b20','#333740','#f6f7fa','#b8c8ed'],rainbow:['Rainbow Tie-Dye','#e9dfff','#fff8ff','#30203f','#7140a0',`url("${new URL("assets/backgrounds/tiedye-rainbow.jpg",document.baseURI).href}")`],cosmic:['Cosmic Tie-Dye','#17112d','#302449','#fff3ff','#cda6ff',`url("${new URL("assets/backgrounds/tiedye-cosmic.jpg",document.baseURI).href}")`],citrus:['Citrus Tie-Dye','#ffe5a8','#fff8e7','#462510','#b94a17',`url("${new URL("assets/backgrounds/tiedye-citrus.jpg",document.baseURI).href}")`],lagoon:['Lagoon Tie-Dye','#b5eee7','#eafffa','#123b46','#176b80',`url("${new URL("assets/backgrounds/tiedye-lagoon.jpg",document.baseURI).href}")`]};
const themeStyle=el('style');themeStyle.textContent=Object.entries(newThemes).map(([k,[n,b,t,i,a]])=>`body[data-theme=${k}]{--bg:${b};--tile:${t};--ink:${i};--accent:${a};--edge:${a};--on:${['midnight','ember','amethyst','jade','graphite','cosmic'].includes(k)?'#151520':'#fff'}}`).join('\n');document.head.append(themeStyle);
function previousScreen(){const list=screens(),x=list[(screenIndex(list)-1+list.length)%list.length];page=x.page;category=x.category||category;side='Front';offset=0;render()}
document.querySelector('#back').onclick=()=>backAdvance?backAdvance():previousScreen();
function screenKey(x){return x.page==='home'?x.category:x.page}
function ordered(keys,order){return [...new Set([...(Array.isArray(order)?order:[]).filter(k=>keys.includes(k)),...keys])]}
function orderScreens(list){return ordered(list.map(screenKey),settings.pageOrder).map(k=>list.find(x=>screenKey(x)===k))}
function boardLabels(key){if(key.startsWith('body:'))return bodyParts[key.slice(5)]||[];if(key.startsWith('custom:'))return (settings.pages.find(p=>p.id===key.slice(7))?.buttons||[]).map(b=>b.label);return [...(vocabulary[key]||[]).map(x=>x[1]),...(settings.additions[key]||[]).map(b=>b.label)]}
function arrangeBoard(board,key){const items=Array.from(board.children),layout=settings.buttonLayouts?.[key]||{},keys=items.map((_,i)=>String(i));for(const k of ordered(keys,layout.order)){const item=items[Number(k)],span=layout.spans?.[k];if(layout.positions?.[k])item.dataset.position=JSON.stringify(layout.positions[k]);if(span){item.dataset.w=span[0];item.dataset.h=span[1]}board.append(item)}}
function organizationPanel(panel){panel.append(el('h2','Organize pages and buttons'));const keys=[...Object.keys(vocabulary),...settings.pages.map(p=>'custom:'+p.id),'body','type'];const names=k=>k.startsWith('custom:')?settings.pages.find(p=>p.id===k.slice(7))?.name||k:k;const order=ordered(keys,settings.pageOrder);for(const [i,k] of order.entries()){const row=el('div');row.className='editor-row';row.append(el('strong',names(k)));for(const [d,label] of [[-1,'↑'],[1,'↓']]){const b=button(label,()=>{[order[i],order[i+d]]=[order[i+d],order[i]];settings.pageOrder=order;save();render()});b.disabled=i+d<0||i+d>=order.length;b.setAttribute('aria-label','Move '+names(k)+(d<0?' earlier':' later'));row.append(b)}panel.append(row)}const select=el('select');for(const k of [...keys.filter(k=>!['body','type'].includes(k)),'body:Front','body:Back']){const o=el('option',names(k));o.value=k;select.append(o)}panel.append(el('h2','Custom button layout'),el('p','Reorder any button. Drag its lower-right handle to resize it in grid units. Buttons adapt to the available screen.'));panel.append(select);const host=el('div');panel.append(host);function draw(){host.replaceChildren();const k=select.value;const draft=k.startsWith('custom:')?JSON.parse(JSON.stringify(settings.pages.find(p=>p.id===k.slice(7)))):k.startsWith('body:')?{buttons:boardLabels(k).map(label=>({label}))}:{defaultName:k,buttons:JSON.parse(JSON.stringify(settings.additions[k]||[]))};const editor=el('div');host.append(editor);editorLayout(draft,editor,k,layout=>{settings.buttonLayouts[k]=JSON.parse(JSON.stringify(layout));save()});host.append(button('Reset layout',()=>{delete settings.buttonLayouts[k];save();draw()}))}select.onchange=draw;draw()}
function protect(done){const dialog=el('dialog');dialog.className='protector';dialog.append(el('h2','Trace this shape'),el('p','Follow the outline from the green dot all the way around.'));const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 240 220');const shapes=[[[120,25],[210,185],[30,185],[120,25]],[[40,40],[200,40],[200,180],[40,180],[40,40]],[[120,20],[215,110],[120,200],[25,110],[120,20]]];const vertices=shapes[Math.floor(Math.random()*shapes.length)];const ns=svg.namespaceURI;const path=document.createElementNS(ns,'polyline');path.setAttribute('points',vertices.map(p=>p.join(',')).join(' '));path.setAttribute('fill','none');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','12');path.setAttribute('stroke-linejoin','round');svg.append(path);const dot=document.createElementNS(ns,'circle');dot.setAttribute('r','10');dot.setAttribute('fill','#20a65a');svg.append(dot);const trail=document.createElementNS(ns,'polyline');trail.setAttribute('fill','none');trail.setAttribute('stroke','#20a65a');trail.setAttribute('stroke-width','7');svg.append(trail);const samples=[];for(let i=1;i<vertices.length;i++){const a=vertices[i-1],b=vertices[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/10);for(let j=0;j<n;j++)samples.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}samples.push(vertices.at(-1));let index=0,active=false;function reset(){index=0;active=false;trail.setAttribute('points','');dot.setAttribute('cx',samples[0][0]);dot.setAttribute('cy',samples[0][1])}function point(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}function move(e){if(!active)return;const p=point(e);let next=index;for(let j=index;j<Math.min(samples.length,index+5);j++)if(Math.hypot(p.x-samples[j][0],p.y-samples[j][1])<20)next=j;index=next;trail.setAttribute('points',samples.slice(0,index+1).map(p=>p.join(',')).join(' '));dot.setAttribute('cx',samples[index][0]);dot.setAttribute('cy',samples[index][1]);if(index===samples.length-1){dialog.close();dialog.remove();done()}}svg.onpointerdown=e=>{reset();const p=point(e);if(Math.hypot(p.x-samples[0][0],p.y-samples[0][1])<25){active=true;svg.setPointerCapture(e.pointerId)}};svg.onpointermove=move;svg.onpointerup=svg.onpointercancel=reset;dialog.append(svg,button('Try again',reset),button('Cancel',()=>dialog.close()));dialog.onclose=()=>dialog.remove();document.body.append(dialog);reset();dialog.showModal()}

// Page editor ordering uses the same index layout as the communication board.
function editorLayout(p,host,key=p.defaultName||'custom:'+p.id,onCommit=null){
 const locked=p.defaultName?(vocabulary[p.defaultName]||[]):[];
 const labels=[...locked.map(x=>x[1]),...p.buttons.map(b=>b.label)];
 const layout=p._layout||(p._layout=JSON.parse(JSON.stringify(settings.buttonLayouts[key]||{order:[],spans:{}})));
 const ids=ordered(labels.map((_,i)=>String(i)),layout.order);layout.order=ids;
 host.replaceChildren();host.append(el('h2','Move and resize buttons'),el('p','Drag the lower-right corner of any button to resize it, or drag the Move handle into an empty space. '+(onCommit?'Changes save automatically.':'Save the page to apply changes.')));
 const grid=el('div');grid.className='layout-grid editor-move-grid';host.append(grid);
 const mainCSS=getComputedStyle(main);
 const width=main.clientWidth-parseFloat(mainCSS.paddingLeft)-parseFloat(mainCSS.paddingRight);
 const height=main.clientHeight-parseFloat(mainCSS.paddingTop)-3;
 let {cols,rows,size}=boardDimensions(width,height,key,Object.prototype.hasOwnProperty.call(p,"_sizeLock")?p._sizeLock:pageSizeLock(key));
 const gap=8, scale=Math.min(1,(grid.clientWidth||width)/Math.max(1,width)), row=(height-gap*(rows-1))/rows*scale;
 grid.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;grid.style.gridAutoRows=`${Math.max(48,row)}px`;
 const presetInfo=el('p',`${(Object.prototype.hasOwnProperty.call(p,"_sizeLock")?p._sizeLock:pageSizeLock(key))?"Locked":"Appearance"} preset: ${['XXS','XS','S','M','L','XL'][size]} · ${cols} columns × ${rows} rows per screen`);host.insertBefore(presetInfo,grid);
 let placements=[];
 function place(){grid.querySelectorAll('.empty-slot').forEach(x=>x.remove());const tiles=Array.from(grid.querySelectorAll('.layout-tile'));tiles.forEach((t,i)=>{t.dataset.position=JSON.stringify(layout.positions?.[ids[i]]||null)});const groups=packBoard(tiles,cols,rows);placements=[];groups.forEach((group,n)=>{const used=new Set();group.forEach(({i,x,y,w,h})=>{placements[i]={x,y,n,w,h};tiles[i].style.gridColumn=`${x+1} / span ${w}`;tiles[i].style.gridRow=`${n*rows+y+1} / span ${h}`;for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++)used.add((y+dy)*cols+x+dx);});for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(!used.has(y*cols+x)){const slot=el('div');slot.className='empty-slot';slot.setAttribute('aria-hidden','true');slot.style.gridColumn=String(x+1);slot.style.gridRow=String(n*rows+y+1);grid.append(slot);}});}
 function fits(i,x,y,n,w,h){return x>=0&&y>=0&&x+w<=cols&&y+h<=rows&&!placements.some((q,j)=>j!==i&&q.n===n&&x<q.x+q.w&&x+w>q.x&&y<q.y+q.h&&y+h>q.y);}
 function pin(){layout.positions=Object.fromEntries(placements.map((q,i)=>[ids[i],[q.n,q.x,q.y]]));}
 function moveTo(i,x,y,n){const q=placements[i];if(!q||!fits(i,x,y,n,q.w,q.h))return;pin();layout.positions[ids[i]]=[n,x,y];place();onCommit?.(layout);}

 function move(from,to){if(from===to||to<0||to>=ids.length)return;delete layout.positions;ids.splice(to,0,ids.splice(from,1)[0]);layout.order=ids;onCommit?.(layout);editorLayout(p,host,key,onCommit)}
 for(const [i,id] of ids.entries()){
  const tile=el('div');tile.className='layout-tile';tile.dataset.moveIndex=i;
  const n=Number(id), item=p.buttons[n-locked.length];const title=el('strong',labels[n]+(n<locked.length?' 🔒':''));if(n<locked.length&&settings.mode!=='text')tile.append(el('span',locked[n][0]));if(item?.image){const img=el('img');img.src=item.image;img.alt='';img.className='layout-preview-image';tile.append(img);}if(item?.textColor)title.style.color=item.textColor;if(item?.thumbnailColor&&item.placement==='thumbnail')tile.style.backgroundColor=item.thumbnailColor;tile.append(title);
  layout.spans ||= {}; const span=layout.spans[id]||[1,1];
  tile.dataset.w=span[0];tile.dataset.h=span[1];
  const resize=button('↘',()=>{});resize.className='resize-handle';resize.setAttribute('aria-label','Resize '+labels[Number(id)]+' using arrow keys or drag');
  let drag=null;
  const clamp=(n,max)=>Math.max(1,Math.min(4,max,n));
  function setSpan(w,h){const q=placements[i];if(!q||!fits(i,q.x,q.y,q.n,w,h))return;pin();layout.spans[id]=[w,h];tile.dataset.w=w;tile.dataset.h=h;place();}
  function updateDrag(e){
   if(!drag||e.pointerId!==drag.id)return;
   if(e.cancelable)e.preventDefault();
   const rect=grid.getBoundingClientRect();
   const x=e.clientX-rect.left,y=e.clientY-rect.top;
   const w=clamp(Math.round((x-drag.left+drag.insetX+drag.gap)/drag.unit),cols),h=clamp(Math.round((y-drag.top+drag.insetY+drag.rowGap)/drag.row),rows);
   if(w!==Number(tile.dataset.w)||h!==Number(tile.dataset.h))setSpan(w,h);
   drag.marker.style.left=e.clientX+'px';drag.marker.style.top=e.clientY+'px';
  }
  function finishDrag(e,commit){if(!drag||e.pointerId!==drag.id)return;if(commit&&!p.defaultName&&!onCommit)updateDrag(e);const active=drag;drag=null;active.marker.remove();resize.classList.remove('dragging');grid.classList.remove('resizing');window.removeEventListener('pointermove',updateDrag,true);window.removeEventListener('pointerup',endDrag,true);window.removeEventListener('pointercancel',cancelDrag,true);window.removeEventListener('blur',blurDrag);if(resize.hasPointerCapture(e.pointerId))resize.releasePointerCapture(e.pointerId);onCommit?.(layout);}
  const endDrag=e=>finishDrag(e,true),cancelDrag=e=>finishDrag(e,false),blurDrag=()=>{if(drag)finishDrag({pointerId:drag.id},false);};
  resize.onpointerdown=e=>{if(e.button!==0||drag||grid.classList.contains('resizing'))return;e.preventDefault();e.stopPropagation();const css=getComputedStyle(grid),rect=grid.getBoundingClientRect(),tr=tile.getBoundingClientRect(),hr=resize.getBoundingClientRect(),sx=rect.width/Math.max(1,grid.offsetWidth),sy=rect.height/Math.max(1,grid.offsetHeight),gap=(parseFloat(css.columnGap)||0)*sx,rowGap=(parseFloat(css.rowGap)||0)*sy;const marker=el('span','↘');marker.className='resize-finger-marker';marker.setAttribute('aria-hidden','true');document.body.append(marker);drag={id:e.pointerId,left:tr.left-rect.left,top:tr.top-rect.top,insetX:tr.right-(hr.left+hr.width/2),insetY:tr.bottom-(hr.top+hr.height/2),gap,rowGap,unit:Math.max(1,(grid.clientWidth*sx+gap)/cols),row:Math.max(1,(parseFloat(css.gridAutoRows)||72)*sy+rowGap),marker};marker.style.left=e.clientX+'px';marker.style.top=e.clientY+'px';grid.classList.add('resizing');resize.classList.add('dragging');window.addEventListener('pointermove',updateDrag,{capture:true,passive:false});window.addEventListener('pointerup',endDrag,true);window.addEventListener('pointercancel',cancelDrag,true);window.addEventListener('blur',blurDrag);try{resize.setPointerCapture(e.pointerId);}catch(_){} };
  resize.onlostpointercapture=cancelDrag;
  resize.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const w=Math.min(cols,Number(tile.dataset.w)||1),h=Math.min(rows,Number(tile.dataset.h)||1);setSpan(clamp(w+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0),cols),clamp(h+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0),rows));onCommit?.(layout);};
  tile.append(resize);
  const controls=el('div');for(const [d,label] of [[-1,'←'],[1,'→']]){const b=button(label,()=>move(i,i+d));b.disabled=i+d<0||i+d>=ids.length;b.setAttribute('aria-label','Move '+labels[Number(id)]+(d<0?' earlier':' later'));controls.append(b)}
  const handle=button('↕',()=>{});handle.className='move-handle';handle.setAttribute('aria-label','Drag to move '+labels[Number(id)]);controls.append(handle);const reset=button('↺',()=>{delete layout.spans[id];onCommit?.(layout);editorLayout(p,host,key,onCommit)});reset.setAttribute('aria-label','Reset size of '+labels[Number(id)]);controls.append(reset);tile.append(controls);grid.append(tile);
  let moving=null;
  handle.onpointerdown=e=>{if(e.button!==0||moving)return;e.preventDefault();handle.setPointerCapture(e.pointerId);tile.classList.add('moving');const r=tile.getBoundingClientRect();moving={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};};
  handle.onpointerup=e=>{if(!moving||moving.id!==e.pointerId)return;const m=moving;moving=null;tile.classList.remove('moving');const r=grid.getBoundingClientRect(),css=getComputedStyle(grid),sx=r.width/Math.max(1,grid.offsetWidth),sy=r.height/Math.max(1,grid.offsetHeight),gx=(parseFloat(css.columnGap)||0)*sx,gy=(parseFloat(css.rowGap)||0)*sy,ux=(grid.clientWidth*sx+gx)/cols,uy=(parseFloat(css.gridAutoRows)||1)*sy+gy;const x=Math.round((e.clientX-r.left-m.dx)/ux),yy=Math.round((e.clientY-r.top-m.dy)/uy);if(yy>=0&&yy<Math.ceil(placements.reduce((m,q)=>Math.max(m,q.n+1),1))*rows)moveTo(i,x,yy%rows,Math.floor(yy/rows));};
  handle.onpointercancel=handle.onlostpointercapture=()=>{moving=null;tile.classList.remove('moving');};
  handle.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;e.preventDefault();const q=placements[i];moveTo(i,q.x+d[0],q.y+d[1],q.n);};
 }
 place();
 let lastMetrics='';
 function refreshGeometry(){
  if(!grid.isConnected||grid.classList.contains('resizing')||grid.querySelector('.moving'))return;
  const css=getComputedStyle(main),w=main.clientWidth-(parseFloat(css.paddingLeft)||0)-(parseFloat(css.paddingRight)||0),h=main.clientHeight-(parseFloat(css.paddingTop)||0)-3,gw=grid.clientWidth;
  if(w<=0||h<=0||gw<=0)return;
  const lock=Object.prototype.hasOwnProperty.call(p,'_sizeLock')?p._sizeLock:pageSizeLock(key);
  const next=boardDimensions(w,h,key,lock),rh=Math.max(48,(h-gap*(next.rows-1))/next.rows*Math.min(1,gw/w));
  const metrics=[next.cols,next.rows,Math.round(rh*10)].join(':');if(metrics===lastMetrics)return;lastMetrics=metrics;
  ({cols,rows,size}=next);grid.style.gridTemplateColumns=`repeat(${cols},minmax(0,1fr))`;grid.style.gridAutoRows=`${rh}px`;
  presetInfo.textContent=`${lock?'Locked':'Appearance'} preset: ${['XXS','XS','S','M','L','XL'][size]} · ${cols} columns × ${rows} rows per screen`;place();
 }
 const observer=new ResizeObserver(()=>{if(!grid.isConnected){observer.disconnect();return;}refreshGeometry();});observer.observe(main);observer.observe(grid);
 requestAnimationFrame(()=>{refreshGeometry();requestAnimationFrame(refreshGeometry);});
 for(const delay of [100,300,700])setTimeout(refreshGeometry,delay);

}
function editorRemoveLayout(p,index){const l=p._layout;if(!l)return;const n=(p.defaultName?vocabulary[p.defaultName].length:0)+index;const remap=k=>String(Number(k)-(Number(k)>n?1:0));l.order=l.order.filter(k=>Number(k)!==n).map(remap);l.positions=Object.fromEntries(Object.entries(l.positions||{}).filter(([k])=>Number(k)!==n).map(([k,v])=>[remap(k),v]));l.spans=Object.fromEntries(Object.entries(l.spans||{}).filter(([k])=>Number(k)!==n).map(([k,v])=>[remap(k),v]));}

// Compact, explicit theme groups; no nested scrolling or native picker clipping.
function buildThemePicker(){
 const groups=[['Classic',['light','dark','colorful','contrast','ocean']],['Color',['forest','sunset','lavender','rose']],['Dark modes',['midnight','ember','amethyst','jade','graphite']],['Tie-dye',['rainbow','cosmic','citrus','lagoon']]];
 const name=id=>newThemes[id]?.[0]||id[0].toUpperCase()+id.slice(1);
 const host=el('section');host.className='theme-chooser';host.append(el('h2','Theme: '+name(settings.theme)));
 const tabs=el('div');tabs.className='theme-groups';host.append(tabs);const choices=el('div');choices.className='theme-choices';host.append(choices);
 let active=Math.max(0,groups.findIndex(g=>g[1].includes(settings.theme)));
 function draw(){tabs.replaceChildren();choices.replaceChildren();groups.forEach(([label,ids],i)=>{const b=button(label,()=>{active=i;draw()});b.setAttribute('aria-pressed',String(i===active));tabs.append(b)});for(const id of groups[active][1]){const b=button('',()=>{selectTheme(id);render();const notice=el('p','Applied '+name(id));notice.setAttribute('role','status');host.isConnected?host.prepend(notice):main.querySelector('.theme-chooser')?.prepend(notice)});b.setAttribute('aria-pressed',String(id===settings.theme));const t=newThemes[id];if(t?.[5]){const img=el('img');img.src=t[5].slice(5,-2);img.alt='';b.append(img)}else if(t){const sw=el('span');sw.className='theme-swatch';sw.style.background=t[1];sw.style.borderColor=t[4];b.append(sw)}b.append(el('span',name(id)+(id===settings.theme?' ✓':'')));choices.append(b)}}draw();return host;
}
