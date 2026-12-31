function draw(action,id,step){
 const cream='#fff0c1',gold='#e99c40',green='#668457',red='#bf4931',wood='#cb864c',steel='#dfebe7',ink='#50382b'
 const path=(d,c='none')=>`<path d="${d}" fill="${c}"/>`
 const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
 const rect=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const move=(shape,values,dur=2,type='translate')=>`<g>${shape}<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" repeatCount="indefinite"/></g>`
 const group=(x,y,shape)=>`<g transform="translate(${x} ${y})">${shape}</g>`
 const handle=rect(-7,-80,14,86,wood,7)
 const board=rect(46,102,268,82,wood,22)+rect(46,94,268,82,'#eec28a',22)+path('M62 149h40m150 14h35M75 109h38')
 const pan=path('M72 123l12 29q90 57 192 0l12-29','#454349')+rect(262,108,88,14,wood,7)+oval(180,123,108,39,'#77716a')+oval(180,125,98,31,action==='fry'?gold:'#413a36')
 const steam=many(3,i=>move(path('M'+(134+i*48)+' 70q-12-10 0-22t0-22'),'0 0;3 -9;0 0',1.3+i*.3))
 const spots=many(9,i=>oval(123+i%4*32+(i%3)*6,111+i%3*13,5,2,'#ac592b'))
 const diamond=(x,y,c)=>group(x,y,path('M-28 0L6 -16 28 0-6 16Z',c))
 const cubes=(n,x,y,colors)=>many(n,i=>rect(x+i%5*21+(i%2)*3,y+Math.floor(i/5)*14,16,15,colors[i%colors.length],3))
 let scene=''
 switch(action){
 case 'pinch':
 scene=board+group(180,127,move(roundPie(false),'1.4 1.2;1 1;1 1;1.4 1.2',3,'scale'))+
 group(180,127,move(oval(0,0,32,14,'#ad6245'),'1 1;0.55 0.6;0.55 0.6;1 1',3,'scale'))
 break
 case 'fryPie':
 scene=pan+oval(180,125,98,31,gold)+many(2,i=>group(133+i*94,124,move('<g transform="scale(.78)">'+roundPie(true)+'</g>','0 0;0 -5;0 0',1+i*.3)))+steam
 break
 case 'potatoPan':
 scene=pan+many(18,i=>group(115+i%6*24,104+Math.floor(i/6)*17,move(rect(-16,-4,34,10,i%2?gold:cream),'-20;15;-20',1+i%3*.2,'rotate')))+steam
 break
 case 'wrapMeat':
 scene=board+oval(180,127,108,43,'#ffdb85')+rect(118,115,124,25,'#9b522a',11)+move(rect(110,88,140,38,'#efb45e',16),'0 0;0 30;0 30;0 0',2.5)
 break
 case 'crisp':
 scene=pan+many(3,i=>group(180,104+21*i,move(rect(-59,-11,118,22,'#edb058',8)+path('M-42 -9v18M42 -9v18'),'0 0;0 -4;0 0',1.2+i*.2)))+steam
 break
 case 'fillClay':case 'bakeClay':{
 const closed=action==='bakeClay'
 const cubes=rect(137,36,22,18,cream)+rect(172,18,20,19,gold)+rect(203,43,22,19,cream)
 scene=group(180,111,clayPot(closed))+(closed?steam:move(cubes,'0 -12;0 42;0 42',1.7))
 break}
 case 'balls':
 scene=board+many(10,i=>oval(91+i%5*35,116+Math.floor(i/5)*33,15,14,'#dc9f7d'))+
 move(oval(267,74,16,15,'#dc9f7d'),'0 -10;0 70;0 55;0 70;0 -10',2)
 break
 case 'sliceDough':
 scene=board+rect(176,115,112,29,cream,14)+many(4,i=>rect(67+i*27,118,22,29,cream,8))+
 move(path('M100 48H200V96H145Q100 90 100 48Z',steel)+rect(200,50,91,16,wood),'0 -10;0 44;0 -10',1.25)
 break
 case 'stuff':
 scene=board+group(180,127,pepperPair())+move(oval(126,44,28,10,steel)+rect(151,38,78,10,wood)+oval(126,39,22,8,cream),'0 0;0 54;0 0;108 0;108 54;108 0;0 0',4)
 break
 case 'pourTray':case 'roast':{
 const kind=recipes[id].art
 scene=rect(57,80,246,101,steel,15)+rect(66,89,228,81,kind==='potatoEgg'?'#ffcd58':cream,10)+
 (kind==='peppers'?group(180,126,pepperPair()):many(18,i=>oval(88+i%6*37,105+Math.floor(i/6)*24,14,10,[green,cream,kind==='trayChicken'?wood:gold][i%3])))+
 (action==='roast'?steam:move(path('M110 42v79h6V42',gold)+path('M69 18Q82 68 144 25Z',steel),'0 0;130 0;0 0',3))
 break}
 case 'cups':
 scene=board+many(4,i=>group(96+i*56,121,path('M-25 0L-18 37H18L25 0Z',red)+oval(0,0,25,9,cream)+oval(-8,-2,6,4,red)))+
 move(oval(96,65,21,10,steel)+rect(115,59,61,9,wood)+oval(96,88,5,9,cream),'0 0;0 14;56 0;56 14;112 0;112 14;168 0;168 14;0 0',5)
 break
 case 'shapePie':case 'baked':
 scene=(action==='baked'?steam:board)+group(180,126,pastry(recipes[id].art))+
 (action==='shapePie'?move(oval(180,54,10,7,cream),'0 -10;0 27;0 -10'):'')
 break
 case 'fishPrep':case 'ovenFish':case 'ovenRolls':{
 const prep=action==='fishPrep',rolls=action==='ovenRolls'
 const tray=rect(61,74,238,108,steel,15)+rect(72,85,216,86,rolls?red:cream,10)
 const food=rolls?many(8,i=>rect(83+i%4*51,96+Math.floor(i/4)*34,43,27,'#c78842',12)):
 group(180,129,fillet(recipes[id].art))
 scene=(prep?board:tray)+food+(prep?move(oval(180,52,25,22,'#ffde56')+path('M157 52h46m-23 -22v44M164 36l32 32m0 -32l-32 32')+oval(180,85,3,6,gold),'-58 0;58 0;-58 0',3):steam)
 break}
 case 'saute':case 'redPan':case 'brown':case 'patties':case 'toast':case 'fishPan':case 'eggPan':{
 const colors={saute:[gold,cream,red],redPan:[red,'#a53824',gold],brown:[wood,'#e5af78'],toast:['#a35c2e','#d2904f'],eggPan:[cream,'#fff9df']}
 const base=action==='redPan'?oval(180,125,94,29,red):action==='eggPan'?oval(180,125,94,29,'#ffd651'):''
 const food=action==='fishPan'?group(180,124,fillet('pollock')):
 action==='patties'?many(4,i=>oval(130+i%2*92,112+Math.floor(i/2)*25,34,13,wood)):
 many(15,i=>rect(109+i%5*31,101+Math.floor(i/5)*15,17,14,colors[action][i%colors[action].length],action==='eggPan'?7:3))
 scene=pan+base+move(food,'0 0;0 -4;0 0',1.1)+steam
 break}
 case 'apple':
 scene=board+group(239,110,path('M0 -23C-48 -48 -52 10 -21 38Q-11 45 0 39Q14 46 23 37C52 0 44 -47 0 -23',red)+path('M0 -21q0 -18 -9 -25')+path('M0 -30Q7 -54 30 -45Q21 -26 0 -30',green))+
 many(4,i=>group(101+i*19,113+i*6,path('M-29 0Q0 51 29 0Q0 23 -29 0',cream)))+
 move(path('M66 54H180V92Q86 92 66 54Z',steel)+rect(178,52,84,14,wood),'0 -12;0 26;0 -12')
 break
 case 'tin':
 scene=path('M68 90v49a112 53 0 0 0 224 0V90','#676560')+oval(180,90,112,60,steel)+oval(180,92,104,51,cream)+many(6,i=>move(group(117+i*25,105,path('M-29 0Q0 43 29 0Q0 22 -29 0','#fff7cc')),'0 -63;0 0;0 0;0 -63',2+i*.2))
 break
 case 'bake':return applePie(true)
 case 'olivierMix':case 'toss':case 'mix':case 'salad':case 'mash':{
 const salad=['salad','toss','olivierMix'].includes(action),mash=action==='mash'
 const tool=mash?handle+path('M0 6v17m-23 0h46')+oval(0,23,26,6,steel):handle+oval(0,12,12,21,wood)
 const food=salad?cubes(15,130,91,action==='olivierMix'?[cream,green,gold,'#fff9e7']:action==='toss'?[green,'#bdda86',cream]:step===1?['#a32a48']:['#ac2344',green,gold,cream]):oval(180,117,80,22,cream)+oval(156,104,19,7,id===0&&step===0?'#ffc033':'#fff9e7')
 scene=oval(180,118,100,33,'#fdf9e7')+food+group(180,98,move(tool,mash?'0 -17;0 8;0 -17':'-23;23;-23',1.5,mash?'translate':'rotate'))+
 path('M80 118Q91 192 180 192T280 118Q190 168 80 118Z',salad?green:red)+path('M95 143Q180 178 265 143')+many(5,i=>oval(124+i*28,161+8*Math.sin(i*.78),5,5,cream))
 break}
 case 'press':
 scene=board+oval(111,134,41,20,cream)+group(227,127,move(oval(0,0,35,27,cream),'1 1;1.25 .62;1.25 .62;1 1',2,'scale'))+move(rect(218,22,18,59,wood)+oval(227,78,50,12,steel),'0 0;0 22;0 22;0 0')
 break
 case 'shred':case 'cut':case 'beet':case 'diamond':{
 const color=action==='shred'?'#9abc61':action==='beet'?'#9e2245':'#f08b35'
 scene=board+(action==='diamond'?many(6,i=>diamond(92+i%3*63,120+Math.floor(i/3)*36,cream))+diamond(273,134,cream):
 rect(178,109,98,32,color,16)+(id===3?many(8,i=>rect(83+i%4*18,114+i%2*9,13,45,i%2?cream:color)):cubes(15,77,116,[color])))+
 move(path('M102 57H229V99Q117 99 102 57Z',steel)+rect(226,54,93,17,wood,7)+path('M140 88H220'),'0 -10;0 29;0 -10',.94)
 break}
 case 'peas':case 'redSoup':case 'grain':case 'pot':case 'noodle':
 scene=steam+rect(56,102,248,20,wood,10)+rect(87,92,186,96,green,28)+oval(180,91,93,25,steel)+oval(180,94,84,20,action==='redSoup'?'#bb3343':action==='peas'?'#aac959':'#f5cb6c')+
 (action==='noodle'?move(many(10,i=>path('M'+(146+i*7)+' 27q-11 20 0 38t0 26', 'none')),'0 -14;0 6;0 -14'):['grain','peas','redSoup'].includes(action)?many(25,i=>move(oval(112+i*41%138,87+i*7%16,5,action==='grain'?2:5,action==='peas'?green:action==='redSoup'?red:cream),'0 -3;0 2;0 -3',1+i%4*.2)):many(7,i=>move(rect(109+i*20,84+i%2*9,17,13,id===1?cream:step===1?gold:'#f8d3a2'), '0 -4;0 2;0 -4',1+i*.12)))+
 many(6,i=>move(oval(115+i*26,95,4,4,'#ffecac'),'0 0;3 -21;0 0',.7+i*.16))+path('M97 127Q180 150 263 127')
 break
 case 'roll':
 scene=board+oval(180,131,102,39,cream)+move(rect(45,99,270,14,wood,7)+rect(83,89,194,35,'#d99e5e',13)+path('M105 99H248'),'0 -12;0 37;0 -12')
 break
 case 'cakes':case 'pancake':case 'pour':{
 const cake=(x,y)=>oval(x,y,30,15,'#cb762e')+oval(x,y-6,30,14,cream)+oval(x,y-6,24,10,gold)
 scene=pan+(action==='pour'?group(180,126,move(oval(0,0,91,28,cream),'.2 .2;1 1;1 1;.2 .2',3,'scale'))+
 path('M174 51L177 122H183L187 51',cream)+move(path('M144 40q39 64 79 0Z',steel)+path('M217 42L295 12')+oval(183,40,39,10,cream),'-3 180 44;10 180 44;-3 180 44',3,'rotate'):
 action==='cakes'?cake(128,123)+cake(227,123)+move(cake(178,141),'0 0;0 -45;0 0'):move(group(0,124,move(group(0,-124,oval(180,124,89,27,'#f7c264')+spots),'1 1;1 1;1 -1;1 -1;1 1;1 1',2.4,'scale')),'0 0;0 0;0 -57;0 -57;0 0;0 0',2.4))
 break}
 case 'fold':
 scene=board+oval(180,127,107,49,'#f1bc64')+oval(141,126,47,37,cream)+group(180,127,move(path('M0 -49A107 49 0 0 1 0 49Z','#fbd080')+oval(48,-18,11,5,wood)+oval(29,15,8,6,wood)+oval(75,3,7,5,wood),'1 1;1 1;-1 1;-1 1;1 1',3,'scale'))
 break
 case 'fry':
 scene=pan+many(3,i=>move(diamond(123+i*56,125,'#ffc056'),'0 0;0 -6;0 0',.8+i*.23))+many(10,i=>move(oval(103+i*17,121+i%2*16,3,3,cream),'0 0;0 -12;0 0',.7+i*.09))
 break
 case 'dust':
 scene=oval(180,155,119,35,'#fffaf0')+many(9,i=>diamond(105+i%4*50+(i>7?70:0),159-Math.floor(i/4)*24,gold))+move(path('M126 36Q176 106 226 36Z',steel)+rect(222,31,83,10,wood)+oval(176,36,50,10,'white'),' -25 0;25 0;-25 0',1.4)+many(24,i=>move(oval(130+i*19%100,67+i*7%40,1.8,1.8,'white'),'0 0;0 51;0 0',.6+i*.04))
 }
 return `<svg viewBox="0 0 360 210" role="img" aria-label="${recipes[id].steps[step][1]}" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="180" cy="187" rx="117" ry="9" stroke="none" fill="#6d46241c"/>${scene}</svg>`
}
function applePie(animated=false){
 const slices=Array.from({length:16},(_,i)=>`<g transform="rotate(${i*22.5}) translate(0 -61) rotate(34)">
 <path d="M-30 0Q0 37 30 0Q0 12 -30 0" fill="#b63f23"/>
 <path d="M-30 -4Q0 29 30 -4Q0 8 -30 -4" fill="#fff1bc" stroke="#cf752f" stroke-width="1.5"/></g>`).join('')
 return `<svg class="pie" viewBox="0 0 360 210" aria-hidden="true">
 <ellipse cx="180" cy="142" rx="143" ry="62" fill="#8a481c26"/>
 <ellipse cx="180" cy="132" rx="148" ry="62" fill="#fffaf0" stroke="#d7baa0" stroke-width="4"/>
 <ellipse cx="180" cy="132" rx="138" ry="55" fill="none" stroke="#719181" stroke-width="3"/>
 <path d="M71 88v36a109 55 0 0 0 218 0V88" fill="#a8491d"/>
 <path d="M74 88v29a106 55 0 0 0 212 0V88" fill="#d47a31"/>
 <g transform="translate(180 88) scale(1.2 .64)">
 <circle r="91" fill="#ce6726"/><circle r="86" fill="#eda044"/><circle r="78" fill="#ffca70"/>
 ${slices}<g transform="scale(.46)">${slices}</g><circle r="9" fill="#c76626"/></g>
 ${animated?'<path d="M145 53q-10 -10 0 -21t0 -21M180 53q-10 -10 0 -21t0 -21M215 53q-10 -10 0 -21t0 -21" fill="none" stroke="#985933" stroke-width="3"><animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite"/></path>':''}</svg>`
}

