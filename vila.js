const village=document.querySelector('#village'), bakery=document.querySelector('#bakery')
const shops=['Doce Esteira','Jardim dos Pares','Coreto Musical']
const descriptions=['Monte oito bolos','Encontre os pares','Repita a melodia']
const paint=['#e75c81','#379e91','#8564bf','#eda22c']
let mode=-1,records=[0,0,0],temporary=false
try{records=JSON.parse(localStorage.getItem('vila-glace-v1'))||records}catch{temporary=true}
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
const rank=n=>n>=90?3:n>=65?2:n>0?1:0
function building(i){
 const c=paint[i]
 const flower=many(6,j=>E(Math.cos(j*1.047)*18,Math.sin(j*1.047)*18,14,14,'#ff7196'))+E(0,0,13,13,'#ffdc50')
 const symbol=[G(0,12,cake([0,0,2,0]),.54),flower,T(0,22,'♫',75,c)][i]
 return icon(E(150,240,145,14,'#3c765a66')+
 R(220,32,30,80,5,c,'#693b50',4)+R(214,25,42,14,5,'#fff2d5','#693b50',4)+
 R(25,107,250,132,8,'#ffe4ae','#693b50',5)+R(30,213,240,24,0,c)+
 [44,198].map(x=>R(x,143,58,57,9,'#87ddef','#713e56',4)+R(x+26,145,6,55,1,'#fff')+R(x,168,58,6,0,'#fff')+R(x-4,197,66,10,4,c,'#713e56')).join('')+
 R(116,141,68,99,28,c,'#693b50',4)+R(117,189,66,50,1,c)+E(150,170,19,19,'#fbf6cc')+E(170,209,6,6,'#ffda49')+R(106,234,88,10,4,'#fff4d4','#693b50',3)+
 P('M8 108 L52 45 Q150 10 248 45 L292 108Z','#693b50')+
 P('M15 106 L55 49 Q150 16 245 49 L285 106Z',c)+
 many(9,j=>R(15+j*30,94,30,36,14,j%2?'#fff6de':c,'#693b50',2))+
 E(150,57,53,51,'#673849')+E(150,54,49,48,'#ffcd65')+E(150,54,43,42,'#fff8e0')+G(150,55,symbol)+
 [25,275].map(x=>G(x,223,E(0,0,24,20,'#499653')+E(-5,-10,17,15,'#74c952')+G(2,-5,flower,.36))).join(''),'0 0 300 260')
}
function home(){
 version++;mode=-1;busy=false;syncMusic()
 bakery.hidden=true;village.hidden=false
 document.querySelector('#title').textContent='Vila Glacê'
 how.hidden=restart.hidden=true
 village.innerHTML='<h1>Vila Glacê</h1><div class="ribbon">Onde vamos brincar hoje?</div><div class="shops">'+shops.map((s,i)=>'<button class="shop" onclick="start('+i+')">'+building(i)+'<div><strong>'+s+'</strong><span>'+descriptions[i]+'</span><em>'+stars(rank(records[i]))+' · '+records[i]+'%</em></div></button>').join('')+'</div><div class="summary">★ '+records.reduce((a,b)=>a+rank(b),0)+' / 9 estrelas · '+(temporary?'Sessão atual':'Seus recordes')+'</div>'
}
function start(i){
 version++;mode=i;busy=false;syncMusic()
 how.hidden=restart.hidden=false
 document.querySelector('#title').textContent=shops[i]
 bakery.hidden=i!==0;village.hidden=i===0
 if(!i)resetGame()
 if(i===1){level=1;errors=0;garden()}
 if(i===2){sequence=[];lives=3;replays=2;concert()}
}
function later(fn,ms){
 const stamp=version
 function run(){if(version!==stamp)return;if(popup.open||document.hidden){setTimeout(run,160);return}fn()}
 setTimeout(run,ms)
}
function finish(value,total){
 const percent=Math.round(value*100/total)
 const improved=percent>records[mode]
 records[mode]=Math.max(records[mode],percent)
 try{localStorage.setItem('vila-glace-v1',JSON.stringify(records))}catch{temporary=true}
 beep(784)
 if(popup.open)popup.close()
 show(stars(rank(percent))+' · '+percent+'%',(improved?'Novo recorde! ':'')+['Você fez '+value+' de 800 pontos.','Jardim completo! '+errors+' erros em três canteiros.','Melodias completas · '+value+' de 8.'][mode]+(temporary?' Placar válido nesta sessão.':''),'Voltar à vila',home)
}
function instructions(){
 if(!mode)return help()
 if(mode===2&&busy&&cursor===0)return show("Coreto Musical","Repita as notas na mesma ordem. Ao fechar esta dica, a sequência recomeça.","Ouvir",()=>{version++;listen()})
 show(shops[mode],mode===1?'Vire duas cartas por vez e encontre os pares. São três canteiros de 3, 6 e 8 pares. Cada erro tira dois pontos de um total de 100, até o mínimo de 10.':'Observe as teclas e repita a sequência desde o início. A cada rodada entra uma nota nova. Você tem três vidas e pode rever a sequência duas vezes. Use os botões ou as teclas de 1 a 4.','Entendi')
}
let level,errors,deck,first,matched
function garden(){
 const count=[3,6,8][level-1]
 deck=Array.from('🌻🍄🌷🍀🌵🦋🐝🍓').slice(0,count)
 deck=deck.concat(deck)
 for(let i=deck.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]
 }
 first=-1;matched=0;busy=false
 village.innerHTML='<div class="board"><h2>Jardim dos Pares</h2>Canteiro '+level+' / 3 · <span id="miss">Erros '+errors+'</span><div class="grid" style="grid-template-columns:repeat('+(level===1?3:4)+',1fr);width:min(100%,'+(level===1?46:55)+'dvh)">'+many(deck.length,i=>'<button class="tile" aria-label="Carta '+(i+1)+'" onclick="flip('+i+')">?</button>')+'</div>Encontre todos os pares</div>'
}
function flip(i){
 const tiles=document.querySelectorAll('.tile'),a=tiles[i]
 if(busy||a.disabled)return
 a.disabled=true;a.classList.add('open');a.textContent=deck[i];a.setAttribute('aria-label',deck[i]);beep(455)
 if(first<0){first=i;return}
 const j=first,b=tiles[j];first=-1;busy=true
 const same=deck[i]===deck[j]
 if(!same)miss.textContent='Erros '+(++errors)
 later(()=>{
  busy=false
  if(same){
   beep(820);a.classList.add('done');b.classList.add('done');matched+=2
   if(matched===deck.length){
    busy=true
    later(()=>{if(level===3)finish(Math.max(10,100-errors*2),100);else{level++;garden()}},620)
   }
  }else{
   beep(225)
   for(const k of [i,j]){
    tiles[k].className='tile';tiles[k].disabled=false;tiles[k].textContent='?';tiles[k].setAttribute('aria-label','Carta '+(k+1))
   }
  }
 },same?230:820)
}
let sequence,lives,replays,cursor
function concert(){
 sequence.push(Math.floor(Math.random()*4))
 village.innerHTML='<div class="board"><h2>Coreto Musical</h2>Rodada '+sequence.length+' / 8 · <span id="hearts"></span><h3 aria-live="polite" id="cue"></h3><div class="grid" style="grid-template-columns:1fr 1fr">'+many(4,i=>'<button class="pad" style="--paint:'+paint[i]+'88" onclick="playKey('+i+')">'+icon(E(0,0,38,34,paint[i])+E(-13,-6,5,7,'#44243a')+E(13,-6,5,7,'#44243a')+P('M-10 6 Q0 25 10 6','#44243a'),'-50 -40 100 80')+(i+1)+' · '+['Dó','Mi','Sol','Si'][i]+'</button>')+'</div><button class="action" id="again" onclick="if(!busy&&replays){replays--;listen()}"></button></div>'
 listen()
}
function pulse(i){
 const el=document.querySelectorAll('.pad')[i]
 el.classList.add('lit');beep([523,659,784,988][i])
 later(()=>el.classList.remove('lit'),310)
}
function listen(){
 busy=true;cursor=0
 hearts.textContent='♥'.repeat(lives);cue.textContent='Observe e escute…'
 again.disabled=true;again.textContent='Repetir ('+replays+')'
 const step=760-sequence.length*30
 sequence.forEach((k,i)=>later(()=>pulse(k),550+i*step))
 later(()=>{busy=false;cue.textContent='Sua vez!';again.disabled=!replays},550+sequence.length*step)
}
function playKey(i){
 if(busy||mode!==2||popup.open)return
 pulse(i)
 if(sequence[cursor++]!==i){
  busy=true;hearts.textContent='♥'.repeat(--lives);cue.textContent='Ops!';later(()=>lives?listen():finish(sequence.length-1,8),780)
 }else if(cursor===sequence.length){
  busy=true;cue.textContent='Muito bem!';later(()=>sequence.length===8?finish(8,8):concert(),720)
 }else cue.textContent=cursor+' de '+sequence.length+' notas'
}
document.addEventListener('keydown',e=>{if(!e.repeat&&/^[1-4]$/.test(e.key))playKey(+e.key-1)})
home()
