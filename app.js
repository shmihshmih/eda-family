const $=s=>document.querySelector(s)
const paths={
heart:'M20 5C17 2 13 4 12 7 10 3 6 3 4 5 0 9 3 14 12 21 21 14 24 9 20 5Z',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
people:'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 21a7 7 0 0 1 14 0M16 5q6 3 0 7M17 15q5 1 5 6',
arrow:'M4 12h16m-7-7 7 7-7 7',
sort:'M7 3v18l-4-4M17 21V3l4 4',
down:'M6 9l6 6 6-6',close:'M5 5l14 14M5 19 19 5',
play:'M7 4v16l13-8Z',pause:'M8 5v14M16 5v14',
steps:'M3 6h2m4 0h12M3 12h2m4 0h12M3 18h2m4 0h12'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
const flower=`<svg viewBox="0 0 112 78" aria-hidden="true"><g fill="#547254"><path d="M108 45Q64 56 34 31M81 46Q64 47 60 17M73 46Q55 43 32 59" stroke="#547254" stroke-width="2.4" fill="none"/><path d="M83 47Q67 32 77 17Q90 26 83 47M89 46Q89 29 106 29Q104 42 89 46M88 49Q77 67 59 64Q66 48 88 49M60 43Q38 50 32 42Q45 36 60 43M61 33Q44 26 48 13Q62 20 61 33"/></g><g fill="#bd422b"><path d="M37 34Q14 39 5 19L18 21 14 6 28 15 33 4Q46 21 37 34"/><circle cx="60" cy="12" r="6"/><circle cx="29" cy="61" r="7"/><circle cx="44" cy="68" r="5"/></g><circle cx="12" cy="47" r="4" fill="#db9636"/></svg>`
$('h1').innerHTML=flower+'<span>Домашние рецепты</span>'+flower
$('#search').insertAdjacentHTML('afterbegin',icon('search'))
$('#sort').insertAdjacentHTML('afterbegin',icon('sort'))
$('#sort').insertAdjacentHTML('beforeend',icon('down'))
let favorites=[],only=false,category=0,section='Все'
const kitchens=$('.tools nav')
const tabs=$('#sections')
let method=''
const methods=$('#methods')
methods.innerHTML=Object.entries({'':'Все способы',...methodLabels}).map(([key,label])=>`<button data-method="${key}">${label}</button>`).join('')
for(const btn of methods.children)btn.onclick=()=>{method=btn.dataset.method;render()}
function cookingInfo(r,details=false){
 const entries=Object.entries(cooking[r.id])
 if(details)return '<dl class="cooking">'+entries.map(([key,text])=>`<div><dt>${methodLabels[key]}</dt><dd>${text}</dd></div>`).join('')+'</dl>'
 return '<div class="method-tags">'+entries.map(([key])=>`<span>${methodLabels[key]}</span>`).join('')+'</div>'
}
tabs.innerHTML=Object.keys(sections).map(name=>`<button>${name}</button>`).join('')
for(const btn of tabs.children)btn.onclick=()=>{section=btn.textContent;render()}
try{favorites=JSON.parse(localStorage.skatert||'[]')}catch{}
const grid=$('#grid'),saved=$('#saved'),input=$('input'),sort=$('select'),dialog=$('dialog')
const fav=id=>`<button class="fav" data-id="${id}" aria-label="Избранное, ${recipes[id].name}" aria-pressed="${favorites.includes(id)}">${icon('heart')}</button>`
const dish=id=>recipes[id].art?mealArt(recipes[id].art):id===6?applePie():`<div class="dish d${id}" style="background-position:${id%3*50}% ${id<3?0:100}%"></div>`
const meta=r=>`<div class="meta">${icon('time')}${r.time} мин${icon('people')}${r.portions} ${r.portions>=5?'порций':'порции'}${icon('steps')}${r.steps.length} ${r.steps.length===4?'шага':'шагов'}</div>`
const norm=s=>s.toLowerCase().replaceAll('ё','е')
function render(){
 saved.innerHTML=icon('heart')+'<span>Избранное</span>'+(favorites.length?' '+favorites.length:'')
 saved.setAttribute('aria-pressed',only)
 kitchens.innerHTML=['Все кухни','Русская кухня','Татарская кухня'].map((t,i)=>`<button aria-pressed="${category===i}" data-cat="${i}">${t}</button>`).join('')
 for(const btn of tabs.children)btn.setAttribute('aria-pressed',btn.textContent===section)
 for(const btn of methods.children)btn.setAttribute('aria-pressed',btn.dataset.method===method)
 const group=sections[section]
 const list=recipes.filter(r=>(!method||cooking[r.id][method])&&(!group||group.includes(r.id))&&(!only||favorites.includes(r.id))&&(!category||r.kitchen===['','Русская','Татарская'][category])&&norm(r.name+' '+r.items+' '+r.kitchen).includes(norm(input.value.trim())))
 if(sort.selectedIndex===1)list.sort((a,b)=>a.time-b.time)
 if(sort.selectedIndex===2)list.sort((a,b)=>a.name.localeCompare(b.name,'ru'))
 grid.innerHTML=list.map(r=>`<article style="--bg:${r.color}"><button class="card" data-open="${r.id}"><div class="art"><span class="tag t${r.kitchen==='Татарская'?1:0}">${r.kitchen}</span>${dish(r.id)}</div><div class="caption"><div class="title">${r.name}${icon('arrow')}</div>${meta(r)}${cookingInfo(r)}${r.id===2||r.art==='vinaigrette'||r.id===3?'<small>'+(r.id!==3?'С варёными овощами':'С готовым бульоном и курицей')+'</small>':''}</div></button>${fav(r.id)}</article>`).join('')||`<section class="empty">${only&&!favorites.length?'В избранном пока пусто. Нажмите на сердечко у рецепта.':'По вашему запросу ничего не нашлось.'}<button class="primary" id="reset">Все рецепты</button></section>`
}
function reset(){method='';section='Все';category=0;only=false;input.value='';sort.selectedIndex=0;render()}
saved.onclick=()=>{const show=!only;reset();only=show;render()}
input.oninput=sort.onchange=render
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.id==='reset')reset()
 if(b.hasAttribute('data-cat')){category=+b.dataset.cat;render();kitchens.children[category].focus()}
 if(b.hasAttribute('data-open'))openRecipe(recipes[+b.dataset.open])
 if(b.classList.contains('fav')){
 const id=+b.dataset.id
 favorites=favorites.includes(id)?favorites.filter(n=>n!==id):[...favorites,id]
 try{localStorage.skatert=JSON.stringify(favorites)}catch{}
 b.setAttribute('aria-pressed',favorites.includes(id));render()
 if(!dialog.open)grid.querySelector('[data-id="'+id+'"]')?.focus()
 }
})

