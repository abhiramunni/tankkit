const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/tankkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
const near=(a,b)=>Math.abs(a-b)<0.01;

setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='TankKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok($('.heroImg').getAttribute('src')==='tankkit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='tankkit-flatlay.webp','flatlay image');
  ok($$('.layer').length===6,'6 depth layers');
  ok($$('.sp').length===12,'12 species cards');
  ok($$('#setupList li').length===11,'11 setup items');
  ok($$('#guideList details').length===6,'6 guides');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no emoji/dingbats');
  ok(!!w.TankKit,'API exposed');
  // seed maths hand-checked: 60x30x35=63L gross, 56.7 usable
  ok(near(w.TankKit.litres(),63),'gross 63L');
  ok(near(w.TankKit.usable(),56.7),'usable 56.7L');
  // stock: 6 neon*3 + 3 guppy*5 + 6 shrimp*3*0.3 = 18+15+5.4=38.4 cm; pct=38.4/56.7=67.7%
  const c=w.TankKit.stockCalc();
  ok(c.fish===15,'seed 15 fish');
  ok(near(c.cm,38.4),'seed 38.4cm');
  ok(near(c.pct,67.72),'seed 67.7% stocked');
  ok(txt('#stLitres')==='57','stat litres rounded');
  ok(txt('#stFish')==='15','stat fish');
  // change plan: 67.7% -> 25% of 56.7 = 14.175L, conditioner 1.42ml
  const cp=w.TankKit.changePlan(c);
  ok(cp.pct===25&&near(cp.litres,14.175)&&near(cp.cond,1.4175),'change plan 25%/14.2L/1.4ml');
  ok(w.TankKit.heaterWatts(56.7)===75,'heater 75W');
  ok(w.TankKit.heaterWatts(20)===25,'heater 25W small');
  // warnings: seed temp overlap neon21-27,guppy22-28,shrimp20-28 => 22-27 good, no bad
  const ws=w.TankKit.warnings(c);
  ok(!ws.some(x=>x.k==='bad'),'seed no bad warnings');
  ok(ws.some(x=>/22–27/.test(x.t)),'temp sweet spot 22-27');
  // add a goldfish -> bad warnings (cold, min tank ok 56<75)
  click($('[data-inc="gold"]'));
  const c2=w.TankKit.stockCalc();
  ok(c2.fish===16,'goldfish added');
  ok(w.TankKit.warnings(c2).some(x=>x.k==='bad'&&/Goldfish needs/.test(x.t)),'goldfish min-tank warning');
  ok(w.TankKit.warnings(c2).some(x=>/cold-water/.test(x.t)),'goldfish cold-water warning');
  click($('[data-dec="gold"]'));
  ok(w.TankKit.stockCalc().fish===15,'goldfish removed');
  // two bettas warning
  click($('[data-inc="betta"]'));click($('[data-inc="betta"]'));
  ok(w.TankKit.warnings(w.TankKit.stockCalc()).some(x=>/Two male bettas/.test(x.t)),'two bettas warning');
  click($('[data-dec="betta"]'));click($('[data-dec="betta"]'));
  // schooling warning: reduce neon to 2
  for(let i=0;i<4;i++)click($('[data-dec="neon"]'));
  ok(w.TankKit.warnings(w.TankKit.stockCalc()).some(x=>/schooling fish/.test(x.t)),'schooling warning');
  for(let i=0;i<4;i++)click($('[data-inc="neon"]'));
  // preset Family 90x45x45=182.25 gross, usable 164.025
  click($('[data-preset="2"]'));
  ok(near(w.TankKit.litres(),182.25),'family preset litres');
  click($('[data-preset="1"]'));
  ok(near(w.TankKit.litres(),63),'starter preset back');
  // slider resize
  const inL=$('#inL');inL.value=100;inL.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok(near(w.TankKit.litres(),105),'slider 100cm => 105L');
  inL.value=60;inL.dispatchEvent(new w.Event('input',{bubbles:true}));
  // water test verdicts
  ok(w.TankKit.testReading({ph:7.2,nh3:0,no2:0,no3:15}).k==='good','stable reading');
  ok(w.TankKit.testReading({ph:7.2,nh3:0.5,no2:0,no3:15}).k==='bad','ammonia bad');
  ok(w.TankKit.testReading({ph:7.2,nh3:0,no2:0.25,no3:15}).k==='bad','nitrite bad');
  ok(w.TankKit.testReading({ph:7.2,nh3:0,no2:0,no3:60}).k==='warn','nitrate warn');
  ok(w.TankKit.testReading({ph:8.4,nh3:0,no2:0,no3:10}).k==='warn','ph warn');
  const before=$$('#testRows tr').length;
  $('#tNh3').value='0.5';click($('#addTest'));
  ok($$('#testRows tr').length===before+1,'test added to history');
  ok(/Ammonia present/.test(txt('#testVerdict')),'ammonia verdict shown');
  click($('[data-del-test]'));
  ok($$('#testRows tr').length===before,'test deleted');
  // water change log
  click($('#didChange'));
  ok(txt('#stNext')==='In 7 days','next change in 7 days after logging');
  // budget: total 4500+1800+900+1400+700+350+1600+800+450+600+650=13750; owned tank+filter=6300; left 7450
  ok(/13,750/.test($('#budgetOut').textContent),'budget total 13750');
  ok(/7,450/.test($('#budgetOut').textContent),'budget left 7450');
  const cb=$('[data-own="heater"]');cb.checked=true;cb.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(/6,550/.test($('#budgetOut').textContent),'budget left after heater 6550');
  // feeding
  const fm=$('#feedMeals');fm.value='1';fm.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok(/1× daily/.test($('#feedOut').textContent),'meals updated');
  // persistence
  ok(!!w.localStorage.getItem('tankkit-v1'),'localStorage saved');
  // remove samples
  click($('#samplesBtn'));
  ok(w.TankKit.stockCalc().fish===0,'samples removed');
  ok(/No fish yet/.test($('#warnList').textContent),'empty tank guidance');
  // erase two-tap
  click($('#eraseBtn'));ok(/Tap again/.test(txt('#eraseBtn')),'erase arms first');
  click($('#eraseBtn'));ok(w.TankKit.state().tests.length===0,'erase clears tests');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join('; '));
 }catch(e){fail++;fails.push('exception: '+e.stack)}
 console.log('QA: '+pass+' passed, '+fail+' failed');
 if(fails.length)console.log('FAILURES:\n- '+fails.join('\n- '));
 process.exit(fail?1:0);
},400);
