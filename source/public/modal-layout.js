/* One modal owns interaction; preserve author-provided accessibility state. */
(() => {
 const saved=new Map(),focusBefore=new WeakMap();let stack=[];
 const isDialog=e=>e?.tagName==='DIALOG',open=e=>isDialog(e)&&e.hasAttribute('open');
 function restore(e){const old=saved.get(e);if(!old)return;for(const [key,value]of Object.entries(old))value===null?e.removeAttribute(key):e.setAttribute(key,value);saved.delete(e);}
 function lock(e){if(!saved.has(e))saved.set(e,{inert:e.getAttribute('inert'),'aria-hidden':e.getAttribute('aria-hidden')});if(!e.hasAttribute('inert'))e.setAttribute('inert','');if(e.getAttribute('aria-hidden')!=='true')e.setAttribute('aria-hidden','true');}
 function sync(records=[]){
  const dialogs=[...document.querySelectorAll('dialog[open]')];stack=stack.filter(open);
  for(const record of records)if(record.attributeName==='open'&&open(record.target)){stack=stack.filter(e=>e!==record.target);stack.push(record.target);}
  for(const d of dialogs)if(!stack.includes(d))stack.push(d);
  const active=stack.at(-1)||null;
  for(const e of [...saved.keys()])if(!e.isConnected||!active||e===active)restore(e);
  for(const e of document.body.children){if(['SCRIPT','STYLE','LINK'].includes(e.tagName))continue;if(active&&e!==active)lock(e);else restore(e);}
  document.body.classList.toggle('cafe-modal-open',!!active);
 }
 if(typeof MutationObserver==='function')new MutationObserver(sync).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
 document.addEventListener('beforetoggle',e=>{if(isDialog(e.target)&&e.newState==='open'&&document.activeElement)focusBefore.set(e.target,document.activeElement);},true);
 document.addEventListener('close',e=>{sync();const prior=focusBefore.get(e.target);if(prior?.isConnected&&!prior.closest('[inert]'))prior.focus?.({preventScroll:true});focusBefore.delete(e.target);},true);document.addEventListener('cancel',()=>queueMicrotask(sync),true);
 globalThis.CafeModalLayout=Object.freeze({sync});sync();
})();
