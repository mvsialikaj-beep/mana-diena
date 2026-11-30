(function(){
  'use strict';
  const dialog=document.getElementById('settingsDialog'),trigger=document.getElementById('settingsOpen'),top=document.querySelector('.top-controls'),panel=dialog?.querySelector('.settings-panel');if(!panel||!trigger||!top)return;
  const make=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
  const groups=new Map();for(const [id,title]of [['appearance','Izskats un izkārtojums'],['planning','Uzdevumi un plānošana'],['reminders','Atgādinājumi'],['tools','Piezīmes'],['account','Konts un dati'],['application','Aplikācija']]){const section=make('details','settings-topic'),summary=make('summary','',title),body=make('div','settings-topic-body'),actions=make('div','settings-topic-actions');section.dataset.topic=id;body.append(actions);section.append(summary,body);groups.set(id,{section,body,actions})}
  const entries=[];for(const [id,group]of [['fontOpen','appearance'],['layoutOpen','appearance'],['categoryOpen','planning'],['sickToggle','planning'],['noteOpen','tools'],['refresh','application']]){const button=document.getElementById(id);if(!button)continue;const label=make('span','settings-action-label');button.append(label);groups.get(group).actions.append(button);entries.push({button,label})}
  function labels(){for(const {button,label}of entries)label.textContent=button.getAttribute('aria-label')||button.title}
  if(typeof window!=='undefined')window.PLANNER_HISTORY?.mount(groups.get('appearance').body);
  labels();trigger.title='Iestatījumi';trigger.setAttribute('aria-label','Iestatījumi');const title=document.getElementById('settingsTitle');if(title)title.textContent='Iestatījumi';
  for(const section of [...panel.querySelectorAll(':scope > .settings-section')]){const name=section.querySelector('summary')?.textContent||'';const group=(section.classList.contains('dashboard-settings')||section.id==='personalMobileBlocks')?'appearance':name.includes('pārcelšana')?'planning':name.includes('Atgādinājumi')?'reminders':'account';groups.get(group).body.append(section)}
  for(const {section}of groups.values())panel.append(section);panel.open=true;trigger.addEventListener('click',labels);
  panel.addEventListener('click',event=>{const button=event.target.closest('button');if(entries.some(entry=>entry.button===button)&&button.id!=='sickToggle'&&dialog.open)dialog.close()},true);
  panel.addEventListener('click',()=>setTimeout(labels,0));
  // Labels make the four mobile navigation targets clear without changing their handlers.
  for(const id of ['newsOpen','settingsOpen']){const button=document.getElementById(id);if(button){const label=make('span','bottom-nav-label',id==='newsOpen'?'Ziņas':'Iestatījumi');button.append(label)}}
  for(const button of top.querySelectorAll('.workspace-switch button')){const icon=make('span','bottom-nav-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=button.dataset.workspace==='work'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M3 12h18m-9 0v4"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m3 11 9-8 9 8v10h-6v-7H9v7H3Z"/></svg>';button.append(icon)}
})();
