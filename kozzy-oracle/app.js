import {draw, sources, titles} from './oracle.js';
import {playRitual, setRitualSound} from './ritual-audio.js';

const byId = id => document.getElementById(id);
const form = byId('form');
const result = byId('result');
const cards = byId('cards');
const status = byId('result-status');
const storageKey = 'kozzy:oracle:v1';
let active = null;
let previousInput = null;
let previousPalm = null;
let visible = 0;
let palm = null;
let palmPending = false;
let photoVersion = 0;
let photoUrl = '';
let sound = false;

const element = (tag, value, className) => {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
};
const focusSection = target => {
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
};

const today = new Date();
byId('birth').max = [today.getFullYear(), today.getMonth()+1, today.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const supported = Intl.supportedValuesOf?.('timeZone') ?? ['Asia/Tokyo','Asia/Seoul','Asia/Shanghai','Asia/Hong_Kong','Asia/Singapore','America/Los_Angeles','America/New_York','Europe/London','Europe/Paris','Australia/Sydney'];
const zones = ['Asia/Tokyo', ...supported.filter(zone=>zone!=='Asia/Tokyo')];
for (const zone of zones) {
  byId('zone').add(new Option(zone==='Asia/Tokyo' ? '日本（Asia/Tokyo）' : zone.replaceAll('_',' '),zone));
}
for (const [label,url] of sources) {
  const li = element('li');
  const link = element('a',label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  li.append(link);
  byId('sources').append(li);
}

function chime(cue) {
  if (!sound) return;
  playRitual(cue).catch(()=>{
    sound = false;
    updateSound();
  });
}
function updateSound() {
  setRitualSound(sound);
  byId('sound').setAttribute('aria-pressed',String(sound));
  byId('sound').querySelector('b').textContent = sound ? 'ON' : 'OFF';
}
byId('sound').addEventListener('click',()=>{
  sound = !sound;
  updateSound();
  chime('arrival');
});

function clearPhoto() {
  photoVersion += 1;
  palmPending = false;
  palm = null;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = '';
  byId('palm-preview').removeAttribute('src');
  byId('palm-preview').hidden = true;
  byId('palm-guide').hidden = false;
  byId('remove-palm').hidden = true;
  byId('palm-status').textContent = '';
}

function samplePalm(image) {
  const canvas = document.createElement('canvas');
  const size = 128;
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d',{willReadFrequently:true});
  if (!context) return null;
  const crop = Math.min(image.naturalWidth,image.naturalHeight)*.54;
  if (crop<64) return null;
  context.drawImage(image,(image.naturalWidth-crop)/2,(image.naturalHeight-crop)/2,crop,crop,0,0,size,size);
  const {data} = context.getImageData(0,0,size,size);
  const luminance = new Float32Array(size*size);
  let light=0, warm=0, highlights=0;
  for(let pixel=0;pixel<luminance.length;pixel++){
    const index = pixel*4;
    const [r,g,b] = [data[index],data[index+1],data[index+2]];
    luminance[pixel]=r*.2126+g*.7152+b*.0722;
    light+=luminance[pixel];
    if(r>g+4 && r>b+9 && luminance[pixel]>40) warm++;
    if(luminance[pixel]>245) highlights++;
  }
  const count = luminance.length;
  if(light/count<48 || highlights/count>.68 || warm/count<.20) return null;
  let ridges=0;
  for(let row=4;row<size-4;row++){
    for(let col=4;col<size-4;col++){
      const p = row*size+col;
      const y = (luminance[p-3*size]+luminance[p+3*size])/2-luminance[p];
      const x = (luminance[p-3]+luminance[p+3])/2-luminance[p];
      if(Math.max(x,y)>10) ridges++;
    }
  }
  return ridges/count>.08 ? {label:'はっきりした線の影',tag:'bold'} : {label:'うっすらした線の影',tag:'soft'};
}

byId('palm').addEventListener('change',async event=>{
  clearPhoto();
  const file = event.target.files[0];
  if (!file) return;
  const version = photoVersion;
  byId('remove-palm').hidden = false;
  if (file.size>20*1024*1024) {
    byId('palm-status').textContent='20MB以下の写真を選ぶか、このまま写真なしで進めます。';
    return;
  }
  palmPending=true;
  byId('palm-status').textContent='手のひらの写真を確認しています。';
  photoUrl=URL.createObjectURL(file);
  const image=new Image();
  image.src=photoUrl;
  try {
    await image.decode();
    if (version!==photoVersion) return;
    palm=samplePalm(image);
    byId('palm-preview').src=photoUrl;
    byId('palm-preview').hidden=false;
    byId('palm-guide').hidden=true;
    byId('palm-status').textContent=palm ? `${palm.label}をお告げに使います。` : '線の見え方を読み取れませんでした。撮り直すか、このまま写真なしで進めます。';
  } catch {
    if (version===photoVersion) byId('palm-status').textContent='写真を開けませんでした。JPEGやPNGで選び直すか、写真なしで進めます。';
  } finally {
    if (version===photoVersion) palmPending=false;
  }
});
byId('remove-palm').addEventListener('click',()=>{
  clearPhoto();
  byId('palm').value='';
  byId('palm').focus();
});

function loadSaved() {
  try {
    const value=JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(value?.lines) && value.lines.length===titles.length &&
        value.lines.every(line=>typeof line==='string') && typeof value.prompt==='string' &&
        Array.isArray(value.readings) && value.readings.every(item=>typeof item==='string')) return value;
  } catch {}
  return null;
}
byId('restore').hidden=!loadSaved();

function begin(oracle, input=null, palmReading=null, replay=false) {
  active=oracle;
  previousInput=input;
  previousPalm=palmReading;
  visible=0;
  cards.replaceChildren();
  status.textContent='';
  byId('address').textContent=input ? `${input.family} ${input.given} 殿、神さまKOZZYの御前である。天命を申し渡す。` : 'この端末に保存した、神さまKOZZYの御前である。天命を申し渡す。';
  byId('readings').replaceChildren(...active.readings.map(label=>element('li',label)));
  result.hidden=false;
  result.classList.remove('flash');
  requestAnimationFrame(()=>result.classList.add('flash'));
  chime('arrival');
  reveal(replay ? titles.length : 1);
  focusSection(byId('result-title'));
}

function cardFor(index) {
  const card=element('li','',index===5?'card sealed':'card');
  const title=element('h3');
  title.tabIndex=-1;
  title.append(element('span',String(index+1).padStart(2,'0')),document.createTextNode(titles[index]));
  card.append(title);
  if (index===5) {
    const details=element('details');
    details.append(element('summary','封印を解く'),element('p',active.lines[index]));
    details.addEventListener('toggle',()=>{ if(details.open) chime('seal'); });
    card.append(details);
  } else {
    card.append(element('p',active.lines[index]));
  }
  if (index===7) {
    const details=element('details');
    const copy=element('button','AIプロンプトをコピー','button outline');
    const prompt=active.prompt;
    copy.type='button';
    const copyStatus=element('p','','micro');
    copyStatus.setAttribute('role','status');
    copy.addEventListener('click',async()=>{
      try {
        await navigator.clipboard.writeText(prompt);
        copyStatus.textContent='AIプロンプトをコピーしました。';
      } catch {
        const selection=window.getSelection();
        const range=document.createRange();
        range.selectNodeContents(details.querySelector('pre'));
        selection?.removeAllRanges();
        selection?.addRange(range);
        copyStatus.textContent='プロンプトを選択しました。端末のコピー操作を使えます。';
      }
    });
    details.append(element('summary','画像生成用AIプロンプト'),element('pre',prompt),copy,copyStatus);
    card.append(details);
  }
  return card;
}

function reveal(amount, moveFocus=false) {
  for(const previous=visible;visible<Math.min(previous+amount,titles.length);visible++) cards.append(cardFor(visible));
  byId('count').textContent=`お告げ ${visible} / ${titles.length}`;
  const complete=visible===titles.length;
  byId('all').hidden=complete;
  byId('next').hidden=complete;
  byId('reroll').hidden=!complete || !previousInput;
  byId('share').disabled=!complete;
  byId('save').disabled=!complete;
  if(moveFocus) focusSection(cards.lastElementChild.querySelector('h3'));
}

form.addEventListener('submit',event=>{
  event.preventDefault();
  const input=Object.fromEntries(new FormData(form));
  input.family=input.family.trim();
  input.given=input.given.trim();
  byId('form-status').textContent='';
  if(!input.family || !input.given){
    byId('form-status').textContent='姓と名を入力してください。仮名でも参拝できます。';
    form.elements[input.family?'given':'family'].focus();
    return;
  }
  if(palmPending){
    byId('form-status').textContent='写真を確認中です。結果が出るまでお待ちください。';
    return;
  }
  begin(draw(input,palm),input,palm);
});

byId('restore').addEventListener('click',()=>{
  if(!form.elements.adult.reportValidity()) return;
  const saved=loadSaved();
  if(saved) begin(saved,null,null,true);
});
byId('next').addEventListener('click',()=>{
  reveal(1,true);
  chime(visible===titles.length ? 'closing' : 'reveal');
});
byId('all').addEventListener('click',()=>{
  const next=visible;
  reveal(titles.length);
  chime('closing');
  focusSection(cards.children[next].querySelector('h3'));
});
byId('reroll').addEventListener('click',()=>{
  if(previousInput) begin(draw(previousInput,previousPalm,active),previousInput,previousPalm);
});
byId('edit').addEventListener('click',()=>focusSection(byId('prayer-title')));
byId('save').addEventListener('click',()=>{
  try {
    localStorage.setItem(storageKey,JSON.stringify(active));
    byId('restore').hidden=false;
    status.textContent='この端末に天命を保存しました。';
  } catch {
    status.textContent='端末に保存できませんでした。共有画像は引き続き作れます。';
  }
});

function wrap(context,value,width) {
  const lines=[];
  let line='';
  for(const character of value){
    if(line && context.measureText(line+character).width>width){
      lines.push(line);
      line=character;
    } else line+=character;
  }
  if(line) lines.push(line);
  return lines;
}

byId('share').addEventListener('click',()=>{
  const lines=active.lines.map((line,index)=>{
    if(index===5) return '封印中';
    if(index===6) return line.split('。 ').at(0)+'。';
    return line;
  });
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('2d');
  if(!context){
    status.textContent='この端末では共有画像を作れませんでした。';
    return;
  }
  canvas.width=1080;
  context.font='30px sans-serif';
  const wrapped=lines.map(line=>wrap(context,line,894));
  canvas.height=239+wrapped.reduce((height,group)=>height+112+group.length*46,0);
  const bg=context.createLinearGradient(0,0,canvas.width,canvas.height);
  bg.addColorStop(0,'#351713');
  bg.addColorStop(1,'#130f0b');
  context.fillStyle=bg;
  context.fillRect(0,0,canvas.width,canvas.height);
  context.strokeStyle='#b98046';
  context.lineWidth=2;
  context.strokeRect(24,24,1032,canvas.height-48);
  context.textAlign='center';
  context.fillStyle='#f2c77c';
  context.font='bold 45px serif';
  context.fillText('✦  神さま KOZZY の天命  ✦',540,113);
  context.font='30px serif';
  context.fillText('とりあえず占ってしんぜよう',540,163);
  context.textAlign='left';
  let y=237;
  for(const [index,group] of wrapped.entries()){
    context.fillStyle='#f2c77c';
    context.font='bold 29px sans-serif';
    context.fillText(`${String(index+1).padStart(2,'0')}   ${titles[index]}`,92,y);
    y+=47;
    context.fillStyle='#ffeed7';
    context.font='30px sans-serif';
    for(const line of group){
      context.fillText(line,92,y);
      y+=46;
    }
    y+=65;
  }
  canvas.toBlob(blob=>{
    if(!blob){
      status.textContent='共有画像を作れませんでした。';
      return;
    }
    const url=URL.createObjectURL(blob);
    const link=element('a');
    link.href=url;
    link.download='kozzy-tenmei.png';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),15000);
    status.textContent='共有画像を作りました。';
  },'image/png');
});

byId('submit-oracle').disabled=false;
