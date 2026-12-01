(function(){
  'use strict';
  const main=document.querySelector('main.main');if(!main)return;
  const keys={personal:'mana-ikdiena-personal-task-controls-collapsed',work:'mana-ikdiena-work-task-controls-collapsed'},states={personal:false,work:false};for(const [workspace,key]of Object.entries(keys))try{states[workspace]=localStorage.getItem(key)==='true'}catch{}
  const workspace=()=>document.documentElement?.dataset.workspace==='personal'?'personal':'work';
  const toggle=document.createElement('button');toggle.type='button';toggle.id='personalTaskControlsToggle';toggle.className='personal-task-controls-toggle';
  const title=document.createElement('span');title.textContent='Uzdevumi';const action=document.createElement('span');action.className='personal-task-controls-action';toggle.append(title,action);
  const controls=[];for(const [selector,id]of [['.datebar','personalTaskDateControls'],['.sectionhead','personalTaskHeading'],['.filters','personalTaskFilters'],['#sickNotice','sickNotice']]){const node=main.querySelector(selector);if(node){if(!node.id)node.id=id;controls.push({node,selector})}}
  function paint(){const active=workspace(),collapsed=states[active],clock=document.getElementById('calendarGlance');main.classList.toggle('personal-task-controls-collapsed',collapsed);toggle.setAttribute('aria-expanded',String(!collapsed));toggle.setAttribute('aria-label',collapsed?'Rādīt uzdevumu vadīklas':'Samazināt uzdevumu vadīklas');toggle.setAttribute('aria-controls',controls.filter(c=>active==='personal'||c.selector!=='.datebar').map(c=>c.node.id).join(' '));action.textContent=collapsed?'Rādīt vadīklas ⌄':'Samazināt ⌃';if(active==='work'&&clock?.parentElement===main)clock.after(toggle);else main.prepend(toggle)}
  toggle.onclick=()=>{const active=workspace();states[active]=!states[active];try{localStorage.setItem(keys[active],String(states[active]))}catch{}paint()};
  if(document.documentElement)new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-workspace']});window.matchMedia?.('(max-width:850px)').addEventListener('change',paint);paint();
})();