function fillet(kind){
 if(kind==='barleyFish')kind='salmon'
 if(kind==='fishSalad')kind='mackerel'
 const color=kind==='salmon'?'#f68c63':kind==='mackerel'?'#91a7ad':'#f3d9ac'
 return `<g stroke="#754c34" stroke-width="2" stroke-linecap="round">
 <path d="M-78 13Q-70 -42 12 -23L79 -6L70 17Q-5 38 -78 13Z" fill="${color}"/>
 <path d="M-54 4l16 -21M-28 9l15 -22M-1 10l14 -19M26 10l11 -14" fill="none" stroke="#fff4d6" stroke-width="5"/>
 <circle cx="49" cy="-13" r="20" fill="#ffe064"/><path d="M30 -13h38M49 -32V6M36 -26l26 26M62 -26L36 0" stroke="#fffadd"/></g>`
}

function pastry(kind){
 const muffin='<path d="M-32 0L-23 42H23L32 0Z" fill="#b94832"/><path d="M-20 4l5 32M0 5v31M20 4l-5 32" stroke="#f8a76a" stroke-width="4"/><path d="M-35 2C-50 -40 39 -56 35 2Q0 16 -35 2" fill="#edab51"/><circle cx="-16" cy="-14" r="6" fill="#ba3831"/><circle cx="12" cy="-23" r="7" fill="#b22d29"/>'
 const triangle='<path d="M-54 28L-4 -41Q0 -46 7 -39L56 28Q0 49 -54 28Z" fill="#e29a42"/><path d="M1 -40V3L-52 28M1 3L55 28" stroke="#ffdc8d" stroke-width="7"/><path d="M0 -8L-11 9H11Z" fill="#793c1b"/>'
 const pie=kind==='fishBake'?'<rect x="-104" y="-44" width="208" height="96" rx="18" fill="#557686"/><rect x="-97" y="-42" width="194" height="82" rx="14" fill="#ffcd69"/>'+Array.from({length:12},(_,i)=>`<circle cx="${i%4*47-70}" cy="${Math.floor(i/4)*24-23}" r="10" fill="${i%3?'#db8a34':'#759247'}"/>`).join(''):
 '<ellipse cy="9" rx="107" ry="56" fill="#ad5927"/><ellipse cy="-6" rx="107" ry="55" fill="#f3ac4b"/><ellipse cy="-6" rx="96" ry="48" stroke="#ffe0a2" stroke-width="7" stroke-dasharray="6 4" fill="none"/><ellipse cy="-9" rx="26" ry="15" fill="#9c491e"/><ellipse cy="-16" rx="23" ry="14" fill="#ffcf72"/>'
 const unit=kind==='muffins'?muffin:triangle
 const items=kind==='muffins'||kind==='triangles'?`<g transform="translate(-60 -8)">${unit}</g><g transform="translate(60 -8)">${unit}</g><g transform="translate(0 16)">${unit}</g>`:pie
 return `<g stroke="#784326" stroke-width="2" stroke-linejoin="round">${items}</g>`
}

