// USDA FoodData Central SR Legacy, per 100 g. FDC IDs in comments.
const foodValues={
 cream:[195,2.96,19.1,3.66,120,0.023,0.19,0.44,0.044,2,0.14,0.8,1.1,0.12,1.7], // 170857
 yeast:[325,40.44,7.61,41.22,0,10.99,4,13.5,1.5,2340,0.07,0.3,0,0,0.4], // 175043
 mayo:[680,0.96,74.85,0.57,16,0.01,0.019,0.172,0.008,5,0.12,0,0.2,3.28,163], // 171009
 blackPepper:[251,10.39,3.26,63.95,27,0.108,0.18,1.399,0.291,17,0,0,0,1.04,163.7], // 170931
 pasta:[371.0,13.04,1.51,74.67,0.0,0.09,0.06,0.431,0.142,18.0,0.0,0.0,0.0,0.11,0.1], // 168927 Pasta, dry, unenriched
 wholePasta:[352.0,13.87,2.93,73.37,null,0.407,0.218,0.87,0.283,69.0,0.0,null,0.0,0.46,1.4], // 169738 Pasta, whole-wheat, dry (Includes foods for USDA's Food Distribution Program)
 raising:[51.0,0.1,0.0,24.1,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0], // 172804 Leavening agents, baking powder, double-acting, straight phosphate
 lentil:[352.0,24.63,1.06,63.35,2.0,0.873,0.211,2.14,0.54,479.0,0.0,4.5,0.0,0.49,5.0], // 172420 Lentils, raw
 egg:[143.0,12.56,9.51,0.72,160.0,0.04,0.457,1.533,0.17,47.0,0.89,0.0,2.0,1.05,0.3], // 171287 Egg, whole, raw, fresh
 milk:[61.0,3.15,3.27,4.78,46.0,0.046,0.169,0.373,0.036,5.0,0.45,0.0,0.1,0.07,0.3], // 172217 Milk, whole, 3.25% milkfat, without added vitamin A and vitamin D
 cheese:[403.0,22.87,33.31,3.37,337.0,0.029,0.428,0.41,0.066,27.0,1.1,0.0,0.6,0.71,2.4], // 173414 Cheese, cheddar (Includes foods for USDA's Food Distribution Program)
 butter:[717.0,0.85,81.11,0.06,684.0,0.005,0.034,0.11,0.003,3.0,0.17,0.0,0.0,2.32,7.0], // 173410 Butter, salted
 sour:[198.0,2.44,19.35,4.63,124.0,0.02,0.168,0.472,0.041,6.0,0.21,0.9,0.0,0.38,1.5], // 171257 Cream, sour, cultured
 flour:[364.0,10.33,0.98,76.31,0.0,0.12,0.04,0.438,0.044,26.0,0.0,0.0,0.0,0.06,0.3], // 169761 Wheat flour, white, all-purpose, unenriched
 sugar:[387.0,0.0,0.0,99.98,0.0,0.0,0.019,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0], // 169655 Sugars, granulated
 onion:[44.0,1.36,0.19,10.15,0.0,0.042,0.023,0.113,0.129,15.0,0.0,5.2,0.0,0.02,0.5], // 170001 Onions, cooked, boiled, drained, without salt
 carrot:[41.0,0.93,0.24,9.58,835.0,0.066,0.058,0.273,0.138,19.0,0.0,5.9,0.0,0.66,13.2], // 170393 Carrots, raw
 dill:[43.0,3.46,1.12,7.02,386.0,0.058,0.296,0.397,0.185,150.0,0.0,85.0,0.0,null,null], // 172233 Dill weed, fresh
 parsley:[36.0,2.97,0.79,6.33,421.0,0.086,0.098,0.4,0.09,152.0,0.0,133.0,0.0,0.75,1640.0], // 170416 Parsley, fresh
 cabbage:[25.0,1.28,0.1,5.8,5.0,0.061,0.04,0.212,0.124,43.0,0.0,36.6,0.0,0.15,76.0], // 169975 Cabbage, raw
 cucumber:[15.0,0.65,0.11,3.63,5.0,0.027,0.033,0.259,0.04,7.0,0.0,2.8,0.0,0.03,16.4], // 168409 Cucumber, with peel, raw
 potato:[77.0,2.05,0.09,17.49,0.0,0.081,0.032,0.295,0.298,15.0,0.0,19.7,0.0,0.01,2.0], // 170026 Potatoes, flesh and skin, raw
 beet:[43.0,1.61,0.17,9.56,2.0,0.031,0.04,0.155,0.067,109.0,0.0,4.9,0.0,0.04,0.2], // 169145 Beets, raw
 beetCook:[44.0,1.68,0.18,9.96,2.0,0.027,0.04,0.145,0.067,80.0,0.0,3.6,0.0,0.04,0.2], // 169146 Beets, cooked, boiled, drained
 tomato:[18.0,0.88,0.2,3.89,42.0,0.037,0.019,0.089,0.08,15.0,0.0,13.7,0.0,0.54,7.9], // 170457 Tomatoes, red, ripe, raw, year round average
 paste:[82.0,4.32,0.47,18.91,76.0,0.06,0.153,0.142,0.216,12.0,0.0,21.9,0.0,4.3,11.4], // 170459 Tomato products, canned, paste, without salt added (Includes foods for USDA's Food Distribution Program)
 garlic:[149.0,6.36,0.5,33.06,0.0,0.2,0.11,0.596,1.235,3.0,0.0,31.2,0.0,0.08,1.7], // 169230 Garlic, raw
 pepper:[28.0,0.92,0.2,6.7,147.0,0.059,0.03,0.079,0.233,16.0,0.0,171.0,0.0,1.65,5.1], // 170110 Peppers, sweet, red, cooked, boiled, drained, without salt
 lemon:[22.0,0.35,0.24,6.9,0.0,0.024,0.015,0.131,0.046,20.0,0.0,38.7,0.0,0.15,0.0], // 167747 Lemon juice, raw
 peas:[78.0,5.15,0.27,14.26,105.0,0.283,0.1,0.142,0.113,59.0,0.0,9.9,0.0,0.03,24.0], // 170017 Peas, green, frozen, cooked, boiled, drained, without salt
 sunflower:[884.0,0.0,100.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,41.08,5.4], // 172338 Oil, sunflower, high oleic (70% and over)
 apple:[52.0,0.26,0.17,13.81,3.0,0.017,0.026,0.061,0.041,3.0,0.0,4.6,0.0,0.18,2.2], // 171688 Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)
 cinnamon:[247.0,3.99,1.24,80.59,15.0,0.022,0.041,0.358,0.158,6.0,0.0,3.8,0.0,2.32,31.2], // 171320 Spices, cinnamon, ground
 rice:[365.0,7.13,0.66,79.95,0.0,0.07,0.049,1.014,0.164,8.0,0.0,0.0,0.0,0.11,0.1], // 169756 Rice, white, long-grain, regular, raw, unenriched
 brown:[367.0,7.54,3.2,76.25,0.0,0.541,0.095,1.065,0.477,23.0,0.0,0.0,0.0,0.6,0.6], // 169703 Rice, brown, long-grain, raw (Includes foods for USDA's Food Distribution Program)
 barley:[352.0,9.91,1.16,77.72,1.0,0.191,0.114,0.282,0.26,23.0,0.0,0.0,0.0,0.02,2.2], // 170284 Barley, pearled, raw
 buck:[343.0,13.25,3.4,71.5,0.0,0.101,0.425,1.233,0.21,30.0,0.0,0.0,0.0,null,null], // 170286 Buckwheat
 millet:[378.0,11.02,4.22,72.85,0.0,0.421,0.29,0.848,0.384,85.0,0.0,0.0,0.0,0.05,0.9], // 169702 Millet, raw
 noodles:[384.0,14.16,4.44,71.27,17.0,0.17,0.09,0.912,0.216,29.0,0.29,0.0,0.3,0.37,0.5], // 169755 Noodles, egg, dry, unenriched
 rye:[259.0,8.5,3.3,48.3,0.0,0.434,0.335,0.44,0.075,151.0,0.0,0.4,0.0,0.33,1.2], // 172684 Bread, rye
 wheat:[252.0,12.45,3.5,42.71,0.0,0.394,0.167,0.646,0.215,42.0,0.0,0.0,0.0,2.66,7.8], // 172688 Bread, whole-wheat, commercially prepared
 crumbs:[395.0,13.35,5.3,71.98,0.0,0.967,0.403,0.552,0.121,164.0,0.35,0.0,0.0,0.08,6.6], // 174928 Bread, crumbs, dry, grated, plain
 cauliflower:[23.0,1.84,0.45,4.11,1.0,0.042,0.052,0.508,0.173,44.0,0.0,44.3,0.0,0.07,13.8], // 170397 Cauliflower, cooked, boiled, drained, without salt
 broccoli:[35.0,2.38,0.41,7.18,77.0,0.063,0.123,0.616,0.2,108.0,0.0,64.9,0.0,1.45,141.1], // 169967 Broccoli, cooked, boiled, drained, without salt
 zucchini:[15.0,1.14,0.36,2.69,56.0,0.035,0.024,0.288,0.08,28.0,0.0,12.9,0.0,0.12,4.2], // 169292 Squash, summer, zucchini, includes skin, cooked, boiled, drained, without salt
 kraut:[19.0,0.91,0.14,4.28,1.0,0.021,0.022,0.093,0.13,24.0,0.0,14.7,0.0,0.14,13.0], // 169279 Sauerkraut, canned, solids and liquids
 pickle:[12.0,0.5,0.3,2.41,6.0,0.045,0.057,0.201,0.035,8.0,0.0,2.3,0.0,0.03,17.3], // 168558 Pickles, cucumber, dill or kosher dill
 mackerel:[205.0,18.6,13.89,0.0,50.0,0.176,0.312,0.856,0.399,1.0,8.71,0.4,16.1,1.52,5.0], // 175119 Fish, mackerel, Atlantic, raw
 salmon:[127.0,20.5,4.4,0.0,35.0,0.08,0.105,1.03,0.611,4.0,4.15,0.0,10.9,0.4,0.4], // 175138 Fish, salmon, pink, raw
 split:[364.0,23.12,3.89,61.63,7.0,0.719,0.244,0.962,0.14,15.0,0.0,1.8,0.0,0.12,15.9], // 172428 Peas, green, split, mature seeds, raw
 chickenCook:[177.0,27.29,6.71,0.0,15.0,0.049,0.163,0.746,0.26,6.0,0.22,0.0,0.1,0.27,2.4], // 171451 Chicken, broilers or fryers, meat only, cooked, stewed
 turkeyGround:[148.0,19.66,7.66,0.0,20.0,0.066,0.156,0.993,0.564,7.0,1.0,0.0,0.4,0.09,0.0], // 171505 Turkey, Ground, raw
 chicken:[121.0,19.66,4.12,0.0,7.0,0.088,0.196,null,0.451,4.0,0.61,0.0,0.0,0.18,2.9], // 173627 Chicken, broilers or fryers, dark meat, thigh, meat only, raw
 pollock:[56.0,12.19,0.41,0.0,3.0,0.03,0.08,0.237,0.069,3.0,1.63,0.0,0.2,0.49,0.0], // 175130 Fish, pollock, Alaska, raw (may contain additives to retain moisture)
 beef:[176.0,20.0,10.0,0.0,4.0,0.042,0.151,0.601,0.369,6.0,2.21,0.0,0.1,0.17,0.8], // 174030 Beef, ground, 90% lean meat / 10% fat, raw
 beans:[121.0,8.12,0.93,20.8,0.0,0.06,0.015,null,0.113,23.0,0.0,0.2,0.0,0.03,5.7], // 175243 Beans, kidney, red, mature seeds, canned, drained solids, rinsed in tap water
 turkey:[116.0,20.6,3.69,0.0,19.0,0.059,0.307,1.3,0.482,null,2.17,0.0,0.5,0.18,0.0], // 174518 Turkey, retail parts, thigh, meat only, raw
 broth:[6.0,0.64,0.21,0.44,0.0,0.021,0.059,0.0,0.0,0.0,0.02,0.0,0.0,0.04,0.0], // 174536 Soup, chicken broth, ready-to-serve
 white:[114.0,7.26,0.29,21.2,0.0,0.096,0.037,0.185,0.075,65.0,0.0,0.0,0.0,0.79,2.9], // 175204 Beans, white, mature seeds, canned
 curd:[98.0,11.12,4.3,3.38,37.0,0.027,0.163,0.557,0.046,12.0,0.43,0.0,0.1,0.08,0.0], // 172179 Cheese, cottage, creamed, large or small curd
 berry:[32.0,0.67,0.3,7.68,1.0,0.024,0.022,0.125,0.047,24.0,0.0,58.8,0.0,0.29,2.2], // 167762 Strawberries, raw
 honey:[304.0,0.3,0.0,82.4,0.0,0.0,0.038,0.068,0.024,2.0,0.0,0.5,0.0,0.0,0.0], // 169640 Honey
 powder:[389.0,0.0,0.0,99.77,0.0,0.0,0.019,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0], // 169656 Sugars, powdered
 canned:[71.0,4.33,0.95,11.82,null,0.067,0.04,null,null,30.0,0.0,9.3,0.0,null,null], // 170015 Peas, green, canned, drained solids, rinsed in tap water
 potatoCook:[86.0,1.71,0.1,20.01,0.0,0.098,0.019,0.509,0.269,9.0,0.0,7.4,0.0,0.01,2.2], // 170440 Potatoes, boiled, cooked without skin, flesh, without salt
 carrotCook:[35.0,0.76,0.18,8.22,852.0,0.066,0.044,0.232,0.153,14.0,0.0,3.6,0.0,1.03,13.7], // 170394 Carrots, cooked, boiled, drained, without salt
 cabbageCook:[23.0,1.27,0.06,5.51,4.0,0.061,0.038,0.174,0.112,30.0,0.0,37.5,0.0,0.14,108.7], // 169976 Cabbage, cooked, boiled, drained, without salt
 tomatoCook:[18.0,0.95,0.11,4.01,24.0,0.036,0.022,0.129,0.079,13.0,0.0,22.8,0.0,0.56,2.8], // 170050 Tomatoes, red, ripe, cooked
}