function openRecipe(r){
 dialog.style.setProperty('--bg',r.color)
 dialog.innerHTML=`<div class="top"><h2 id="name">${r.name}</h2>${fav(r.id)}<button id="close" aria-label="Закрыть">${icon('close')}</button></div>${meta(r)}
 <div class="columns"><aside><h3>Ингредиенты</h3>${r.items.split(';').map(row=>{let [a,b]=row.split('|');return `<label><input type="checkbox">${a}<b>${b}</b></label>`}).join('')}</aside>
 <section class="guide"><div id="scene"></div><div class="control"><button id="play" aria-label="Приостановить анимацию">${icon('pause')}</button><div id="progress"></div><span id="count"></span></div>
 <div id="instruction" aria-live="polite"></div><div class="buttons"><button id="back">Назад</button><button class="primary" id="next"></button></div></section></div>`
 dialog.querySelector('.meta').insertAdjacentHTML('afterend',cookingInfo(r,true)+nutrition([r.id]))
 const link='#recipe-'+r.id
 dialog.querySelector('.meta').insertAdjacentHTML('afterend',`<div class="permalink"><a href="${link}">Ссылка на рецепт</a><button type="button">Скопировать</button></div>`)
 const copy=dialog.querySelector('.permalink button')
 if(r.source)copy.insertAdjacentHTML('afterend',`<a href="${r.source}" target="_blank" rel="noopener noreferrer">Оригинал на RussianFood</a>`)
 copy.onclick=async()=>{
  const url=dialog.querySelector('.permalink a').href
  try{await navigator.clipboard.writeText(url);copy.textContent='Скопировано'}
  catch{window.prompt('Скопируйте ссылку',url)}
 }
 let step=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function motion(){
 const svg=$('#scene svg')
 if(svg)paused?svg.pauseAnimations():svg.unpauseAnimations()
 $('#play').innerHTML=icon(paused?'play':'pause')
 $('#play').setAttribute('aria-label',paused?'Запустить анимацию':'Приостановить анимацию')
 }
 function show(i){
 step=i
 const [action,title,desc]=r.steps[i]||[null,'Приятного аппетита!','']
 $('#scene').innerHTML=action?draw(action,r.id,i):dish(r.id)
 $('#play').hidden=!action
 $('#count').textContent=action?'Шаг '+(i+1)+' из '+r.steps.length:'Готово'
 $('#progress').innerHTML=r.steps.map((s,n)=>`<button aria-label="Шаг ${n+1}" class="${n<=i?'active':''}"></button>`).join('')
 Array.from($('#progress').children).forEach((btn,n)=>btn.onclick=()=>show(n))
 $('#instruction').innerHTML='<h3>'+title+'</h3>'+desc
 $('#back').disabled=!i
 $('#next').textContent=!action?'Закрыть':i===r.steps.length-1?'Готово':'Далее →'
 motion()
 }
 $('#play').onclick=()=>{paused=!paused;motion()}
 $('#back').onclick=()=>show(step-1)
 $('#next').onclick=()=>step===r.steps.length?dialog.close():show(step+1)
 $('#close').onclick=()=>dialog.close()
 show(0);dialog.showModal();dialog.scrollTop=0
}
dialog.onclick=e=>{
 if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()}}
