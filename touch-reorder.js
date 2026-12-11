(function(root){
  'use strict';
  if(root.PLANNER_TOUCH_REORDER)return;
  let enabled=false,pointer=null,timer=0,bar=null,buttons=[];
  const handles='.task-drag-handle,.category-drag-handle';
  function set(value){
    enabled=!!value;clearTimeout(timer);timer=0;
    if(!enabled&&pointer){const old=pointer;pointer=null;old.handle.dispatchEvent(new PointerEvent('pointercancel',{pointerId:old.id,bubbles:true}))}
    document.documentElement.dataset.touchReorder=enabled?'on':'off';
    for(const button of buttons){button.textContent=enabled?'Gatavs':'Pārvietot';button.setAttribute('aria-pressed',String(enabled))}
    if(bar)bar.hidden=!enabled;
    if(enabled)timer=setTimeout(()=>set(false),30000);
  }
  root.PLANNER_TOUCH_REORDER={active:()=>enabled,stop:()=>set(false)};
  document.addEventListener('pointerdown',event=>{
    if(event.pointerType!=='touch'&&event.pointerType!=='pen')return;
    if(pointer&&pointer.id!==event.pointerId){set(false);return}
    const handle=event.target.closest?.(handles);if(!enabled||!handle)return;
    pointer={handle,id:event.pointerId};clearTimeout(timer);timer=0;
  },true);
  function end(event){if(pointer?.id!==event.pointerId)return;pointer=null;setTimeout(()=>set(false),0)}
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)set(false)});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')set(false)});
  document.addEventListener('close',()=>set(false),true);
  new MutationObserver(()=>set(false)).observe(document.documentElement,{attributes:true,attributeFilter:['data-workspace']});
  function mount(){
    const style=document.createElement('style');style.textContent=`.touch-reorder-toggle,.touch-reorder-notice{display:none}html:not([data-touch-reorder=on]) :is(.task-drag-handle,.category-drag-handle){touch-action:pan-y}html[data-touch-reorder=on] :is(.task-drag-handle,.category-drag-handle){touch-action:none}.touch-reorder-notice[hidden]{display:none!important}@media(max-width:850px),(any-pointer:coarse){html:not([data-touch-reorder=on]) :is(.task-drag-handle,.category-drag-handle){display:none!important}.touch-reorder-toggle{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 10px;font-size:12px;border:1px solid #cbd9df;border-radius:8px;background:#f4f8fa;color:#34505b}.touch-reorder-toggle[aria-pressed=true]{background:#dae9ee;color:#214652}.touch-reorder-notice{position:fixed;bottom:calc(86px + env(safe-area-inset-bottom,0px));left:12px;right:12px;z-index:10000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid #b8cbd3;border-radius:12px;background:#f3f9fc;color:#253f4c;box-shadow:0 6px 24px #172e3926;font-size:13px;line-height:1.4}.touch-reorder-notice button{flex:none;padding:6px 12px;min-height:36px;font-size:13px}.touch-reorder-notice span{min-width:0}.touch-reorder-category-button{margin:8px 0}}`;document.head.append(style);
    function button(container,category=false){if(!container)return;const node=document.createElement('button');node.type='button';node.className='touch-reorder-toggle'+(category?' touch-reorder-category-button':'');node.setAttribute('aria-label','Ieslēgt vai izslēgt uzdevumu un kategoriju pārvilkšanu');node.onclick=()=>set(!enabled);const summary=category?container.querySelector('summary'):null;if(summary)summary.after(node);else container.append(node);buttons.push(node)}
    button(document.querySelector('main.main>.filters'));
    button(document.getElementById('categoryOrganizer'),true);
    bar=document.createElement('div');bar.className='touch-reorder-notice';bar.setAttribute('role','status');bar.hidden=true;
    const message=document.createElement('span');message.textContent='Pārvilkšana ieslēgta. Velc aiz punktu roktura.';
    const done=document.createElement('button');done.type='button';done.textContent='Gatavs';done.onclick=()=>set(false);bar.append(message,done);document.body.append(bar);set(false);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})(window);
