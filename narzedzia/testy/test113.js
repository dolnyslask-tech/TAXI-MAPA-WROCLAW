/* Testy 1.13.0: moja lokalizacja, znajomi z lokalizacją, plemiona, czat (symulowana przeglądarka i Firebase w pamięci, wspólna baza dla dwóch telefonów).
   Uruchomienie: npm i jsdom@24, potem node narzedzia/testy/test113.js. Zasad Firestore ten test nie sprawdza (to robi konsola Firebase). */
const src=require('fs').readFileSync(require('path').join(__dirname,'test112.js'),'utf8');
eval(src.slice(0,src.indexOf('/* prosty Firebase')).replace(/\b(const|let) /g,'var ')); // makeEnv, ok, sleep z testów 1.12.0
const dump=(E,name)=>{ if(!process.env.DUMP) return; const d=E.d.cloneNode(true); d.querySelectorAll('script').forEach(x=>x.remove());
  require('fs').writeFileSync(require('path').join(process.env.DUMP,name+'.html'),'<!DOCTYPE html>'+d.documentElement.outerHTML); };

/* Firestore w pamięci z nasłuchiwaniem (onSnapshot), wspólny dla kilku telefonów */
function makeCloud(){ const db={}, subs=new Set(); let seq=0; const users={}; return {db,subs,users,next:()=>++seq}; }
function makeFb(cloud){
  const st={user:null,cbs:[]}, db=cloud.db;
  const mkUser=(uid,email)=>({uid,email,emailVerified:true,providerData:[{providerId:'password'}]});
  const fire=()=>st.cbs.forEach(f=>f(st.user));
  const parts=p=>p.split('/');
  const ref=p=>{ const a=parts(p); return {path:p,id:a[a.length-1],parent:{parent:{id:a[a.length-3]}}}; };
  const get=(o,f)=>f.split('.').reduce((x,k)=>x==null?x:x[k],o);
  const match=(q,k)=>{ const a=parts(k);
    if(q.group) return a.length>=2&&a[a.length-2]===q.group;
    return k.startsWith(q.path+'/')&&a.length===parts(q.path).length+1; };
  const run=q=>{ let out=Object.keys(db).filter(k=>match(q,k)).map(k=>({k,v:db[k]}));
    (q.conds||[]).forEach(c=>{ if(c.where) out=out.filter(({v})=>{ const x=get(v,c.f); return c.op==='=='?x===c.v:c.op==='<'?x<c.v:c.op==='>'?x>c.v:c.op==='array-contains'?Array.isArray(x)&&x.includes(c.v):true; });
      if(c.orderBy) out.sort((a,b)=>(get(a.v,c.orderBy)-get(b.v,c.orderBy))*(c.dir==='desc'?-1:1)); if(c.limit) out=out.slice(0,c.limit); });
    return out.map(({k,v})=>({id:parts(k).pop(),ref:ref(k),data:()=>JSON.parse(JSON.stringify(v)),_k:k,_v:JSON.stringify(v)})); };
  const snap=(docs,changes)=>({forEach:f=>docs.forEach(f),size:docs.length,docs,docChanges:()=>changes});
  const notify=()=>cloud.subs.forEach(s=>s.tick());
  const set=(k,v)=>{ db[k]=JSON.parse(JSON.stringify(v)); };
  const P={initializeApp:c=>({c})};
  const A={getAuth:()=>({}),onAuthStateChanged:(a,f)=>{ st.cbs.push(f); setTimeout(()=>f(st.user),0); },getRedirectResult:async()=>null,
    GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>{},signInWithRedirect:async()=>{},
    signInWithEmailAndPassword:async(a,e,p)=>{ const u=cloud.users[e]; if(!u||u.p!==p){ throw Object.assign(new Error('x'),{code:'auth/invalid-credential'}); } st.user=mkUser(u.uid,e); fire(); },
    createUserWithEmailAndPassword:async()=>{ throw new Error('nie w tym teście'); },sendEmailVerification:async()=>{},sendPasswordResetEmail:async()=>{},
    signOut:async()=>{ st.user=null; fire(); }};
  const F={getFirestore:()=>({}),serverTimestamp:()=>'TS',
    doc:(a,...p)=>{ if(a&&a.coll&&!p.length) return ref(a.path+'/auto'+cloud.next()); if(a&&a.coll) return ref(a.path+'/'+p.join('/')); return ref(p.join('/')); },
    collection:(a,...p)=>({path:p.join('/'),coll:true}),collectionGroup:(a,name)=>({group:name}),
    query:(c,...conds)=>({...c,conds}),where:(f,op,v)=>({where:1,f,op,v}),orderBy:(f,dir)=>({orderBy:f,dir}),limit:n=>({limit:n}),
    getDoc:async r=>{ const v=db[r.path]; return {exists:()=>!!v,data:()=>v&&JSON.parse(JSON.stringify(v))}; },
    getDocs:async q=>{ const d=run(q); return snap(d,d.map(x=>({type:'added',doc:x}))); },
    setDoc:async(r,v)=>{ set(r.path,v); notify(); },
    updateDoc:async(r,v)=>{ const cur=db[r.path]; if(!cur) throw Object.assign(new Error('nf'),{code:'not-found'});
      Object.entries(JSON.parse(JSON.stringify(v))).forEach(([k,x])=>{ const ks=k.split('.'); let o=cur; ks.slice(0,-1).forEach(z=>{ o[z]=o[z]||{}; o=o[z]; }); o[ks[ks.length-1]]=x; }); notify(); },
    deleteDoc:async r=>{ delete db[r.path]; notify(); },
    onSnapshot:(q,cb,err)=>{ let prev=new Map(), live=true;
      const s={tick(){ if(!live) return; const d=run(q), now=new Map(d.map(x=>[x._k,x._v])), ch=[];
        d.forEach(x=>{ if(!prev.has(x._k)) ch.push({type:'added',doc:x}); else if(prev.get(x._k)!==x._v) ch.push({type:'modified',doc:x}); });
        prev.forEach((v,k)=>{ if(!now.has(k)) ch.push({type:'removed',doc:{id:parts(k).pop(),data:()=>JSON.parse(v)}}); });
        const first=!s.started; s.started=true; prev=now; if(first||ch.length) setTimeout(()=>live&&cb(snap(d,ch)),0); }};
      cloud.subs.add(s); s.tick(); st.subs=(st.subs||0)+1;
      return ()=>{ live=false; cloud.subs.delete(s); st.subs--; }; }};
  return {mock:{P,A,F},st};
}
const CFG={apiKey:'AIzaFB',projectId:'roza-konta',appId:'1:2:web:3'};
async function phone(cloud,email,pw){
  const FB=makeFb(cloud), E=makeEnv({ls:{key:'AIzaOWN1',keyFrom:'own'},fbMock:FB.mock,fbConfigFile:CFG});
  let T=Date.parse('2026-12-02T10:00:00Z'); E.setT=t=>{ T=t; }; E.T=()=>T; E.w.Date.now=()=>T;
  E.gps=[]; E.w.navigator.geolocation.watchPosition=(ok,er)=>{ E.gps.push(ok); return E.gps.length; }; E.w.navigator.geolocation.clearWatch=()=>{ E.gpsCleared=(E.gpsCleared||0)+1; };
  E.move=(lat,lng)=>E.gps.forEach(f=>f({coords:{latitude:lat,longitude:lng,accuracy:8}}));
  E.FB=FB; await sleep(300);
  E.d.getElementById('acctBtn').click(); await sleep(20); E.d.getElementById('acEmail').value=email; E.d.getElementById('acPass').value=pw; E.d.getElementById('acIn').click(); await sleep(700);
  E.d.getElementById('acctClose').click(); return E;
}
const $=(E,id)=>E.d.getElementById(id);
const click=async(el,ms=250)=>{ el.click(); await sleep(ms); };
(async()=>{
  const C=makeCloud();
  C.users['ania@example.com']={uid:'aa1',p:'haslo123'}; C.users['bartek@example.com']={uid:'bb2',p:'haslo123'}; C.users['szef@example.com']={uid:'zz9',p:'admin123'};
  C.db['users/aa1']={email:'ania@example.com',role:'user',tester:true}; C.db['users/bb2']={email:'bartek@example.com',role:'user'}; C.db['users/zz9']={email:'szef@example.com',role:'admin'};

  // 1. Konto bez testera: panel ukryty, kropka lokalizacji działa (N1)
  let B=await phone(C,'bartek@example.com','haslo123');
  ok($(B,'ver').textContent==='Taxi Radar · wersja 1.13.5','stopka: wersja 1.13.5');
  ok(!$(B,'socPane').hidden&&/jest w testach/.test($(B,'socMain').textContent)&&$(B,'socRecheck')&&$(B,'lyrFriendsWrap').hidden,'bez flagi tester: panel „Ekipa” z wyjaśnieniem i „Sprawdź ponownie”, warstwa znajomych ukryta');
  ok(B.gps.length===1&&$(B,'lyrMe').checked,'N1: warstwa „Moja lokalizacja” domyślnie włączona, GPS nasłuchuje po zalogowaniu');
  await click($(B,'toMe'),20); ok(/Szukam|Mapa pojawi/.test($(B,'msg').textContent),'„Do mnie” bez pozycji: komunikat: '+$(B,'msg').textContent);
  B.move(51.1000,17.0300); await sleep(20);
  await click($(B,'toMe'),20); ok(/Mapa pojawi się po pierwszym pomiarze/.test($(B,'msg').textContent),'„Do mnie” bez mapy: komunikat');
  $(B,'go').click(); await sleep(3500);
  const box=B.w.eval('meLayer&&meLayer.box'); ok(box&&box.querySelector('.medot'),'N1: niebieska kropka na mapie po pomiarze');
  ok(B.calls.routes.length===8,'pomiar bez dodatkowych zapytań (8 tras)');
  B.w.eval('gmap.panTo=p=>{ window.__pan=p; }; gmap.setZoom=()=>{};'); await click($(B,'toMe'),20);
  ok(B.w.__pan&&Math.abs(B.w.__pan.lat-51.1)<1e-9,'„Do mnie” przesuwa mapę do kropki');
  ok(!Object.keys(C.db).some(k=>k.startsWith('locs/')),'N1: pozycja nie trafia do bazy');
  ok($(B,'shareBar').hidden,'pasek udostępniania ukryty, gdy nic nie udostępniasz');
  ok([...B.d.querySelectorAll('#layers .lgrp')].map(x=>x.textContent).join('|')==='Ty i ekipa|Trasy i ruch|Kolej|Popyt|Wygląd mapy','warstwy w grupach');
  ok($(B,'lyrRail').checked&&B.w.localStorage.getItem('lyrTrain')==='1'&&!B.d.querySelector('label input#lyrTrain'),'„Tory i rogatki”: jeden przełącznik, domyślnie włączony');
  $(B,'lyrRail').checked=false; $(B,'lyrRail').dispatchEvent(new B.w.Event('change')); await sleep(20);
  ok(B.w.localStorage.getItem('lyrRail')==='0'&&B.w.localStorage.getItem('lyrTrain')==='0','wyłączenie „Tory i rogatki” wyłącza tory i rogatki');
  $(B,'lyrRail').checked=true; $(B,'lyrRail').dispatchEvent(new B.w.Event('change')); await sleep(20);
  B.w.eval('openDetail(1)'); await sleep(50);
  const fb=$(B,'dFan'); ok(fb&&fb.classList.contains('btn-go')&&fb.classList.contains('sbtn'),'„Szczegółowe trasy”: zielony, mniejszy przycisk');
  const jb=$(B,'jamBtn'); ok(jb&&jb.classList.contains('btn-go')&&/^Sprawdź korki/.test(jb.textContent)&&/zużyto 0 · zostało 150 z 150/.test(jb.querySelector('small').textContent),'„Sprawdź korki”: zielony, małe liczby z osobistego limitu konta: '+(jb&&jb.textContent));
  B.w.eval('acct.sum={other:{r:100,re:5,g:0,map:0,pl:0}}; closeDetail(); openDetail(1); updateGo();'); await sleep(30);
  ok(/zużyto 5 · zostało 145 z 150/.test($(B,'jamBtn').textContent)&&new RegExp('zostało '+(2000-100-B.w.eval('usageState().mon.r'))+' z 2000 tras Twojego limitu').test($(B,'go').textContent),'liczniki na przyciskach z tego samego źródła: konto (wszystkie urządzenia) i limit osoby: '+$(B,'go').textContent);
  B.w.eval('acct.sum=null; updateGo();');
  dump(B,'detal'); B.w.eval('closeDetail()');
  // 1.13.5: czekanie na rogatkach doliczane do czasu trasy
  const RD=B.w.eval(`(()=>{ const x=CROSSINGS[0], now=Date.now(); const o=train.on, a=train.at, w=train.wins[x.id], sx=train.showX;
    train.on=true; train.at=now; train.showX=true;
    const v={t:600,free:600,km:5,path:[{lat:x.pos[0]-0.01,lng:x.pos[1]},{lat:x.pos[0],lng:x.pos[1]},{lat:x.pos[0]+0.01,lng:x.pos[1]}]};
    train.wins[x.id]=[{a:now,b:now+12*60000,trains:[]}]; const d1=routeDelay(v).xMin;
    train.wins[x.id]=[{a:now+6*60000,b:now+9*60000,trains:[]}]; const d2=routeDelay(v).xMin;
    train.wins[x.id]=[{a:now+9*60000,b:now+11*60000,trains:[]}]; const d3=routeDelay(v).xMin;
    train.wins[x.id]=[]; reports.list=[{type:"rail",xid:x.id,pos:x.pos,at:now,exp:now+15*60000}]; const d4=routeDelay(v).xMin; reports.list=[];
    v.xMin=d1; const tile=Math.round(tTot(v)/60);
    train.on=o; train.at=a; train.wins[x.id]=w; train.showX=sx; return {d1,d2,d3,d4,tile}; })()`);
  ok(RD.d1===7&&RD.tile===17,'rogatki zamknięte przy dojeździe (5 min): doliczone 7 min do końca okna, kafelek 17 zamiast 10 min: '+JSON.stringify(RD));
  ok(RD.d2===4,'rogatki zamykają się 1 min po dojeździe: doliczone jako możliwe czekanie (4 min)');
  ok(RD.d3===0,'rogatki zamykają się 4 min po dojeździe: bez doliczania');
  ok(RD.d4===3,'zgłoszenie kierowcy „Rogatki zamknięte”: doliczone 3 min');
  B.w.eval('manualOrigin={pos:[51.05,16.90],label:"Testowa 9"}'); const r0=B.calls.routes.length;
  ok(!$(B,'goGps').disabled,'przycisk „🔄 Odśwież z mojej lokalizacji” aktywny');
  $(B,'goGps').click(); await sleep(3500);
  ok(B.w.eval('manualOrigin')===null&&B.calls.routes.length-r0===8&&Math.abs(B.calls.routes[r0].origin.lat-51.085)<1e-6,'„Odśwież”: pomiar z GPS według ustawień (8 tras), wybrany adres zastąpiony');
  ok(JSON.parse(B.w.localStorage.getItem('usageMonth')).by.r['Odśwież z mojej lokalizacji']===8,'koszty: przyczyna „Odśwież z mojej lokalizacji”');

  // 2. Administrator nadaje flagę tester
  let Z=await phone(C,'szef@example.com','admin123');
  $(Z,'acctBtn').click(); await sleep(20); await click($(Z,'acUsers'),300);
  const eb=[...Z.d.querySelectorAll('[data-ue]')].find(b=>b.dataset.ue==='bb2'); await click(eb,30);
  const row=Z.d.querySelector('.urow[data-uid="bb2"]'); row.querySelector('.utst').checked=true; await click(row.querySelector('.us'),300);
  ok(C.db['users/bb2'].tester===true,'administrator: flaga tester zapisana w koncie');
  ok(/tester ·/.test(Z.d.querySelector('.utab').textContent),'tabela użytkowników: oznaczenie „tester”');
  ok(!$(Z,'socPane').hidden,'administrator zawsze widzi „Znajomi”');
  B.w.eval('acctRefreshProfile()'); await sleep(400);
  ok(!$(B,'socPane').hidden&&!$(B,'lyrFriendsWrap').hidden,'po odświeżeniu profilu tester widzi panel i warstwę');

  // 3. Znajomi: kod i link
  let A=await phone(C,'ania@example.com','haslo123');
  $(A,'socPane').open=true; await sleep(50);
  ok(/Udostępniam lokalizację/.test($(A,'socMain').textContent)&&/nikt nie widzi Twojej pozycji/.test($(A,'socMain').textContent),'panel: udostępnianie domyślnie wyłączone');
  A.d.querySelector('#socMain details:last-of-type').open=true; $(A,'socNick').value='Ania K'; await click($(A,'socNickSave'),200);
  ok(C.db['users/aa1'].nick==='Ania K','nazwa widoczna dla znajomych zapisana');
  await click($(A,'frMy'),300);
  const code=(A.d.querySelector('#frMyBox .code')||{}).textContent;
  ok(code&&code.length===6&&C.db['codes/'+code]&&C.db['codes/'+code].uid==='aa1'&&/\?znajomy=/.test($(A,'frMyBox').textContent),'mój kod (6 znaków) i link: '+code);
  $(B,'socPane').open=true; await sleep(50);
  $(B,'frCode').value=code.toLowerCase(); await click($(B,'frUse'),400);
  const pid='aa1_bb2';
  ok(C.db['friends/'+pid]&&C.db['friends/'+pid].status==='ok'&&C.db['friends/'+pid].by==='aa1'&&C.db['friends/'+pid].code===code,'kod: znajomi od razu (status ok, właściciel kodu jako zapraszający)');
  await sleep(100);
  ok(/Ania K/.test($(B,'socMain').textContent)&&/bartek/.test($(A,'socMain').textContent),'obie strony widzą się na liście (na żywo)');
  $(B,'frCode').value='ZZZZZZ'; await click($(B,'frUse'),200); ok(/nie działa albo wygasł/.test($(B,'socMain').textContent),'zły kod: komunikat');

  // 4. Udostępnianie lokalizacji, budżet i oszczędzanie
  let sh=A.d.querySelector('[data-fsh="'+pid+'"]'); sh.checked=true; sh.dispatchEvent(new A.w.Event('change')); await sleep(300);
  ok(C.db['friends/'+pid].share.aa1===true&&A.w.localStorage.getItem('shareOn')==='1','udostępnianie znajomemu: zapis w znajomości i włączenie udostępniania');
  ok(!$(A,'shareBar').hidden&&/1 osobie/.test($(A,'shareBar').textContent),'pasek „📡 Udostępniasz lokalizację: 1 osobie” na ekranie głównym');
  A.move(51.1100,17.0200); await sleep(200);
  ok(C.db['locs/aa1']&&C.db['locs/aa1'].to.join()==='bb2'&&C.db['locs/aa1'].pos[0]===51.11,'pierwsza pozycja wysłana, czyta tylko znajomy z listy');
  const n1=JSON.parse(A.w.localStorage.getItem('shareDay')).n;
  A.setT(A.T()+16000); A.move(51.1101,17.0200); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===n1,'po 16 s i 11 m (postój): bez wysyłki');
  A.setT(A.T()+1000); A.move(51.1110,17.0200); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===n1+1,'po 17 s i 110 m (jazda): wysyłka');
  A.setT(A.T()+5000); A.move(51.1130,17.0200); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===n1+1,'w jeździe nie częściej niż co 15 s');
  A.setT(A.T()+601000); A.w.eval('shareTick()'); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===n1+2,'na postoju sygnał po 10 min');
  A.w.eval('(()=>{ const d=shareDay(); d.n=1600; localStorage.setItem("shareDay",JSON.stringify(d)); })()');
  A.setT(A.T()+20000); A.move(51.1200,17.0200); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===1600,'po 1600 wysyłkach: 20 s w jeździe to za wcześnie');
  A.setT(A.T()+41000); A.move(51.1300,17.0200); await sleep(100);
  ok(JSON.parse(A.w.localStorage.getItem('shareDay')).n===1601&&/co 60 s/.test($(A,'shareBar').textContent),'po 1600 wysyłkach: co 60 s, informacja na pasku');
  A.w.eval('renderUsage()'); ok(/udostępnianie lokalizacji dziś: 1601 z 1600 wysyłek/.test($(A,'usage').textContent),'koszty: licznik wysyłek lokalizacji (ile z ilu)');
  // odbiór u Bartka
  await sleep(100);
  ok(B.w.eval('soc.locs.aa1&&soc.locs.aa1.pos[0]')===51.13,'znajomy dostaje pozycję na żywo');
  ok(/udostępnia Ci lokalizację/.test($(B,'socMain').textContent),'profil znajomego: „udostępnia Ci lokalizację”');
  const fl=B.w.eval('friendsLayer&&friendsLayer.box'); ok(fl&&/Ania K/.test(fl.textContent),'znajomy na mapie z nazwą i wiekiem pozycji');
  Object.defineProperty($(B,'rose'),'clientWidth',{value:360,configurable:true}); Object.defineProperty($(B,'rose'),'clientHeight',{value:380,configurable:true});
  B.w.eval('renderOrbit()'); const of=B.d.querySelector('#orbit .orb-f');
  ok(of&&/km/.test(of.textContent)&&/Ania K/.test(of.getAttribute('aria-label')),'znajomy na orbicie (kierunek, km): '+(of&&of.getAttribute('aria-label')));
  of.click(); await sleep(20); ok(!$(B,'placeCard').hidden&&/Ania K/.test($(B,'placeCard').textContent)&&/Nawiguj/.test($(B,'placeCard').textContent),'stuknięcie: karta znajomego z nawigacją');
  const rv=B.d.querySelector('[data-frv="aa1"]'); rv.checked=false; rv.dispatchEvent(new B.w.Event('change')); await sleep(50);
  ok(!B.d.querySelector('#orbit .orb-f')&&!B.w.eval('friendsLayer'),'„Pokazuj na mapie” wyłączone: znika z mapy i orbity');
  rv.checked=true; rv.dispatchEvent(new B.w.Event('change')); await sleep(50);
  const c0=B.w.eval('fColor("aa1",Date.now())'), c1=B.w.eval('fColor("aa1",Date.now()-20*60000)'), c2=B.w.eval('fColor("bb2",Date.now())');
  ok(/60%\)$/.test(c0)&&/35%\)$/.test(c1)&&c0!==c2&&B.d.querySelector('#orbit .orb-f span').style.background,'kolor znajomego: własny odcień, ciemniejszy z wiekiem pozycji ('+c0+' → '+c1+'; inny znajomy '+c2+')');
  ok(/Ekipa/.test(B.d.querySelector('#socPane summary').textContent),'panel nazywa się „Ekipa”');
  // przypomnienie po 8 h (bez wyłączania)
  A.w.localStorage.setItem('shareStart',String(A.T()-9*3600000)); A.w.eval('paintShareBar()');
  ok($(A,'shareBar').classList.contains('ask')&&/ponad 8 godzin/.test($(A,'shareBar').textContent)&&A.w.localStorage.getItem('shareOn')==='1','po 8 h pytanie, udostępnianie dalej włączone');
  await click($(A,'shKeep'),50); ok(!$(A,'shareBar').classList.contains('ask'),'„Tak, dalej”: pytanie znika na kolejne 8 h');

  // 5. Czat znajomych
  B.d.querySelector('[data-fch="'+pid+'"]').click(); await sleep(100);
  ok(!$(B,'chatView').hidden&&/Ania K/.test($(B,'chTitle').textContent),'czat otwarty');
  $(B,'chText').value='Cześć, jestem na Dworcu'; await click($(B,'chSend'),300);
  const mk=Object.keys(C.db).find(k=>k.startsWith('fchats/'+pid+'/msgs/'));
  ok(mk&&C.db[mk].text==='Cześć, jestem na Dworcu'&&C.db[mk].exp-C.db[mk].at===30*864e5,'wiadomość zapisana z terminem 30 dni');
  ok(B.d.querySelectorAll('#chatList .cm.mine').length===1,'wiadomość widoczna u nadawcy');
  await sleep(100);
  ok(/💬 1/.test($(A,'socSum').textContent)&&$(A,'socPane').classList.contains('fresh'),'u znajomego: licznik nowych wiadomości na panelu');
  A.d.querySelector('[data-fch="'+pid+'"]').click(); await sleep(150);
  ok(A.d.querySelectorAll('#chatList .cm').length===1&&!/💬/.test($(A,'socSum').textContent),'odczytanie zeruje licznik');
  await click(A.d.querySelector('[data-crep]'),200);
  const ab=Object.keys(C.db).find(k=>k.startsWith('abuse/'));
  ok(ab&&C.db[ab].text==='Cześć, jestem na Dworcu'&&C.db[ab].by==='aa1','„Zgłoś”: zgłoszenie dla administratora');
  ok(!A.d.querySelector('#chatList [data-cdel]'),'cudzej wiadomości nie można usunąć (znajomy)');
  await click(B.d.querySelector('#chatList [data-cdel]'),200); ok(!C.db[mk],'autor usuwa swoją wiadomość');
  await click($(A,'chBack'),50); await click($(B,'chBack'),50);

  // 6. Plemię: założenie, zaproszenie e-mailem, rola, prośba o dołączenie, czat plemienia
  await click($(A,'tbNew'),50); $(A,'tbName').value='Nocna zmiana'; await click($(A,'tbSave'),400);
  const tk=Object.keys(C.db).find(k=>/^tribes\/[^/]+$/.test(k)), tid=tk.split('/')[1];
  ok(C.db[tk].adm.join()==='aa1'&&C.db[tk].mem.join()==='aa1'&&C.db[tk].open===true,'plemię założone: założycielka jest administratorem');
  ok(/jesteś administratorem/.test($(A,'socMain').textContent),'panel: rola administratora');
  $(A,'tbEmail').value='Bartek@Example.com'; await click($(A,'tbInv'),300);
  ok(C.db['invites/t_'+tid+'_bartek@example.com']&&C.db['invites/t_'+tid+'_bartek@example.com'].toUid==='','zaproszenie do plemienia po e-mailu (adres małymi literami)');
  ok(/Zaproszeni, czekają na odpowiedź/.test($(A,'socMain').textContent)&&/bartek@example.com/.test($(A,'socMain').textContent),'administrator plemienia widzi, kogo zaprosił');
  $(A,'tbEmail').value='ktos@example.com'; await click($(A,'tbInv'),300);
  const cx=[...A.d.querySelectorAll('[data-icx]')].find(b=>b.dataset.icx.endsWith('ktos@example.com')); ok(cx&&C.db['invites/'+cx.dataset.icx],'drugie zaproszenie z przyciskiem „Cofnij”');
  await click(cx,300); ok(!C.db['invites/t_'+tid+'_ktos@example.com']&&!/ktos@example.com/.test($(A,'socMain').textContent),'„Cofnij” usuwa zaproszenie do plemienia');
  await B.w.eval('loadInvites(true)'); await sleep(50);
  const ia=B.d.querySelector('[data-iacc]'); ok(ia&&/Nocna zmiana/.test($(B,'socMain').textContent),'Bartek widzi zaproszenie do plemienia');
  await click(ia,500);
  ok(C.db[tk].mem.includes('bb2')&&!C.db['invites/t_'+tid+'_bartek@example.com'],'przyjęcie: członek plemienia, zaproszenie usunięte');
  ok(/jesteś członkiem/.test($(B,'socMain').textContent),'panel Bartka: członek');
  await A.w.eval('loadTribe(true)'); await sleep(50);
  await click(A.d.querySelector('[data-tadm="bb2"]'),300); ok(C.db[tk].adm.includes('bb2'),'administrator nadaje rolę administratora');
  await click(A.d.querySelector('[data-tadm="bb2"]'),300); ok(!C.db[tk].adm.includes('bb2'),'i ją odbiera');
  const to=A.d.querySelector('[data-tout="bb2"]'); await click(to,20); await click(to,300);
  ok(!C.db[tk].mem.includes('bb2'),'usunięcie z plemienia (z potwierdzeniem drugim stuknięciem)');
  await B.w.eval('loadTribe(true)'); await sleep(50);
  await click($(B,'tbList'),300); const rq=B.d.querySelector('[data-treq]'); ok(rq,'lista plemion z przyciskiem prośby');
  await click(rq,300); ok(C.db['tribes/'+tid+'/req/bb2'],'prośba o dołączenie zapisana');
  await A.w.eval('loadTribe(true)'); await sleep(50);
  ok(/Prośby o dołączenie/.test($(A,'socMain').textContent)&&/🔔 1/.test($(A,'socSum').textContent),'administrator widzi prośbę (🔔 na panelu)');
  await click(A.d.querySelector('[data-rq="bb2"][data-y]'),400);
  ok(C.db[tk].mem.includes('bb2')&&!C.db['tribes/'+tid+'/req/bb2'],'przyjęcie prośby');
  await B.w.eval('loadTribe(true)'); await sleep(50);
  await click($(B,'tbChat'),100); $(B,'chText').value='Kto na nocce?'; await click($(B,'chSend'),300);
  ok(Object.keys(C.db).some(k=>k.startsWith('tchats/'+tid+'/msgs/'))&&C.db[tk].last&&C.db[tk].last.by==='bb2','czat plemienia: wiadomość i znacznik nowej wiadomości');
  await A.w.eval('loadTribe(true)'); await sleep(50);
  ok(/💬 1/.test($(A,'socSum').textContent),'nowa wiadomość plemienia na panelu');
  dump(A,'panel'); await click($(A,'tbChat'),150); ok(A.d.querySelector('#chatList [data-cdel]'),'administrator plemienia może usunąć cudzą wiadomość'); dump(A,'czat');
  await click($(A,'chBack'),50); await click($(B,'chBack'),50);
  // jedno plemię na osobę
  await B.w.eval('tribeRequest({id:"inne",name:"Inne"})'); await sleep(20); ok(/Najpierw opuść/.test($(B,'socMain').textContent),'jedna osoba = jedno plemię');
  // zaproszenie do znajomych z listy plemienia (Ania i Bartek już są znajomymi) + nowy członek
  ok(!A.d.querySelector('[data-tfr="bb2"]'),'członek, który jest już znajomym: bez „+ Znajomy”');

  // 7. Administrator: zgłoszenia, sprzątanie, licznik bazy
  await Z.w.eval('loadTribe(true)');
  Z.d.querySelector('.asec').open=true; await click($(Z,'acAbuse'),300);
  ok(/Cześć, jestem na Dworcu/.test($(Z,'acAbuseBox').textContent),'administrator: lista zgłoszeń z czatu');
  Z.w.eval('(()=>{ const m=JSON.parse(localStorage.getItem("shareDay")||"null"); })()');
  $(Z,'annPane').open=true; Z.w.eval('renderAnn()'); $(Z,'anTitle').value='Test'; $(Z,'anText').value='Treść'; $(Z,'anFs').value='l'; await click($(Z,'anPub'),300);
  const ak=Object.keys(C.db).find(k=>k.startsWith('announcements/')); ok(ak&&C.db[ak].fs==='l'&&Z.d.querySelector('#annBox .ann.fs-l'),'ogłoszenie: wybór wielkości tekstu (duża)');
  await click(Z.d.querySelector('[data-abx]'),300); ok(!Object.keys(C.db).some(k=>k.startsWith('abuse/')),'zamknięcie zgłoszenia');
  const tm=Object.keys(C.db).find(k=>k.startsWith('tchats/')); C.db[tm].exp=Z.T()-1000;
  C.db['codes/OLD123']={code:'OLD123',uid:'aa1',exp:Z.T()-1};
  await click($(Z,'acCl'),500);
  ok(/Gotowe: usunięto 2/.test($(Z,'acClean').textContent),'sprzątanie: wyraźny wynik: '+$(Z,'acClean').textContent);
  ok(!C.db[tm]&&!C.db['codes/OLD123']&&C.db['codes/'+code],'sprzątanie: wiadomości po 30 dniach i wygasłe kody usunięte, ważny kod zostaje: '+$(Z,'acClean').textContent);
  await A.w.eval('acctPushUsage()'); await click($(Z,'acUsers'),300);
  ok(/Baza dziś/.test($(Z,'acctBox').textContent)&&/z 50000/.test($(Z,'acctBox').textContent),'administrator: stan dziennego limitu bazy');
  C.db['users/aa1/devices/x']={mo:'2026-12',dd:Z.w.eval('gDay()'),dr:41000,dw:100};
  await click($(Z,'acUsers'),300); ok(/ponad 80% limitu/.test($(Z,'acctBox').textContent),'ostrzeżenie przy 80% limitu bazy');

  // 8. Ukrycie aplikacji zatrzymuje nasłuchiwanie; wyłączenie i wylogowanie usuwają pozycję
  const subs0=A.FB.st.subs; Object.defineProperty(A.d,'visibilityState',{value:'hidden',configurable:true}); A.d.dispatchEvent(new A.w.Event('visibilitychange')); await sleep(20);
  ok(A.FB.st.subs<subs0&&A.gpsCleared>0,'aplikacja w tle: nasłuchiwanie bazy i GPS zatrzymane ('+subs0+'→'+A.FB.st.subs+')');
  Object.defineProperty(A.d,'visibilityState',{value:'visible',configurable:true}); A.d.dispatchEvent(new A.w.Event('visibilitychange')); await sleep(100);
  ok(A.FB.st.subs>=subs0-1,'po powrocie nasłuchiwanie wraca');
  await click($(A,'shStop'),300); ok(!C.db['locs/aa1']&&$(A,'shareBar').hidden,'„Wyłącz”: pozycja usunięta z bazy, pasek znika');
  await sleep(100); ok(!B.w.eval('soc.locs.aa1'),'znajomy przestaje widzieć pozycję');
  sh=A.d.querySelector('#socShare'); sh.checked=true; sh.dispatchEvent(new A.w.Event('change')); await sleep(200); A.move(51.12,17.02); await sleep(100);
  ok(C.db['locs/aa1'],'ponowne włączenie wysyła pozycję');
  A.w.eval('acctOut()'); await sleep(300);
  ok(!C.db['locs/aa1']&&A.w.localStorage.getItem('shareOn')==='0','wylogowanie: koniec udostępniania');
  // znajomi: usunięcie
  const fd=B.d.querySelector('[data-fdel="'+pid+'"]'); await click(fd,20); await click(fd,300);
  ok(!C.db['friends/'+pid],'usunięcie znajomego (dwa stuknięcia)');
  // zaproszenie e-mailem do znajomych
  $(B,'frEmail').value='ania@example.com'; await click($(B,'frInv'),300);
  ok(C.db['invites/f_bb2_ania@example.com']&&/Wysłane zaproszenia/.test($(B,'socMain').textContent)&&B.d.querySelector('[data-icx="f_bb2_ania@example.com"]'),'zaproszenie do znajomych po e-mailu, widoczne w „Wysłane zaproszenia” z „Cofnij”');
  A=await phone(C,'ania@example.com','haslo123'); $(A,'socPane').open=true; await sleep(100); await A.w.eval('loadInvites(true)'); await sleep(50);
  await click(A.d.querySelector('[data-iacc]'),400);
  ok(C.db['friends/'+pid]&&C.db['friends/'+pid].status==='ok'&&C.db['friends/'+pid].inv==='f_bb2_ania@example.com'&&!C.db['invites/f_bb2_ania@example.com'],'przyjęcie zaproszenia e-mailem: znajomi');

  console.log(`\n${pass} OK, ${fail} błędów`); process.exit(fail?1:0);
})().catch(e=>{ console.error(e); process.exit(1); });