render()

const recipeLink=id=>`<a class="recipe-link" data-open="${id}" href="#recipe-${id}">${recipes[id].name}</a>`
function followRecipe(){
 const match=location.hash.match(/^#recipe-(\d+)$/)
 if(match&&recipes[+match[1]])openRecipe(recipes[+match[1]])
 else if(dialog.open)dialog.close()
}
window.addEventListener('hashchange',followRecipe)
dialog.addEventListener('close',()=>{
 if(!dialog.open&&location.hash.startsWith('#recipe-'))history.replaceState(null,'',location.href.split('#')[0])
})
followRecipe()
const mealLinks=ids=>ids.map(id=>{
 const side=accompaniments[id]
 return ([6,muffins].includes(id)?'На десерт — ':'')+recipeLink(id)+(side?' '+side:'')
}).join('. ')
const swaps=[
 [0,4,1,azu],[0,4,2,olivier],[1,3,1,peremyach],[1,6,2,cheeseBread],
 [2,2,1,tatarSoup],[3,3,1,garlicSoup],[3,5,1,meatCrepes],[3,4,1,clayRoast]
].map(([w,d,m,replacement])=>{
 const slot=weeks[w][d][m]
 const original=slot[0]
 const key=replacement===clayRoast?'skatert.clayRoast':'skatert.swap.'+replacement
 try{if(localStorage.getItem(key)==='true')slot[0]=replacement}catch{}
 return {slot,original,replacement,key}
})
function mealChoice(ids){
 const index=swaps.findIndex(s=>s.slot===ids)
 if(index<0)return mealLinks(ids)
 const {original,replacement}=swaps[index]
 const alternative=ids[0]===original?replacement:original
 return mealLinks(ids)+`<button class="swapMeal" data-swap="${index}">Заменить на «${recipes[alternative].name}»</button>`
}
const today=(new Date().getDay()+6)%7
const plan=$('#week')
plan.innerHTML=`<div class="week-head"><h2>Меню на неделю</h2><button id="whole" aria-pressed="false">Вся неделя</button></div>
<div class="options"><div class="weeks" role="group" aria-label="Выбор недели">${weeks.map((_,i)=>`<button>Неделя ${i+1}</button>`).join('')}</div>
<label><input id="showNutrition" type="checkbox" checked> Показывать калории, БЖУ и витамины</label></div>
<div class="days">${week.map(([day],i)=>`<button aria-label="${day}" ${today===i?'aria-current="date"':''}>${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][i]}</button>`).join('')}</div>
<div id="meals" aria-live="polite"></div>`
let selected=today,activeWeek=0
const toggle=$('#showNutrition')
try{
 const previous=Number(localStorage.getItem('skatert.week'))
 if(Number.isInteger(previous)&&weeks[previous])activeWeek=previous
 toggle.checked=localStorage.getItem('skatert.nutrition')!=='false'
}catch{}
function displayNutrition(){
 document.body.classList.toggle('hideNutrition',!toggle.checked)
}
displayNutrition()
toggle.onchange=()=>{
 displayNutrition()
 try{localStorage.setItem('skatert.nutrition',toggle.checked)}catch{}
}
plan.querySelectorAll('.weeks button').forEach((btn,i)=>btn.onclick=()=>{
 activeWeek=i
 try{localStorage.setItem('skatert.week',i)}catch{}
 renderShopping()
 showMeals($('#whole').getAttribute('aria-pressed')==='true')
})
function showMeals(all=false){
 plan.querySelectorAll('.weeks button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===activeWeek))
 $('#whole').setAttribute('aria-pressed',all)
 $('#whole').textContent=all?'Один день':'Вся неделя'
 plan.querySelectorAll('.days button').forEach((btn,i)=>btn.setAttribute('aria-pressed',!all&&i===selected))
 $('#meals').innerHTML=weeks[activeWeek].map(([day,lunch,dinner],i)=>all||i===selected?
 `<div class="meal-row"><h3>${day}${i===today?'<span>Сегодня</span>':''}</h3><div><b>Обед</b>${mealChoice(lunch)}</div><div><b>Ужин</b>${mealChoice(dinner)}</div>${nutrition([...lunch,...dinner],true)}</div>`:'').join('')
}
$('#meals').onclick=e=>{
 const index=e.target.dataset.swap
 if(index===undefined)return
 const {slot,original,replacement,key}=swaps[index]
 const useNew=slot[0]===original
 slot[0]=useNew?replacement:original
 try{localStorage.setItem(key,useNew)}catch{}
 showMeals($('#whole').getAttribute('aria-pressed')==='true')
 renderShopping()
 $('[data-swap="'+index+'"]').focus({preventScroll:true})
}
plan.querySelectorAll('.days button').forEach((btn,i)=>btn.onclick=()=>{selected=i;showMeals()})
$('#whole').onclick=()=>showMeals($('#whole').getAttribute('aria-pressed')==='false')
showMeals()
renderShopping()