function pepperPair(){
 return [-54,54].map(x=>`<g transform="translate(${x} 0)" stroke="#95351a" stroke-width="2">
 <path d="M-46 -10Q-44 49 0 39Q43 48 46 -10Z" fill="#db4927"/>
 <ellipse cy="-10" rx="46" ry="27" fill="#ff8546"/>
 <ellipse cy="-10" rx="39" ry="21" fill="#ffdc84"/>
 ${Array.from({length:12},(_,i)=>`<ellipse cx="${i*17%55-27}" cy="${i*11%26-24}" rx="6" ry="4" fill="${i%2?'#a23b28':'#fff7cd'}"/>`).join('')}</g>`).join('')
}
function clayPot(closed){
 const top=closed?
 '<path d="M-78 -29Q0 -88 78 -29Q0 1 -78 -29" fill="#d37a43"/><ellipse cy="-57" rx="18" ry="9" fill="#984622"/>':
 '<ellipse cy="-28" rx="72" ry="22" fill="#793c22"/>'+
 Array.from({length:15},(_,i)=>`<rect x="${i%5*24-59}" y="${Math.floor(i/5)*12-48}" width="22" height="15" rx="5" fill="${['#f5cb70','#ad572c','#ed8830','#ffe3a2'][i%4]}"/>`).join('')+
 '<path d="M-54 -30l28 -10m-15 -6l6 9m47 5l27 -8m-19 6l5 -12" stroke="#70923e" stroke-width="5"/>'
 return `<g stroke="#68371f" stroke-width="2.5">
 <path d="M-74 -9C-146 -47 -129 48 -78 19M74 -9C146 -47 129 48 78 19" fill="none" stroke="#ad512a" stroke-width="13"/>
 <path d="M-72 -28Q-119 23 -64 66Q0 86 64 66Q119 23 72 -28Z" fill="#b95d32"/>
 <path d="M-93 7Q0 36 93 7L88 31Q0 62 -88 31Z" fill="#f3c079"/>
 <path d="M-86 12l15 19 18 -11 17 20 18 -13 18 18 18 -18 18 13 17 -20 18 11 15 -19" fill="none" stroke="#8f4528" stroke-width="4"/>
 <ellipse cy="-27" rx="83" ry="29" fill="#eb9454"/>${top}
 <path d="M-81 -25Q0 24 81 -25" fill="none" stroke="#e5985c" stroke-width="7"/></g>`
}
function roundPie(fried){
 return `<g stroke="#995127" stroke-width="2"><ellipse cy="6" rx="54" ry="33" fill="${fried?'#b76025':'#e5ad65'}"/>
 <ellipse rx="54" ry="32" fill="${fried?'#f3a741':'#ffdf9a'}"/>
 ${Array.from({length:14},(_,i)=>`<path transform="scale(1 .6) rotate(${360*i/14})" d="M5 -15L-4 -42" fill="none"/>`).join('')}
 <ellipse rx="17" ry="11" fill="#84421e"/><path d="M-9 0l6 -4 5 5 6 -4" stroke="#db975a" fill="none"/></g>`
}
function mealArt(kind){
 const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
 const group=(x,y,shape)=>`<g transform="translate(${x} ${y})">${shape}</g>`
 const pile=(colors,w=11,h=8,count=38)=>Array.from({length:count},(_,i)=>{
 const a=i*2.4,r=Math.sqrt(i/count)
 return `<g transform="translate(${Math.cos(a)*r*54} ${Math.sin(a)*r*30}) rotate(${i*73%140-70})">${oval(0,2,w,h,'#66331655')+oval(0,0,w,h,colors[i%colors.length])}</g>`
 }).join('')
 const salad=pile(['#538343','#9bb94a','#d5e897','#f3f4bb'])
 const rice=pile(['#fff9da','#ffefbf','#fffdf2'],8,4,82)
 const potato=pile(['#ffe4a0','#fff0bc'],20,14,15)
 const patty=(x,y)=>group(x,y,oval(0,4,43,23,'#91401c')+oval(0,0,42,22,'#ca722e')+oval(-8,-5,25,11,'#eb9b43'))
 const soup={lentilSoup:'#df7939',meatballSoup:'#f3ce76',beanSoup:'#bc572e',borsch:'#bb3431',peaSoup:'#d6a440',shchi:'#edbb62',pickleSoup:'#cbad65',fishSoup:'#f2b84f'}[kind]
 let food=''
 if(kind==='peremyach'){
 food=group(123,97,roundPie(true))+group(233,94,roundPie(true))+group(184,137,roundPie(true))
 }else if(kind==='cheeseBread'){
 food=[139,123,107].map(y=>oval(180,y,105,40,'#b56329')+oval(180,y-7,105,39,'#f8bc55')).join('')+group(180,99,pile(['#b56825','#fff4ba','#72983a'],8,4,27))
 }else if(kind==='meatCrepes'){
 food=[0,1,2].map(i=>group(125+i*56,110,`<g transform="rotate(23)"><rect x="-26" y="-55" rx="12" width="52" height="114" fill="#efb25c" stroke="#a8642a" stroke-width="3"/><path d="M-25 -37h50M-25 39h50" stroke="#be7027" stroke-width="3"/><g transform="scale(.32 1)">${pile(['#b66c20','#ffe090'],5,3,14)}</g></g>`)).join('')
 }else if(kind==='olivier'){
 food=oval(180,125,96,44,'#e1cf9d')+group(180,106,'<g transform="scale(1.6 1.3)">'+pile(['#fff9d1','#8ba54b','#f78d32','#fff4dc','#cdb889'],10,8,90)+'</g>')
 }else if(kind==='azu'){
 food=oval(180,117,110,52,'#b74724')+group(180,116,'<g transform="scale(1.45 1.3)">'+pile(['#90451e','#ffcc69','#83a144','#bc6132'],17,6,56)+'</g>')
 }else if(kind==='garlicSoup'||kind==='tatarSoup'){
 food=oval(180,127,109,66,'#c7c1af')+oval(180,111,118,69,'#fffaf1')+oval(180,110,105,57,kind==='garlicSoup'?'#ffde9a':'#eaba63')+
 (kind==='garlicSoup'?oval(180,111,38,19,'#fff9e9')+group(180,110,pile(['#c64c26','#5d8538'],6,3,20)):group(180,109,pile(['#ffedab','#86482a','#ee8d39','#ffe2a0'],19,12,22)))
 }else if(['muffins','triangles','belish','fishBake'].includes(kind)){
 food=group(180,108,pastry(kind))
 }else if(kind==='clayRoast'){
 food=group(180,104,clayPot(false))
 }else if(kind==='peppers'){
 food=group(180,112,pepperPair())
 }else if(kind==='fishPatties'){
 food=group(125,102,potato)+group(232,100,salad)+patty(147,131)+patty(214,143)
 }else if(kind==='potatoEgg'){
 food=group(180,110,pastry('fishBake'))
 }else if(kind==='barleyFish'||kind==='fishSalad'){
 food=group(129,95,kind==='barleyFish'?pile(['#eed598','#73aa43'],7,6,74):salad)+group(230,99,kind==='barleyFish'?pile(['#689d38','#8cbc64']):pile(['#e44730','#f6e8cb','#7ca749']))+group(180,141,fillet(kind))
 }else if(kind==='dumplings'){
 food=oval(180,120,98,48,'#ec8d92')+group(180,113,pile(['#ffe7ba','#fff2db'],19,13,22))+group(188,109,pile(['#bf2626','#ef5042'],11,8,7))
 }else if(['turkeyBuck','beefStew','trayChicken'].includes(kind)){
 const grains={turkeyBuck:pile(['#97542f','#e99a46'],7,5,80),beefStew:potato,trayChicken:pile(['#c48f55','#f4e0a9'],9,4,70)}
 food=group(130,113,grains[kind])+group(222,118,pile(kind==='beefStew'?['#923f20','#b8572e','#ec8439']:['#edb265','#6b9c50','#ffecd2','#cb7232'],17,11,30))
 }else if(['pastaFish','pastaChicken','turkeyPasta','lentilPasta'].includes(kind)){
 const pasta=Array.from({length:30},(_,i)=>`<path transform="translate(${105+i*47%150} ${80+i*31%78}) rotate(${i*73})" d="M-13 0Q0 22 13 0" fill="none" stroke="#ecb755" stroke-width="11" stroke-linecap="round"/>`).join('')
 const sauce={pastaFish:['#509443','#f99064'],pastaChicken:['#da4730','#a4ba56','#cb7934'],lentilPasta:['#c3341e','#e87429','#ffe7a4'],turkeyPasta:['#a34e28','#d89555','#81a750']}
 food=pasta+group(190,117,pile(sauce[kind],11,7,30))
 }else if(['lentils','pilaf','warmSalad'].includes(kind)){
 const colors={lentils:['#bd4821','#ee8225','#df6318'],pilaf:['#ffda88','#ffd664','#e58320','#a75928'],warmSalad:['#e8c794','#689535','#cf4934','#ffefcc']}[kind]
 food=group(180,118,'<g transform="scale(1.7 1.4)">'+pile(colors,kind==='pilaf'?11:8,kind==='pilaf'?4:7,76)+'</g>')
 if(kind==='lentils')food+=oval(209,120,34,25,'white')+oval(209,120,17,14,'#ffc635')
 }else if(soup){
 const bits={lentilSoup:['#ea953f','#ffe2ad','#c54725'],beanSoup:['#fff1c4','#d4d373','#e3954a'],meatballSoup:['#fff5b0','#73a83d','#ae6536'],pickleSoup:['#70853b','#d8cc99','#86512a'],fishSoup:['#fe945b','#fff5ac','#739340'],borsch:['#941838','#f69048','#ffdb95'],peaSoup:['#955024','#ffe888','#bc7136'],shchi:['#d9df84','#fff2c2','#f48437']}[kind]
 food=oval(180,128,110,66,'#b1bdb4')+oval(180,110,116,68,'#fffef9')+oval(180,110,105,58,soup)+
 group(180,110,`<g transform="scale(1.5 1.25)">${pile(bits,10,6)}</g>`)+
 (kind==='meatballSoup'?oval(134,94,17,14,'#b97441')+oval(184,132,19,15,'#bb794d')+oval(218,91,16,13,'#b16b3a'):['peaSoup','lentilSoup'].includes(kind)?'':oval(180,104,27,15,'#fff8e6'))+group(180,104,'<g transform="scale(.42)">'+pile(['#468034'],9,4,12)+'</g>')
 }else if(kind==='greens'||kind==='vinaigrette'){
 food=group(180,119,'<g transform="scale(1.75 1.5)">'+(kind==='greens'?salad:pile(['#922140','#bc304a','#e59433','#719534','#fff3bf']))+'</g>')
 if(kind==='vinaigrette')food+=oval(246,140,31,23,'white')+oval(246,140,16,13,'#ffba30')
 }else if(['salmon','pollock','mackerel'].includes(kind)){
 food=group(124,99,kind==='mackerel'?potato:kind==='pollock'?pile(['#b37941','#daaf7a'],7,5,72):rice)+
 group(232,99,kind==='mackerel'?pile(['#d54429','#ff7948','#5f942e']):pile(['#427937','#82ad40']))+
 group(178,143,fillet(kind))
 }else if(kind==='omelet'){
 food=group(226,95,salad)+'<path d="M72 114Q185 224 279 119Q176 26 72 114" fill="#ffce4d" stroke="#d78a29" stroke-width="5"/>'+group(174,123,pile(['#fff3af','#fff9da','#87a247'],10,5,17))
 }else{
 const main={
 turkey:patty(153,129)+patty(214,149),
 rolls:oval(180,135,106,38,'#b7351c')+patty(128,133)+patty(210,144)+patty(191,115),
 beans:group(222,127,pile(['#922e25','#bf4830','#ed7731'],14,9,47)),
 chicken:group(224,124,pile(['#f3c078','#df8539','#95ad4a'],16,11)),
 goulash:group(216,130,oval(0,1,72,37,'#a84323')+pile(['#904022','#b45832','#da7832'],15,11))
 }
 food=group(133,105,kind==='turkey'?potato:kind==='rolls'?salad:kind==='chicken'?pile(['#ffd462','#f6b942'],8,6,65):rice)+
 (kind==='turkey'?group(229,98,pile(['#8a163b','#bf3150'])):kind==='goulash'?group(228,87,pile(['#fff4c2','#f7db92'],15,4)):'')+main[kind]
 }
 return `<svg class="pie" viewBox="0 0 360 210" aria-hidden="true">${oval(180,132,145,72,'#703e2622')+oval(180,120,146,75,'#bfbaaa')+oval(180,116,146,74,'#fffdf4')+oval(180,116,134,65,'#709589')+oval(180,116,131,62,'#f7f1df')+food}</svg>`
}