// Массы на весь рецепт в граммах, для молока и бульона 1 мл ≈ 1 г.
const weights={
 0:{curd:600,egg:100,sugar:26,flour:60,sunflower:28,sour:60,berry:120},
 1:{potatoCook:670,flour:270,milk:240,butter:65},
 2:{beetCook:300,potatoCook:300,carrotCook:80,pickle:160,canned:150,sunflower:28,dill:5},
 3:{broth:1500,chickenCook:250,noodles:100,carrotCook:80,onion:100,dill:6},
 4:{milk:500,egg:100,flour:200,sugar:13,sunflower:28,butter:20,honey:40},
 5:{egg:100,flour:190,sugar:4,sunflower:40,powder:16},
 6:{apple:225,egg:100,sugar:70,flour:75,butter:5,cinnamon:0.65},
 [cabbage]:{cabbage:600,cucumber:480,dill:16,sunflower:28,lemon:10},
 [pollock]:{pollock:700,carrotCook:160,onion:200,buck:240,peas:300,sunflower:28},
 [borsch]:{beef:400,beetCook:200,cabbageCook:250,potatoCook:450,carrotCook:80,onion:100,paste:32,sunflower:14,lemon:15,sour:60,rye:140},
 [beans]:{beans:480,brown:240,tomatoCook:500,pepper:300,onion:200,garlic:8,sunflower:28},
 [turkey]:{turkeyGround:600,onion:100,crumbs:32,potatoCook:800,milk:160,butter:30,beetCook:400,sour:30,sunflower:28},
 [omelet]:{egg:400,cauliflower:500,milk:120,cheese:100,butter:20,cucumber:480,wheat:140},
 [peaSoup]:{split:200,chicken:350,potatoCook:300,carrotCook:80,carrot:160,onion:100,rye:140,apple:300,sour:45},
 [mackerel]:{mackerel:700,potatoCook:800,tomato:750,dill:16,lemon:50,sunflower:28},
 [goulash]:{beef:700,barley:240,onion:200,carrotCook:160,paste:32,sunflower:28,kraut:360},
 [beanSalad]:{beetCook:300,potatoCook:600,carrotCook:160,pickle:160,white:300,egg:200,sunflower:28,rye:140},
 [shchi]:{turkey:400,cabbageCook:350,potatoCook:450,onion:100,carrotCook:80,sunflower:14,dill:8,sour:60,rye:140},
 [salmon]:{salmon:700,rice:240,broccoli:500,lemon:50,sunflower:28},
 [rolls]:{beef:470,cabbageCook:330,rice:95,onion:130,paste:43,sour:60,cucumber:320,dill:8},
 [chicken]:{chicken:640,zucchini:500,carrotCook:160,millet:240,sunflower:28,parsley:16}
}

