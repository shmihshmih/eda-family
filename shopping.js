// Список составляется из тех же масс, что и таблица пищевой ценности.
const departments={
 'Мясо, птица и рыба':{
  beef:'Говядина',mince:'Говяжий фарш',chicken:'Филе куриного бедра',chickenCook:'Варёная курица',
  turkey:'Филе бедра индейки',turkeyGround:'Фарш индейки',pollock:'Филе минтая',salmon:'Филе горбуши',mackerel:'Филе скумбрии'
 },
 'Овощи, фрукты и зелень':{
  potato:'Картофель',onion:'Лук репчатый',carrot:'Морковь',beet:'Свёкла',cabbage:'Капуста белокочанная',
  pepper:'Перец сладкий',cucumber:'Огурцы',tomato:'Помидоры',zucchini:'Кабачок',cauliflower:'Капуста цветная',
  broccoli:'Брокколи',garlic:'Чеснок',parsley:'Петрушка',dill:'Укроп',apple:'Яблоки',berry:'Клубника',lemon:'Лимоны'
 },
 'Молочные продукты и яйца':{egg:'Яйца куриные',milk:'Молоко',sour:'Сметана',cheese:'Сыр твёрдый',butter:'Масло сливочное',curd:'Творог 5%',cream:'Сливки 15%',mayo:'Майонез'},
 'Хлеб и выпечка':{rye:'Хлеб ржаной',borodino:'Хлеб бородинский',wheat:'Хлеб зерновой',flour:'Мука пшеничная',raising:'Разрыхлитель теста',yeast:'Дрожжи сухие',crumbs:'Панировочные сухари'},
 'Крупы и макароны':{rice:'Рис',brown:'Бурый рис',barley:'Перловка',millet:'Пшено',buck:'Гречка',noodles:'Лапша яичная',pasta:'Макароны из твёрдых сортов',wholePasta:'Макароны цельнозерновые',split:'Горох колотый',lentil:'Чечевица красная'},
 'Консервы, соленья и заморозка':{white:'Фасоль белая консервированная',beans:'Фасоль красная консервированная',pickle:'Огурцы солёные',kraut:'Капуста квашеная',peas:'Горошек замороженный',canned:'Горошек консервированный',paste:'Томатная паста'},
 'Проверьте дома':{broth:'Куриный бульон',sunflower:'Масло подсолнечное',sugar:'Сахар',salt:'Соль',blackPepper:'Перец чёрный',cinnamon:'Корица',cumin:'Зира'}
}
const productNames=Object.assign({},...Object.values(departments))
const fresh=new Set([...Object.keys(departments['Мясо, птица и рыба']),'rye','wheat','borodino','berry','dill','parsley','milk','sour','curd','cream','cucumber','tomato','broccoli','cauliflower','zucchini','pepper'])
const aliases={potatoCook:'potato',beetCook:'beet',carrotCook:'carrot',cabbageCook:'cabbage',tomatoCook:'tomato'}
const tripNames=['За неделю','Пн · на Пн–Ср','Чт · на Чт–Пт','Сб · на выходные']
const tripDays=['Пн','Вт','Ср','Чт','Пт','Сб','Вс']
let trip=0
function shoppingList(days){
 const list={}
 days.forEach(([,lunch,dinner],day)=>{
  for(const id of [...lunch,...dinner]){
   const recipe=recipes[id]
   const amounts={...(recipe.grams||weights[id]),salt:0}
   if([3,triangles,belish].includes(id))amounts.blackPepper=0
   if(recipe.cookingOil)amounts.sunflower=recipe.cookingOil
   if(id===pilaf)amounts.cumin=1.3
   for(const [ingredient,grams] of Object.entries(amounts)){
    let key=aliases[ingredient]||ingredient
    if(key==='beef'&&[rolls,peremyach,meatCrepes].includes(id))key='mince'
    if(key==='rye'&&id===beanSalad)key='borodino'
    const batch=fresh.has(key)?(day<3?1:day<5?2:3):1
    const item=list[key]??={batches:new Map()}
    const uses=item.batches.get(batch)||[]
    uses.push({day,id,grams})
    item.batches.set(batch,uses)
   }
  }
 })
 return list
}
function shopAmount(key,g){
 if(!g)return 'по вкусу'
 if(key==='egg'||key==='lemon')return Math.ceil(g/50)+' шт.'
 if(key==='sunflower')return Math.ceil(g*15/14)+' мл'
 if(['broth','milk','cream'].includes(key))return g+' мл'
 return g>=1000?number(g/1000,3)+' кг':number(g)+' г'
}
function renderShopping(){
 const list=shoppingList(weeks[activeWeek])
 const storageKey='skatert.shopping.'+activeWeek
 let checked=new Set()
 try{checked=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
 const root=$('#groceries')
 $('#shopWeek').textContent='Неделя '+(activeWeek+1)
 $('#trips').innerHTML=tripNames.map((name,i)=>`<button aria-pressed="${i===trip}">${name}</button>`).join('')
 Array.from($('#trips').children).forEach((btn,i)=>btn.onclick=()=>{trip=i;renderShopping();$('#trips').children[i].focus()})
 function product(key){
  if(!list[key])return ''
  const batches=[...list[key].batches].filter(([i])=>!trip||trip===i)
  if(!batches.length)return ''
  const name=productNames[key]
  const uses=batches.flatMap(([,items])=>items)
  const amount=shopAmount(key,uses.reduce((sum,use)=>sum+use.grams,0))
  const codes=batches.map(([i])=>i+'-'+key).join(' ')
  const links=batches.map(([i,entries])=>{
   const subtotal=shopAmount(key,entries.reduce((sum,use)=>sum+use.grams,0))
   const recipesForTrip=entries.map(({day,id,grams})=>`<li>${tripDays[day]} · ${recipeLink(id)} · ${key==='lemon'?grams+' мл сока':shopAmount(key,grams)}</li>`).join('')
   return `<li><b>Купить в ${['','пн','чт','сб'][i]} · ${subtotal}</b></li>${recipesForTrip}`
  }).join('')
  const query=encodeURIComponent(key==='chickenCook'?'курица отварная':name)
  const stores=[
   ['Магнит','https://magnit.ru/search?term='],
   ['Пятёрочка','https://5ka.ru/search/?text='],
   ['Лента','https://lenta.com/search/?searchText=']
  ].map(([store,url])=>`<a href="${url}${query}" target="_blank" rel="noopener noreferrer" aria-label="${store} — ${name}">${store} ↗</a>`).join('')
  return `<div class="product"><input type="checkbox" aria-label="Куплено — ${name}" data-codes="${codes}">
  <details><summary>${name}</summary><ul>${links}</ul></details>
  <strong>${amount}</strong><div class="stores">${stores}</div></div>`
 }
 root.innerHTML=Object.entries(departments).map(([name,group])=>{
  const rows=Object.keys(group).map(product).join('')
  return rows?`<section><h3>${name}</h3>${rows}</section>`:''
 }).join('')
 const boxes=[...root.querySelectorAll('input')]
 function refresh(){
  let count=0
  for(const box of boxes){
   const codes=box.dataset.codes.split(' ')
   box.checked=codes.every(code=>checked.has(code))
   box.indeterminate=!box.checked&&codes.some(code=>checked.has(code))
   if(box.checked)count++
  }
  $('#bought').textContent='Куплено '+count+' из '+boxes.length
  $('#clearShop').disabled=!boxes.some(box=>box.checked||box.indeterminate)
  try{localStorage.setItem(storageKey,JSON.stringify([...checked]))}catch{}
 }
 for(const box of boxes)box.onchange=()=>{
  for(const code of box.dataset.codes.split(' '))box.checked?checked.add(code):checked.delete(code)
  refresh()
 }
 $('#clearShop').onclick=()=>{
  for(const box of boxes)for(const code of box.dataset.codes.split(' '))checked.delete(code)
  refresh()
 }
 refresh()
}
