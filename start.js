'use strict';
window.pulseFilesOK=window.pulseLoaded===27;
if(window.pulseFilesOK)window.pulseReady(function(){
 const css=document.createElement('style');css.textContent=window.pulseStyles;document.head.appendChild(css)
 const box=$('#q'),oldStyle=$('#mini')
 try{
  box.hidden=true;oldStyle.disabled=true;lab.hidden=false
$$('[data-i]').forEach(x=>x.innerHTML=icon(x.dataset.i))
$('#avatar').innerHTML=avatar
document.addEventListener('click',e=>{
 const button=e.target.closest('button')
 if(!button)return
 const d=button.dataset
 if(d.action)handleAction(d.action)
 if(d.module!==undefined){
  const n=+d.module,open=!expanded.has(n)
  if(open)expanded.add(n);else expanded.delete(n)
  button.setAttribute('aria-expanded',open)
  $('#group'+n).hidden=!open
  if(open)$('#group'+n).scrollIntoView({block:'nearest'})
 }
 if(d.lesson!==undefined)academy.go('practice/'+(+d.lesson+1))
 if(d.step!==undefined)insert(lesson.answer.split('\n')[+d.step])
 if(d.example!==undefined)insert(reference[refGroup][+d.example][0])
 if(d.ref!==undefined)renderReference(+d.ref)
})
$('#mobileMenu').onclick=()=>menu(true)
$('#closeNav').onclick=$('#cover').onclick=()=>menu(false)
$('#task').onclick=()=>selectTab('task')
$('#theory').onclick=()=>selectTab('theory')
$('#tabs').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();selectTab(tab==='task'?'theory':'task');$('#'+tab).focus()}}
$('#line').onsubmit=e=>{e.preventDefault();execute()}
term.addEventListener('click',e=>{if(!e.target.closest('button,input')&&!window.getSelection().toString())focusInput()})
cmd.onkeydown=commandKey
$('#clear').onclick=clear
$('#check').onclick=check
$('#expand').onclick=()=>zoom(!document.body.classList.contains('expanded'))
$('#dismiss').onclick=()=>modal.close()
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!modal.open){
  if(document.body.classList.contains('expanded'))zoom(false)
  else if(document.body.classList.contains('menu-open'))menu(false)
  else if(showHints)hint(false)
 }
})
window.addEventListener('pagehide',keep)
if(document.fonts)document.fonts.ready.then(()=>{term.scrollTop=term.scrollHeight})
openLesson(current,false,true)
academy.init()
if(typeof ResizeObserver==='function'){
 let bannerWidth=0
 const observer=new ResizeObserver(([entry])=>{
   const w=entry.contentRect.width
   if(w!==bannerWidth){bannerWidth=w;draw($('#vista'),lesson.group)}
 })
 observer.observe($('#hero'))
}
if(!storage)toast('Сохранение недоступно. Используй обычное окно браузера.')

  window.scrollTo(0,0)
  
 }catch(e){css.remove();lab.hidden=true;oldStyle.disabled=false;box.hidden=false;throw e}
});
;window.pulseLoaded++;
