const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
class Element{
  constructor(){this.children=[];this.attrs={};this.hidden=false;this.dataset={}}
  append(...nodes){for(const node of nodes){node.parentElement=this;this.children.push(node)}}
  after(node){node.parentElement=this.parentElement;const a=this.parentElement.children;a.splice(a.indexOf(this)+1,0,node)}
  setAttribute(k,v){this.attrs[k]=v}
  querySelector(){return this.children[0]}
}
const root=new Element(),body=new Element(),head=new Element(),filters=new Element(),organizer=new Element(),summary=new Element();organizer.append(summary);const listeners={},timers=new Map();let sequence=0,workspaceChanged;
const document={readyState:'complete',documentElement:root,body,head,hidden:false,createElement:()=>new Element(),querySelector:()=>filters,getElementById:()=>organizer,addEventListener:(name,fn)=>(listeners[name]??=[]).push(fn)};
const window={},emit=(name,event={})=>(listeners[name]||[]).forEach(fn=>fn(event)),tick=delay=>{for(const[id,t]of [...timers])if(t.delay===delay){timers.delete(id);t.fn()}};
const ctx={window,document,PointerEvent:class{constructor(type,attrs){this.type=type;Object.assign(this,attrs)}},setTimeout:(fn,delay)=>{timers.set(++sequence,{fn,delay});return sequence},clearTimeout:id=>timers.delete(id),MutationObserver:class{constructor(fn){workspaceChanged=fn}observe(){}}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../touch-reorder.js'),'utf8'),ctx);
const api=window.PLANNER_TOUCH_REORDER,button=filters.children[0],bar=body.children[0],categoryButton=organizer.children[1];assert(!api.active());assert.equal(root.dataset.touchReorder,'off');assert(bar.hidden);assert.equal(button.textContent,'Pārvietot');assert.equal(categoryButton.textContent,'Pārvietot');
let cancels=0;const handle={closest:()=>handle,dispatchEvent:event=>{assert.equal(event.type,'pointercancel');assert.equal(event.pointerId,7);cancels++}};
emit('pointerdown',{pointerType:'touch',pointerId:7,target:handle});emit('pointerup',{pointerId:7});tick(0);assert(!api.active());assert.equal(cancels,0);
button.onclick();assert(api.active());assert(!bar.hidden);assert.equal(button.attrs['aria-pressed'],'true');assert.equal(categoryButton.textContent,'Gatavs');
emit('pointerdown',{pointerType:'touch',pointerId:7,target:handle});tick(30000);assert(api.active(),'The idle timeout must not interrupt an intentional drag');emit('pointerup',{pointerId:7});assert(api.active(),'Pointerup handlers can finish their drop before the mode resets');tick(0);assert(!api.active());assert(bar.hidden);assert.equal(cancels,0);
categoryButton.onclick();emit('pointerdown',{pointerType:'pen',pointerId:7,target:handle});api.stop();assert(!api.active());assert.equal(cancels,1,'Closing move mode cancels an unfinished gesture');
button.onclick();tick(30000);assert(!api.active(),'Forgotten move mode expires');button.onclick();document.hidden=true;emit('visibilitychange');assert(!api.active());document.hidden=false;button.onclick();workspaceChanged();assert(!api.active());button.onclick();emit('keydown',{key:'Escape'});assert(!api.active());button.onclick();emit('close');assert(!api.active());button.onclick();emit('pointerdown',{pointerType:'touch',pointerId:7,target:handle});emit('pointerdown',{pointerType:'touch',pointerId:9,target:handle});assert(!api.active());assert.equal(cancels,2,'A second finger cancels the gesture without committing a move');
button.onclick();emit('pointerdown',{pointerType:'touch',pointerId:7,target:handle});emit('pointercancel',{pointerId:7});tick(0);assert(!api.active());
const style=head.children[0].textContent;assert(style.includes('touch-action:pan-y'));assert(style.includes('display:none!important'));const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');assert(html.includes('./touch-reorder.js?v=1'));assert.equal(html.split("!window.PLANNER_TOUCH_REORDER?.active()").length-1,2);const dist=path.join(__dirname,'../dist/touch-reorder.js');if(fs.existsSync(dist))assert.equal(fs.readFileSync(path.join(__dirname,'../touch-reorder.js'),'utf8'),fs.readFileSync(dist,'utf8'));
console.log('Touch reorder opt-in, single-drop reset, idle timeout, scroll safety, cancellation, multi-touch and workspace/dialog cleanup verified.');