// Порядок соответствует столбцам foodValues. Ориентиры FDA для маркировки.
const nutrients=[
 ['Энергия','ккал',2000],['Белки','г',50],['Жиры','г',78],['Углеводы','г',275],
 ['A','мкг',900],['B1','мг',1.2],['B2','мг',1.3],['B5','мг',5],['B6','мг',1.7],
 ['B9','мкг',400],['B12','мкг',2.4],['C','мг',90],['D','мкг',20],['E','мг',15],['K','мкг',120]
]
const perServing=recipes.map(r=>nutrients.map((_,i)=>{
 let amount=0,partial=false
 for(const [key,grams] of Object.entries(r.grams||weights[r.id])){
  const value=foodValues[key][i]
  if(value===null)partial=true
  else amount+=value*grams/100
 }
 return {amount:amount/r.portions,partial}
}))
function totals(ids){
 return nutrients.map(([label,unit,target],i)=>{
  const amount=ids.reduce((sum,id)=>sum+perServing[id][i].amount,0)
  const partial=ids.some(id=>perServing[id][i].partial)
  const percent=amount/target*100
  return {label,unit,target,amount,percent,partial}
 })
}
const number=(n,digits=1)=>n.toLocaleString('ru-RU',{maximumFractionDigits:digits})
const percentText=p=>p>0&&p<1?'&lt;1%':number(p,0)+'%'
function nutrition(ids,day=false){
 const values=totals(ids)
 const macros=values.slice(0,4).map(({label,amount,unit,percent},i)=>
  `<div>${label}<br><strong>${number(amount,i?1:0)} ${unit}</strong> · ${percentText(percent)}</div>`).join('')
 const rows=values.map(({label,unit,target,amount,percent,partial},i)=>{
  const value=amount>0&&amount<0.01?'&lt;0,01':number(amount,i===0?0:target<25?2:1)
  return `<tr><th scope="row">${label}${partial?'*':''}</th><td>${value} ${unit}</td><td>${number(target)} ${unit}</td><td><div class="coverage"><i style="width:${Math.min(percent,100)}%"></i>${percentText(percent)}</div></td></tr>`
 }).join('')
 return `<section class="nutrition"><strong>${day?'Обед и ужин на человека':'На одну порцию'}</strong>
 <div class="macros">${macros}</div>
 <details><summary>БЖУ и 11 витаминов · доля за сутки</summary>
 <table><thead><tr><th>Состав</th><th>${day?'Всего':'Порция'}</th><th>Ориентир</th><th>Доля</th></tr></thead><tbody>${rows}</tbody></table>
 ${values.some(v=>v.partial)?'<p>* По части ингредиентов нет данных. Показана сумма известных значений.</p>':''}
 <p>${day?'Учтено по одной порции каждого блюда, включая дополнения. Завтрак, перекусы и напитки не входят в расчёт.':'Сумма по ингредиентам разделена на число порций ('+recipes[ids[0]].portions+').'} Проценты отражают долю общих суточных ориентиров <a href="https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels" target="_blank" rel="noopener">FDA</a> при 2 000 ккал. Индивидуальные потребности могут отличаться. 100% — ориентир для сравнения.</p>
 <p>Оценка по <a href="https://fdc.nal.usda.gov/download-datasets/" target="_blank" rel="noopener">USDA FoodData Central</a>. Крупы и лапша взяты сухими, большинство варёных овощей — готовыми. Потери витаминов учтены частично. Для витамина A использованы эквиваленты ретинола, для B9 — пищевые эквиваленты фолата.</p>
 <p>Приняты средние массы. Яйцо весит 50 г, картофелина 150 г, морковь 80 г, ломтик хлеба 35 г, столовая ложка масла 14 г. Для говядины принято 10% жира, для бородинского хлеба использован ржаной.${ids.includes(peremyach)?' Для перемячей учтено 55 г масла в тесте и начинке после жарки. В покупках учтены все 150 г.':''}${ids.includes(5)?' Для кош теле принято 40 г впитавшегося масла на весь рецепт.':''}${ids.includes(dumplings)?' Для вареников использован справочный состав творога жирностью 4,3%.':''}${ids.includes(0)?' Для сырников взят аналог творога жирностью 4%, 60 г сметаны и 120 г ягод на весь рецепт.':''}${ids.includes(4)?' Учтено 40 г мёда на весь рецепт.':''}</p>
 </details></section>`
}
