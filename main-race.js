'use strict';
(() => {
 const one=s=>document.querySelector(s);
 const video=one('#simulation video');
 const play=one('.mc-play');
 const jp=n=>n.toLocaleString('ja-JP');
 const fixed=(x,p=2)=>(Math.sign(x)*Math.round(Math.abs(x)*10**p+1e-8)/10**p).toFixed(p);
 const kick=()=>{const p=video.play();if(p)p.catch(()=>{play.hidden=true;video.controls=true})};
 const updatePlay=()=>{play.hidden=!(video.paused&&(video.currentTime===0||video.ended)&&!video.error)};
 play.hidden=false;
 play.addEventListener('click',kick);
 for(const ev of ['playing','pause','play','ended','seeked','error'])video.addEventListener(ev,updatePlay);
 let want=null;
 function seek(){
  if(want===null)return;
  video.currentTime=want;
  want=null;
 }
 video.addEventListener('loadedmetadata',seek);
 one('.mc-jumps').hidden=false;
 document.querySelectorAll('button[data-at]').forEach(el=>el.addEventListener('click',()=>{
  want=Number(el.dataset.at);
  if(video.readyState>0)seek();
  else if(video.networkState===video.NETWORK_EMPTY)video.load();
  kick();
 }));
 const cases=JSON.parse(one('#mc-values').textContent);
 const group=one('#mc-rows'),list=Array.from(group.children).sort((a,b)=>a.dataset.i-b.dataset.i);
 const options=one('#mc-case'),sort=one('#mc-sort');
 one('.mc-toolbar').hidden=false;
 function paint(){
  const sel=Number(options.value);
  const c=cases[sel],arr=c.rows;
  const field=sort.value;
  const by=c.order.slice();
  if(field==='n')by.sort((a,b)=>a-b);
  else if(field!=='order')by.sort((a,b)=>arr[b][field]-arr[a][field]);
  const peak=arr[c.order[0]].win;
  for(const i of by){
   const tr=list[i],r=arr[i];
   for(const e of tr.querySelectorAll('[data-r]')){
    const k=e.dataset.r;
    const v=r[k];
    if(k==='order')e.textContent=c.order.indexOf(i)+1;
    else if(k==='per')e.textContent=jp(c.n/16);
    else if(k==='gateDiff'||k==='startDiff'){
     const s=Math.abs(v)<.005?0:Math.sign(v);
     e.classList.toggle('plus',s>0);
     e.classList.toggle('minus',s<0);
     e.textContent=(s===0?'':s===1?'+':'−')+fixed(Math.abs(v));
    }else if(k==='wins')e.textContent=jp(v)+'回';
    else if(k==='rank')e.textContent=fixed(v)+'着';
    else if(k.endsWith('SE'))e.textContent=fixed(v);
    else e.textContent=fixed(v)+'%';
   }
   tr.querySelector('.mc-win u').style.setProperty('--w',fixed(r.win/peak*100)+'%');
   const maximum=Math.max(...r.matrix);
   tr.querySelectorAll('.mc-slot').forEach((el,j)=>{
    el.querySelector('u').style.setProperty('--w',fixed(maximum?r.matrix[j]/maximum*100:0)+'%');
    el.querySelector('b').textContent=fixed(r.matrix[j])+'%';
   });
   group.append(tr);
  }
  one('#mc-active').textContent=c.title+'　'+jp(c.n)+'回';
  const rerun=one('#mc-rerun');
  rerun.href=c.link;
  rerun.firstChild.nodeValue=(sel?c.title+'を':'動画と同じ試行を')+'3Dで見る ';
 }
 const reveal=()=>{
  if(location.hash==='#previous'||location.hash==='#share-image'){
   document.getElementById(location.hash.slice(1)).open=true;
   return;
  }
  if(!/^#mc(?:[1-9]|1[0-6])$/.test(location.hash))return;
  const row=document.getElementById(location.hash.slice(1));
  if(row)row.open=true;
 };
 options.addEventListener('change',paint);
 sort.addEventListener('change',paint);
 document.querySelectorAll('.mc-pick,.rc-pick').forEach(a=>a.addEventListener('click',()=>{
  if(options.value!=='0'||sort.value!=='order'){options.value='0';sort.value='order';paint()}
  document.getElementById(a.hash.slice(1)).open=true;
 }));
 one('#mc-rows').addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#h"]');
   if(a)document.getElementById(a.hash.slice(1)).open=true;
 });
 window.addEventListener('hashchange',reveal);
 if(options.value!=='0'||sort.value!=='order')paint();
 reveal();
 // Optional local narration follows the rendered example, including after seeking.
 const voices=window.speechSynthesis;
 if(voices&&typeof window.SpeechSynthesisUtterance==='function'){
  const panel=one('.mc-voice'),enable=one('#mc-voice');
  const lines=video.getAttribute('src').includes('december')?[
   [0,'中山、ディセンバーステークス。'],
   [3.6,'16頭、スタートしました。'],
   [7.5,'6番アマイ、7番ラーンザロープスが前へ。'],
   [14.9,'1コーナー、7番が先頭です。'],
   [22.1,'4番、テリオスララが内から2番手。'],
   [29.2,'3番手には6番のアマイ。'],
   [38.5,'2コーナーを回ります。'],
   [44,'向こう正面、10番ミラビリスマジックは4番手。'],
   [52,'先頭は引き続き、7番ラーンザロープス。'],
   [62.4,'1000メートル通過、60秒4。'],
   [69.1,'3コーナーを回って、ここからペースが上がります。'],
   [74.4,'残り600メートル。7番が先頭。'],
   [80.3,'6番アマイが2番手に上がりました。'],
   [86.5,'4コーナー、1番シンハナーダが追い上げます。'],
   [92,'最後の直線。内の7番に、1番が迫ります。'],
   [97.9,'残り200、1番シンハナーダが先頭！'],
   [104.4,'外から15番、キャントウェイト。'],
   [110,'このシミュレーションでは、1番シンハナーダが1着です。'],
   [116.2,'発馬をスローで見てみましょう。'],
   [120.1,'9番が少し遅れています。']
  ]:[
   [0,'中京、コールドムーンステークス。'],
   [3.6,'芝の上からスタートしました。'],
   [7.6,'7番マジッククッキー、前に出ます。'],
   [14.2,'ダートに入って、8番スマートジュリアスが先頭。'],
   [20.7,'その外、14番ルクスデイジー。'],
   [26.8,'続いて5番、ピエマンソン。'],
   [32.5,'前の2頭が並んで3コーナーへ。'],
   [37.1,'前半600メートルは34秒1。'],
   [42.8,'内、8番スマートジュリアスがリード。'],
   [48,'残り600メートル。14番が続きます。'],
   [54.3,'4コーナー、外から14番ルクスデイジー。'],
   [60.1,'最後の直線、14番が先頭。ここから上り坂です。'],
   [66,'外から5番、ピエマンソンが迫る。'],
   [72.6,'残り200メートル。5番、先頭に立ちました！'],
   [79,'15番ヨリノレジェンドが2番手へ。'],
   [85.2,'このシミュレーションでは、5番ピエマンソンが1着です。'],
   [92.1,'スタートを上から見てみましょう。'],
   [95.8,'9番と13番が少し遅れています。']
  ];
  let voice=null,latest=null,active=null;
  const findVoice=()=>{
   voice=voices.getVoices().find(v=>v.localService&&/^ja([-_]|$)/i.test(v.lang));
   panel.hidden=!voice;
  };
  const hush=()=>{if(active){active=null;voices.cancel()}};
  const narrate=()=>{
   if(!voice||!enable.checked||video.paused||video.muted||video.volume===0||video.seeking||video.playbackRate>1.5)return;
   const now=video.currentTime;
   let line=lines[0];for(const l of lines){if(l[0]>now)break;line=l}
   if(line===latest||now-line[0]>1.3)return;
   hush();latest=line;
   const phrase=new SpeechSynthesisUtterance(line[1]);active=phrase;
   phrase.voice=voice;phrase.lang='ja-JP';phrase.rate=Math.min(1.7,Math.max(.87,1.11*video.playbackRate));phrase.volume=video.volume;
   phrase.onend=phrase.onerror=()=>{if(active===phrase)active=null};
   voices.speak(phrase);
  };
  enable.addEventListener('change',()=>{latest=null;if(enable.checked)narrate();else hush()});
  for(const event of ['pause','ended','seeking','ratechange','volumechange','waiting'])video.addEventListener(event,()=>{hush();if(event==='seeking'||event==='ended')latest=null});
  for(const event of ['playing','timeupdate','seeked'])video.addEventListener(event,narrate);
  window.addEventListener('pagehide',hush);
  if(voices.addEventListener)voices.addEventListener('voiceschanged',findVoice);
  findVoice();
 }
})();
