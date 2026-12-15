const music=(()=>{
 const tracks=["Enchanted Countryside","Dust and Amber","Merchant Fair Bustle","The Forest's Secret Path","Sanctuary of Hidden Order","forge-fire rhythm"]
 const regions=[0,1,2,3,5,1,4,4,5]
 const stages={model:2,catalog:2,docs:2,stock:4,move:4,query:3,limit:5,race:5}
 const players=new Map()
 let selected=0,volume=28,muted=false,started=false,failed=false
 try{
  const prefs=JSON.parse(localStorage.getItem('eydar-audio'))
  if(prefs&&Number.isInteger(prefs.volume)&&prefs.volume>=0&&prefs.volume<=100){
   volume=prefs.volume;muted=!!prefs.muted
  }
 }catch{}
 function status(){
  for(const el of document.querySelectorAll('.music-toggle')){
   el.textContent=failed?'↻ Повторить':muted?'♫ Включить':'♫ Выключить'
   el.title=tracks[selected]
  }
  const label=document.querySelector('#track')
  if(label)label.textContent=(failed?'Не удалось воспроизвести · ':'')+tracks[selected]
 }
 function mix(){
  players.forEach((a,i)=>{
   const target=i===selected&&!muted&&!document.hidden?volume/100:0
   clearInterval(a.fade)
   if(!target&&a.paused)return
   if(target&&a.paused){
    a.play().catch(err=>{
     if(i===selected&&err.name!=='AbortError'){failed=true;status()}
    })
   }
   const from=a.volume,begin=performance.now()
   a.fade=setInterval(()=>{
    const fraction=Math.min(1,(performance.now()-begin)/850)
    a.volume=from+(target-from)*fraction
    if(fraction===1){clearInterval(a.fade);if(!target)a.pause()}
   },30)
  })
 }
 function scene(i){
  if(selected===i&&players.has(i)&&!failed)return
  selected=i;failed=false
  if(started&&!players.has(i)){
   const a=new Audio()
   a.loop=true;a.volume=0;a.preload='none'
   a.src='music/'+tracks[i]+'.mp3'
   players.set(i,a)
  }
  mix();status()
 }
 function update(value){
  if(value===undefined){
   muted=failed?false:!muted
   if(!muted&&!volume)volume=28
  }else{volume=Number(value);muted=!volume}
  const slider=document.querySelector('#volume')
  if(slider){slider.value=volume;document.querySelector('#percent').textContent=volume+'%'}
  try{localStorage.setItem('eydar-audio',JSON.stringify({volume,muted}))}catch{}
  failed=false;mix();status()
 }
 document.addEventListener('click',()=>{started=true;scene(selected)},{once:true,capture:true})
 document.addEventListener('visibilitychange',mix)
 window.addEventListener('pagehide',()=>players.forEach(a=>{clearInterval(a.fade);a.pause()}))
 window.addEventListener('pageshow',mix)
 function button(){return '<button class="music-toggle" onclick="music.update()">♫ '+(muted?'Включить':'Выключить')+'</button>'}
 function panel(){
  return '<h3>Музыка</h3><p id="track">'+tracks[selected]+'</p>'+button()+
   '<label>Громкость <input id="volume" type="range" min="0" max="100" value="'+volume+'" oninput="music.update(this.value)"> <output id="percent">'+volume+'%</output></label>'
 }
 return {scene,update,button,panel,status,regions,stages}
})()
