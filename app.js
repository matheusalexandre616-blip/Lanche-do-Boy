const PHOTOS={};let LOGO='',LOGO_SM='';
const ADMIN_PANEL=true;
const IG_URL='https://www.instagram.com/lanchesdo_boy/';
const ICONS={insta:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',printer:'<path d="M7 9V3.5h10V9"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>',users:'<path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.5"/><path d="M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35"/><path d="M15.5 4.65a3.5 3.5 0 0 1 0 6.7"/>',user:'<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.9-3.8 3.8-5.8 7.5-5.8s6.6 2 7.5 5.8"/>',burger:'<path d="M4 11h16a8 6 0 0 0-16 0z"/><path d="M3 14.5c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1"/><path d="M4 18h16v.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',moto:'<circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="M6 16.5 9 9.5h5.5l3.5 7"/><path d="M14.5 9.5 13.5 6.5H11"/>',receipt:'<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>',store:'<path d="M4 9.5 5.6 4h12.8L20 9.5"/><path d="M4 9.5c0 1.4 1.1 2.5 2.5 2.5S9 10.9 9 9.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5"/><path d="M5.5 12v8h13v-8"/><path d="M10 20v-4.5h4V20"/>',chart:'<path d="M3 20.5h18"/><path d="M6.5 20.5v-6M12 20.5v-11M17.5 20.5V5"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-2.6 3.4M6.6 6.6C3.9 8.3 2.5 12 2.5 12S6 19 12 19c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',share:'<path d="M12 3v12"/><path d="m7.5 7.5 4.5-4.5 4.5 4.5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',bag:'<path d="M6 7.5h12l-1 12.5H7L6 7.5z"/><path d="M9 7.5a3 3 0 0 1 6 0"/>',pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',bell:'<path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.5 8.5 2.5 8.5h-17S6 15 6 8.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/>',belloff:'<path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.5 8.5 2.5 8.5h-17S6 15 6 8.5"/><path d="M10.3 20.5a2 2 0 0 0 3.4 0"/><path d="M3 3l18 18"/>',pix:'<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="m8.5 12 3.5-3.5 3.5 3.5-3.5 3.5z"/>',cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',home:'<path d="M3.5 10.5 12 4l8.5 6.5"/><path d="M5.5 9v10.5h13V9"/><path d="M10 19.5v-5h4v5"/>',check:'<path d="M20 6 9 17l-5-5"/>'};
const I=(n,c)=>'<svg class="ii'+(c?' '+c:'')+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||'')+'</svg>';

(function(){
"use strict";
/* ------------------------------ utilidades ------------------------------ */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=v=>{const n=(+v||0).toFixed(2).split('.');return 'R$ '+n[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+n[1]};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const digits=s=>String(s||'').replace(/\D/g,'');
const fmtPhone=v=>{let d=digits(v);if(d.length>11&&d.startsWith('55'))d=d.slice(2);d=d.slice(0,11);if(d.length<=2)return d?'('+d:'';if(d.length<=6)return '('+d.slice(0,2)+') '+d.slice(2);if(d.length<=10)return '('+d.slice(0,2)+') '+d.slice(2,6)+(d.length>6?'-'+d.slice(6):'');return '('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7)};
document.addEventListener('input',e=>{const t=e.target;if(t.id==='ck-phone'||t.id==='s-wa'){t.value=fmtPhone(t.value)}if(t.id==='ck-cep'){t.value=fmtCep(t.value)}});
const fmtCep=v=>{const d=digits(v).slice(0,8);return d.length>5?d.slice(0,5)+'-'+d.slice(5):d};
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const feeFor=b=>{const m=BAIRROS.find(x=>norm(x.n)===norm(b));return m?m.fee:(S.settings.feeDefault!=null?+S.settings.feeDefault:8)};
async function lookupCep(cep){
  const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000);
  try{
    const r=await fetch('https://viacep.com.br/ws/'+cep+'/json/',{signal:ctl.signal});
    if(!r.ok)throw 0;const j=await r.json();if(j.erro)return{notfound:true};return j;
  }finally{clearTimeout(t)}
}
let cust=null;
const myOrders=()=>Object.values(S.orders).filter(o=>S.user&&o.cid===S.user.id).sort((a,b)=>b.createdAt-a.createdAt);
function openLogin(next){
  const c=cust||LS.get('lb_cust',{});
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>${next==='checkout'?'Entre para pedir':'Entrar'}</h2></div>
  <form class="bd" id="cl" novalidate><p class="mini" style="margin:0">Informe seu nome e WhatsApp. Assim guardamos seu endereço e você acompanha seus pedidos em qualquer aparelho.</p>
  <div class="f"><label for="cl-name">Seu nome</label><input id="cl-name" autocomplete="name" value="${esc(c.name||'')}"><div class="err" id="cl-en"></div></div>
  <div class="f"><label for="cl-phone">WhatsApp</label><input id="cl-phone" inputmode="tel" autocomplete="tel" maxlength="15" placeholder="(31) 99999-9999" value="${esc(fmtPhone(c.phone||''))}"><div class="err" id="cl-ep"></div></div>
  <button class="btn" type="submit">Entrar</button></form>`,sh=>{
    $('#cl-phone',sh).addEventListener('input',e=>{e.target.value=fmtPhone(e.target.value)});
    $('#cl',sh).addEventListener('submit',e=>{e.preventDefault();const n=$('#cl-name',sh).value.trim(),ph=$('#cl-phone',sh).value.trim();let bad=false;
      $('#cl-en',sh).textContent=n.length>1?'':(bad=true,'Informe seu nome.');$('#cl-ep',sh).textContent=digits(ph).length>=10?'':(bad=true,'Informe o WhatsApp com DDD.');if(bad)return;
      cust={name:n,phone:ph};LS.set('lb_login',cust);LS.set('lb_cust',Object.assign({},LS.get('lb_cust',{}),{name:n,phone:ph}));
      closeSheet();toast('Olá, '+n.split(' ')[0]+'!');render();if(next==='checkout')openCheckout();else if(next==='group')createGroup()});
    $('#cl-name',sh).focus({preventScroll:true})});
}
const DASH='- - - - - - - - - - -',LINE='------------------------------------';
function orderMsg(o,intro){
  const L=[];
  if(intro!==false)L.push('Muito obrigado por realizar seu pedido conosco, *'+o.customer.name+'*! Segue abaixo um resumo do seu pedido','');
  L.push('*Pedido #'+o.code+'*'+(o.items.some(it=>it.person)?' · Pedido em grupo':''),LINE,'*TOTAL = '+money(o.total)+'*',LINE,'');
  let lastP=null;
  o.items.forEach(it=>{if(it.person&&it.person!==lastP){lastP=it.person;L.push('*'+it.person+'*','')}L.push('*'+it.qty+'x '+it.name+'* ('+money(it.unit*it.qty)+')');
    (it.extras||[]).forEach(x=>L.push('  (1x) '+x));(it.removed||[]).forEach(x=>L.push('  (1x) Retirar '+x));if(it.note)L.push('  Obs.: '+it.note);
    L.push('','Subtotal do item: '+money(it.unit*it.qty),DASH,'')});
  const PK=isPick(o);
  if(PK)L.push(LINE,'*Retirada no local*','','Nome: '+o.customer.name,'Retirar em: '+STORE.addr.replace(', Brasil',''),'WhatsApp: '+fmtPhone(o.customer.phone),'','Taxa de Entrega: grátis (retirada)','','Pronto para retirar em aprox. '+etaRange(o.eta),'');
  else{L.push(LINE,'*Dados para entrega*','',
    'Nome: '+o.customer.name,'Endereço: '+o.addr.street+', nº '+o.addr.number,'Bairro: '+o.addr.bairro+(o.addr.cep?'\nCEP: '+o.addr.cep:''));
  if(o.addr.comp)L.push('Complemento/Referência: '+o.addr.comp);
  L.push('WhatsApp: '+fmtPhone(o.customer.phone),'','Taxa de Entrega: '+money(o.fee),'','Tempo de Entrega: aprox. '+etaRange(o.eta),'')}
  L.push(
    LINE,'*TOTAL = '+money(o.total)+'*',LINE,'','*PAGAMENTO*','');
  const m=o.pay.method;
  L.push(m==='pix'?'Pagamento por Pix'+(S.settings.pix?'\nChave Pix: '+S.settings.pix:''):m==='dinheiro'?'Pagamento em dinheiro na '+(PK?'retirada':'entrega')+(o.pay.change?'\nTroco para: '+money(o.pay.change):''):'Pagamento no cartão na '+(PK?'retirada':'entrega'));
  const ppl=groupPeople(o);if(ppl.length>1){const fs=o.fee/ppl.length;L.push('',LINE,'*QUANTO CADA UM PAGA*','');ppl.forEach(p=>L.push(p.person+': '+money(p.sub+fs)+(o.fee?' (lanches '+money(p.sub)+' + taxa '+money(fs)+')':'')))}
  L.push('','Lanches do Boy · Av. João XXIII, 439');
  return L.join('\n');
}
function openSent(o){
  const msg=orderMsg(o);const store=digits(S.settings.wa);
  const html=`<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>Pedido enviado</h2></div><div class="bd">
  <div class="card" style="background:var(--ok-soft);border-color:transparent"><b style="color:var(--ok)">Pedido recebido pela hamburgueria!</b><div class="mini" style="color:var(--ok)">Guarde o resumo no seu WhatsApp para acompanhar.</div></div>
  ${o.pay.method==='pix'?pixBox(o):''}
  ${o.mode==='entrega'?`<div id="sentPush">${custPushBox()}</div>`:''}
  <div class="wamsg"><pre>${esc(msg)}</pre></div>
  <a class="btn ok" target="_blank" rel="noopener" href="${waLink(store?S.settings.wa:o.customer.phone,msg)}">Enviar resumo pelo WhatsApp</a>
  <button class="btn ghost" data-act="copy" data-t="${esc(msg)}">Copiar mensagem</button>
  <button class="btn dark" data-act="track">Acompanhar meu pedido</button></div>`;
  openSheet(html,()=>renderPixQRs());
}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;t.setAttribute('role','status');document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}
function copy(txt){return (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(()=>toast('Copiado')).catch(()=>toast('Selecione e copie o texto manualmente'))}
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/60000));return m<1?'agora':m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' min'};
const hhmm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});

/* ------------------------------ cardápio ------------------------------ */
const EXTRAS=[{id:'abacaxi',n:'Abacaxi',p:3},{id:'bacon',n:'Bacon',p:10},{id:'batata',n:'Batata',p:3},{id:'catupiry',n:'Catupiry',p:6},{id:'frango',n:'Frango desfiado',p:10},{id:'burger120',n:'Hambúrguer 120g',p:12},{id:'burgerboi',n:'Hambúrguer de boi',p:8},{id:'burgerfrango',n:'Hambúrguer de frango',p:8},{id:'milho',n:'Milho',p:3},{id:'ovo',n:'Ovo',p:3},{id:'presunto',n:'Presunto',p:3},{id:'queijo',n:'Queijo',p:3}];
const EXTRAS_MAC=[{id:'bacon',n:'Bacon',p:10},{id:'calabresa',n:'Calabresa',p:8},{id:'catupiry',n:'Catupiry',p:6},{id:'frango',n:'Frango',p:10},{id:'maionese',n:'Maionese',p:6},{id:'molhoalho',n:'Molho alho',p:6}];
const EXTRAS_MISTO=[{id:'maionese',n:'Maionese',p:6},{id:'molhoverde',n:'Molho verde',p:6},{id:'ovo',n:'Ovo',p:3},{id:'presunto',n:'Presunto',p:3},{id:'queijo',n:'Queijo',p:3}];
const EXTRAS_OMELETE=[{id:'bacon',n:'Bacon',p:10},{id:'catupiry',n:'Catupiry',p:6},{id:'frango',n:'Frango',p:10},{id:'maionese',n:'Maionese',p:6},{id:'milho',n:'Milho',p:3},{id:'molhoverde',n:'Molho verde',p:6},{id:'presunto',n:'Presunto',p:3},{id:'queijo',n:'Queijo',p:3}];
const EXTRA_SETS={mac:EXTRAS_MAC,misto:EXTRAS_MISTO,omelete:EXTRAS_OMELETE};
const REMOVE=['cebola','tomate','alface','milho','batata palha'];
const MENU=[
 {id:'xtudo',cat:'Lanches',name:'X-Tudo',price:20,tag:'Mais pedido',opts:1,art:{t:'b',l:['patty','bacon','egg','chicken','ham','cheese','lettuce','tomato','corn','potato']},desc:'Hambúrguer de boi, bacon, ovo, frango desfiado, presunto, queijo, alface, tomate, milho e batata palha.'},
 {id:'boyburguer',cat:'Lanches',name:'Boy Burguer',price:25,tag:'Da casa',opts:1,art:{t:'b',l:['patty','patty','bacon','egg','chicken','ham','cheese','lettuce','tomato','potato']},desc:'Hambúrguer de boi e de frango, bacon, ovo, frango desfiado, presunto, queijo, alface, tomate e batata palha.'},
 {id:'boyjunior',cat:'Lanches',name:'Boy Júnior',price:28,opts:1,art:{t:'b',l:['patty','chicken','bacon','egg','cheese','ham','lettuce','tomato','corn']},desc:'Hambúrguer de boi 120 g, hambúrguer de frango e o recheio completo da casa.'},
 {id:'california',cat:'Lanches',name:'California',price:22,opts:1,art:{t:'b',l:['patty','egg','bacon','chicken','cheese','lettuce','tomato']},desc:'Pão hambúrguer Boy, ovo, bacon, frango desfiado, queijo, alface e tomate.'},
 {id:'xegg',cat:'Lanches',name:'X-Egg Bacon',price:18,tag:'Mais pedido',opts:1,art:{t:'b',l:['patty','bacon','egg','cheese','lettuce','tomato']},desc:'Por que não deixar tudo mais gostoso com bacon? Pão, bacon, ovo, queijo, hambúrguer, alface e tomate.'},
 {id:'xbacon',cat:'Lanches',name:'X-Bacon',price:18,opts:1,art:{t:'b',l:['patty','bacon','bacon','cheese','lettuce','tomato']},desc:'Talvez o cara mais simpático do cardápio. Afinal, quem não ama bacon? Pão, hambúrguer, bacon, queijo, alface e tomate.'},
 {id:'xgalinha',cat:'Lanches',name:'X-Galinha',price:23,opts:1,art:{t:'b',l:['patty','chicken','bacon','egg','ham','cheese','lettuce']},desc:'Hambúrguer de frango, frango desfiado, bacon, ovo, catupiry, presunto e queijo.'},
 {id:'franburguer',cat:'Lanches',name:'Fran-Burguer',price:18,opts:1,art:{t:'b',l:['patty','egg','bacon','cheese','ham','lettuce','tomato']},desc:'Pão, hambúrguer de frango, ovo, bacon, queijo, presunto, alface e tomate.'},
 {id:'xgg',cat:'Lanches',name:'X-GG Burguer',price:12,opts:1,art:{t:'b',l:['patty','egg','ham','cheese','lettuce','tomato','corn','potato']},desc:'Hambúrguer de boi, ovo, presunto, queijo, alface, tomate, milho e batata palha.'},
 {id:'hamburguer',cat:'Lanches',name:'Hambúrguer',price:9,opts:1,art:{t:'b',l:['patty','lettuce','corn','potato']},desc:'O básico que não deixa na mão! Pão, bife de hambúrguer, batata, milho e molho.'},
 {id:'misto',cat:'Lanches',name:'Misto',price:6,extras:'misto',art:{t:'m',n:1},desc:'Delicioso misto quente com dupla fatia de um suculento presunto e dupla fatia de queijo.'},
 {id:'mistao',cat:'Lanches',name:'Mistão',price:8,extras:'misto',art:{t:'m',n:2},desc:'O misto turbinado do Boy com dupla fatia de um suculento presunto, dupla fatia de uma saborosa mussarela, ovo, milho e salada.'},
 {id:'promo2xgg',cat:'Promoções',name:'Promoção 2 X-GG Bacon',price:34,tag:'2 unidades',opts:1,art:{t:'b',l:['patty','egg','bacon','ham','cheese','lettuce','tomato','corn','potato']},desc:'Dois lanches: carne, ovo, bacon, presunto, mussarela, alface, tomate, milho e batata palha.'},
 {id:'promo2tudo',cat:'Promoções',name:'Promoção 2 X-Tudo',price:38,tag:'2 unidades',opts:1,art:{t:'b',l:['patty','bacon','egg','chicken','ham','cheese','lettuce','tomato','potato']},desc:'Dois lanches: carne, ovo, bacon, frango, presunto, mussarela, alface, tomate e batata palha.'},
 {id:'duplaxgg',cat:'Promoções',name:'2 X-GG Burguer',price:20,tag:'2 unidades',opts:1,art:{t:'b',l:['patty','egg','ham','cheese','lettuce','tomato']},desc:'Dois X-GG Burguer pelo preço da promoção.'},
 {id:'macarrao',cat:'Pratos',name:'Macarrão na Chapa',price:30,extras:'mac',art:{t:'p'},desc:'Macarrão, bacon, calabresa, frango desfiado, cebola, pimentão, tomate, milho e molho shoyu.'},
 {id:'omelete',cat:'Pratos',name:'Omelete do Boy',price:25,extras:'omelete',art:{t:'o'},desc:'Omelete do Boy: 3 ovos, queijo, presunto, frango desfiado, bacon, vinagrete, milho, batata e salada.'},
 {id:'cola2l',cat:'Bebidas',name:'Coca-Cola 2 L',price:15,art:{t:'bt',c:'#2A0F0B',cap:'#D5231B',lab:'COLA',h:1}},
 {id:'cola350',cat:'Bebidas',name:'Coca-Cola lata 350 ml',price:7,art:{t:'can',c1:'#E0302A',c2:'#8E130E',lab:'COLA'}},
 {id:'guarana1l',cat:'Bebidas',name:'Guaraná Antarctica 1 L',price:9,art:{t:'bt',c:'#E7A52A',cap:'#1B7F3B',lab:'GUARANÁ',h:.86}},
 {id:'refri200',cat:'Bebidas',name:'Refrigerante 200 ml',price:4,art:{t:'bt',c:'#C9741E',cap:'#555',lab:'REFRI',h:.62}}
];
const P=Object.fromEntries(MENU.map(p=>[p.id,p]));
const CATS=['Promoções','Lanches','Pratos','Bebidas'];
const STORE={addr:'Avenida João XXIII, 439, Belo Horizonte, Brasil',lat:-19.8415,lng:-43.9710};
/* bairros: coordenadas aproximadas só para ordenar a rota; taxas de exemplo */
const BAIRROS=[
 {n:'Jardim São José',fee:4,lat:-19.8415,lng:-43.9710},{n:'Santa Branca',fee:6,lat:-19.8510,lng:-43.9590},
 {n:'Pampulha',fee:7,lat:-19.8560,lng:-43.9760},{n:'Planalto',fee:7,lat:-19.8350,lng:-43.9380},
 {n:'Céu Azul',fee:8,lat:-19.8240,lng:-43.9450},{n:'Itapoã',fee:7,lat:-19.8570,lng:-43.9890},
 {n:'Jaqueline',fee:8,lat:-19.8320,lng:-43.9860},{n:'São Luiz',fee:6,lat:-19.8680,lng:-43.9600}
];
const BM=Object.fromEntries(BAIRROS.map(b=>[b.n,b]));
const STATUS={novo:'Novo',preparo:'Em preparo',pronto:'Pronto',rota:'Em rota',entregue:'Entregue',cancelado:'Cancelado'};

/* ------------------------------ ilustrações ------------------------------ */
function R(seed){let s=Math.abs(seed|0)%2147483647||1;return()=>(s=s*16807%2147483647)/2147483647}
function wavy(x1,x2,y,amp,n,h){const w=(x2-x1)/n;let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=`q${w/4} ${-amp} ${w/2} 0 q${w/4} ${amp} ${w/2} 0`;d+=`L${x2} ${y+h}`;for(let i=0;i<n;i++)d+=`q${-w/4} ${amp*.6} ${-w/2} 0 q${-w/4} ${-amp*.6} ${-w/2} 0`;return d+'Z'}
function burger(layers,seed){
  const r=R(seed);let y=150,o=`<ellipse cx="100" cy="156" rx="84" ry="8" fill="#000" opacity=".3" filter="url(#blur)"/>`;
  o+=`<path d="M34 ${y-14}H166V${y-6}Q166 ${y} 156 ${y}H44Q34 ${y} 34 ${y-6}Z" fill="url(#bunB)"/>`;y-=14;
  for(const l of layers){
    if(l==='patty'){o+=`<rect x="31" y="${y-15}" width="138" height="16" rx="8" fill="url(#patty)"/>`;for(let i=0;i<28;i++)o+=`<ellipse cx="${(38+r()*124).toFixed(1)}" cy="${(y-13+r()*12).toFixed(1)}" rx="${(1+r()*2.2).toFixed(1)}" ry="${(.8+r()).toFixed(1)}" fill="#24110A" opacity=".5"/>`;o+=`<path d="M40 ${y-12}Q100 ${y-16} 160 ${y-12}" stroke="#B87750" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/>`;y-=14}
    else if(l==='cheese'){o+=`<path d="M29 ${y-5}H171V${y-1}L158 ${y-1}L152 ${y+7}L146 ${y-1}H60L54 ${y+4}L48 ${y-1}H29Z" fill="url(#cheese)"/>`;y-=5}
    else if(l==='bacon'){o+=`<path d="${wavy(30,170,y-6,3,7,6)}" fill="url(#bacon)"/><path d="${wavy(30,170,y-4,2,7,1.6)}" fill="#F3BFA6" opacity=".55"/>`;y-=6}
    else if(l==='egg'){o+=`<path d="M34 ${y}Q30 ${y-7} 52 ${y-8}Q100 ${y-12} 148 ${y-8}Q172 ${y-7} 166 ${y}Q150 ${y+3} 100 ${y+2}Q50 ${y+3} 34 ${y}Z" fill="#FFFDF7"/><ellipse cx="116" cy="${y-8}" rx="17" ry="6.5" fill="url(#yolk)"/>`;y-=8}
    else if(l==='ham'){o+=`<path d="${wavy(28,172,y-4,1.8,6,4)}" fill="url(#ham)"/>`;y-=4}
    else if(l==='lettuce'){o+=`<path d="${wavy(24,176,y-7,5,8,8)}" fill="url(#let)"/><path d="${wavy(24,176,y-5,3,8,0.8)}" fill="#D7F5A6" opacity=".5"/>`;y-=8}
    else if(l==='tomato'){for(let i=0;i<5;i++)o+=`<ellipse cx="${46+i*27}" cy="${y-4}" rx="15" ry="5" fill="url(#tom)"/><ellipse cx="${46+i*27}" cy="${y-5.5}" rx="9" ry="2" fill="#FF9F82" opacity=".5"/>`;y-=7}
    else if(l==='chicken'){let d=`M36 ${y}`;for(let x=36;x<164;x+=14)d+=`Q${x+7} ${(y-8-r()*7).toFixed(1)} ${x+14} ${(y-2-r()*3).toFixed(1)}`;d+=`L164 ${y+1}H36Z`;o+=`<path d="${d}" fill="url(#chick)"/>`;for(let i=0;i<14;i++){const x=42+r()*112;o+=`<path d="M${x.toFixed(1)} ${(y-3-r()*5).toFixed(1)}l${(6+r()*6).toFixed(1)} ${(r()*3-1).toFixed(1)}" stroke="#A3733A" stroke-width="1.3" stroke-linecap="round" opacity=".6"/>`}y-=10}
    else if(l==='corn'){for(let i=0;i<26;i++)o+=`<circle cx="${(38+r()*124).toFixed(1)}" cy="${(y-2-r()*7).toFixed(1)}" r="2.7" fill="#FFD23F" stroke="#E9A21A" stroke-width=".6"/>`;y-=6}
    else if(l==='potato'){for(let i=0;i<34;i++){const x=34+r()*132,yy=y-r()*5;o+=`<path d="M${x.toFixed(1)} ${yy.toFixed(1)}l${(r()*10-5).toFixed(1)} ${(-3-r()*3).toFixed(1)}" stroke="#DDAE5F" stroke-width="1.3" stroke-linecap="round"/>`}y-=3}
  }
  const top=y;
  o+=`<path d="M30 ${top}C30 ${top-54} 170 ${top-54} 170 ${top}Q170 ${top+7} 160 ${top+7}H40Q30 ${top+7} 30 ${top}Z" fill="url(#bunT)"/>`;
  for(let i=0;i<18;i++){const x=50+r()*100,hm=40*Math.sqrt(Math.max(0,1-((x-100)/74)**2)),sy=top-6-r()*Math.max(4,hm-16),a=(r()*70-35).toFixed(0);o+=`<ellipse cx="${x.toFixed(1)}" cy="${(sy+1).toFixed(1)}" rx="3.4" ry="1.8" fill="#8A4E17" opacity=".35" transform="rotate(${a} ${x.toFixed(1)} ${sy.toFixed(1)})"/><ellipse cx="${x.toFixed(1)}" cy="${sy.toFixed(1)}" rx="3.2" ry="1.7" fill="#FFF1D2" transform="rotate(${a} ${x.toFixed(1)} ${sy.toFixed(1)})"/>`}
  o+=`<path d="M56 ${top-20}Q78 ${top-40} 114 ${top-38}" stroke="#fff" stroke-opacity=".38" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const topY=top-42,H=158-topY,s=Math.min(1,150/H),mid=(topY+158)/2;
  return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true"><g transform="translate(100 85) scale(${s.toFixed(3)}) translate(-100 ${-mid})">${o}</g></svg>`;
}
function sandwich(n,seed){
  const r=R(seed);let o=`<ellipse cx="100" cy="152" rx="84" ry="8" fill="#000" opacity=".3" filter="url(#blur)"/>`;
  const one=(dx,dy,rot)=>{let y=0,g='';const bread=()=>{g+=`<rect x="35" y="${y-16}" width="130" height="16" rx="6" fill="url(#toast)"/>`;for(let i=0;i<6;i++)g+=`<path d="M${46+i*21} ${y-14}l8 12" stroke="#7A4A1E" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;y-=15};
    bread();for(let k=0;k<n;k++){g+=`<path d="${wavy(32,168,y-4,2,6,4)}" fill="url(#ham)"/>`;y-=3;g+=`<path d="M31 ${y-4}H169V${y}L156 ${y}L150 ${y+7}L144 ${y}H70L64 ${y+5}L58 ${y}H31Z" fill="url(#cheese)"/>`;y-=4}
    bread();return `<g transform="translate(${dx} ${dy}) rotate(${rot} 100 ${y/2})">${g}</g>`};
  o+=one(-4,98,-3)+one(8,128,2);
  return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true">${o}</svg>`;
}
function omelete(){
  const r=R(11);let o=`<circle cx="100" cy="88" r="74" fill="#F4F2EE" stroke="#DDD8D0"/><circle cx="100" cy="88" r="62" fill="#fff" stroke="#EAE6DF"/>`;
  o+=`<ellipse cx="96" cy="90" rx="54" ry="34" fill="url(#omel)" transform="rotate(-12 96 90)"/><ellipse cx="96" cy="90" rx="54" ry="34" fill="none" stroke="#D2831A" stroke-width="3" opacity=".5" transform="rotate(-12 96 90)"/>`;
  o+=`<path d="M52 98Q96 64 142 80" stroke="#E5A52B" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>`;
  for(let i=0;i<26;i++){const a=r()*6.28,d=r()*13;o+=`<circle cx="${(150+Math.cos(a)*d).toFixed(1)}" cy="${(64+Math.sin(a)*d*.7).toFixed(1)}" r="2.7" fill="#FFD23F" stroke="#E9A21A" stroke-width=".6"/>`}
  for(let i=0;i<36;i++){const x=138+r()*28,yy=104+r()*18;o+=`<path d="M${x.toFixed(1)} ${yy.toFixed(1)}l${(r()*12-6).toFixed(1)} ${(r()*8-4).toFixed(1)}" stroke="#D9A85A" stroke-width="1.3" stroke-linecap="round"/>`}
  o+=`<path d="${wavy(30,62,112,3,3,10)}" fill="url(#let)"/><ellipse cx="46" cy="122" rx="12" ry="4.5" fill="url(#tom)"/>`;
  return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true"><g transform="translate(0 -3)">${o}</g></svg>`;
}
function pasta(){
  const r=R(23);let o=`<circle cx="100" cy="85" r="76" fill="#2A2220"/><circle cx="100" cy="85" r="66" fill="#3A302D"/>`;
  const cols=['#EBBE63','#DDA84A','#F2CC7C'];
  for(let i=0;i<54;i++){const a=r()*6.28,d=r()*46,x=100+Math.cos(a)*d,y=85+Math.sin(a)*d,b=r()*6.28,l=22+r()*24;o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(b)*l).toFixed(1)} ${(Math.sin(b)*l*.6).toFixed(1)} ${(Math.cos(b+1)*l).toFixed(1)} ${(Math.sin(b+1)*l).toFixed(1)}" stroke="${cols[i%3]}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".95"/>`}
  for(let i=0;i<8;i++){const a=r()*6.28,d=r()*44,x=(100+Math.cos(a)*d).toFixed(1),y=(85+Math.sin(a)*d).toFixed(1);o+=`<circle cx="${x}" cy="${y}" r="7" fill="#A03E2D" stroke="#7A2A1E"/><circle cx="${+x-2}" cy="${+y-1}" r="1.3" fill="#E9A38F"/><circle cx="${+x+2}" cy="${+y+2}" r="1.3" fill="#E9A38F"/>`}
  for(let i=0;i<22;i++){const a=r()*6.28,d=r()*52;o+=`<circle cx="${(100+Math.cos(a)*d).toFixed(1)}" cy="${(85+Math.sin(a)*d).toFixed(1)}" r="2.7" fill="#FFD23F"/>`}
  for(let i=0;i<7;i++){const a=r()*6.28,d=r()*46,x=100+Math.cos(a)*d,y=85+Math.sin(a)*d;o+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l9 4" stroke="#5CAE3B" stroke-width="3.4" stroke-linecap="round"/>`}
  for(let i=0;i<6;i++){const a=r()*6.28,d=r()*46;o+=`<rect x="${(100+Math.cos(a)*d).toFixed(1)}" y="${(85+Math.sin(a)*d).toFixed(1)}" width="7" height="4" rx="1.5" fill="#C7452E"/>`}
  return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true">${o}</svg>`;
}
function can(a,k){return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true"><defs><linearGradient id="cg${k}" x1="0" x2="1"><stop offset="0" stop-color="${a.c2}"/><stop offset=".35" stop-color="${a.c1}"/><stop offset=".7" stop-color="${a.c1}"/><stop offset="1" stop-color="${a.c2}"/></linearGradient></defs><ellipse cx="100" cy="153" rx="46" ry="6" fill="#000" opacity=".3" filter="url(#blur)"/><rect x="68" y="30" width="64" height="118" rx="9" fill="url(#cg${k})"/><ellipse cx="100" cy="30" rx="32" ry="6" fill="#D9DDE0"/><ellipse cx="100" cy="30" rx="24" ry="3.6" fill="#B6BBC0"/><ellipse cx="100" cy="148" rx="32" ry="5" fill="${a.c2}"/><path d="M68 98Q100 78 132 98V112Q100 94 68 112Z" fill="#fff" opacity=".9"/><text x="100" y="74" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="19" fill="#fff" letter-spacing="1">${a.lab}</text><rect x="76" y="36" width="7" height="108" rx="3.5" fill="#fff" opacity=".28"/></svg>`}
function bottle(a,k){const h=a.h,top=150-120*h,sh=top+26*h;return `<svg viewBox="0 0 200 170" role="img" aria-hidden="true"><defs><linearGradient id="bg${k}" x1="0" x2="1"><stop offset="0" stop-color="${a.c}"/><stop offset=".4" stop-color="${a.c}" stop-opacity=".78"/><stop offset="1" stop-color="${a.c}"/></linearGradient></defs><ellipse cx="100" cy="154" rx="40" ry="6" fill="#000" opacity=".3" filter="url(#blur)"/><path d="M90 ${top}H110V${sh}Q132 ${sh+8} 132 ${sh+30*h}V146Q132 152 126 152H74Q68 152 68 146V${sh+30*h}Q68 ${sh+8} 90 ${sh}Z" fill="url(#bg${k})" stroke="#fff" stroke-opacity=".25"/><rect x="87" y="${top-9}" width="26" height="11" rx="3" fill="${a.cap}"/><rect x="68" y="${150-58*h-10}" width="64" height="${52*h+10}" fill="${a.cap}" opacity=".92"/><text x="100" y="${150-30*h-2}" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="${a.lab.length>6?12:15}" fill="#fff" letter-spacing=".8">${a.lab}</text><rect x="74" y="${sh+10}" width="6" height="${100*h}" rx="3" fill="#fff" opacity=".3"/></svg>`}
const artCache={};
function artOf(p){if(artCache[p.id])return artCache[p.id];const a=p.art,k=p.id;let s;
  if(a.t==='b')s=burger(a.l,k.length*97+a.l.length*13);else if(a.t==='m')s=sandwich(a.n,5);else if(a.t==='o')s=omelete();else if(a.t==='p')s=pasta();else if(a.t==='can')s=can(a,k);else s=bottle(a,k);
  return artCache[p.id]=s}
const heroBurger=()=>burger(['patty','bacon','egg','cheese','lettuce','tomato'],41);

/* ------------------------------ estado e dados ------------------------------ */
/* ------------------------------ Supabase ------------------------------ */
const SB_URL='https://dvrupqsedmgqpfmoyivm.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR2cnVwcXNlZG1ncXBmbW95aXZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM0NTg1NTYsImV4cCI6MjEwOTAzNDU1Nn0.t3sVs6P1mLmaQy6WEodAeoGxtQmD5eFldzXO2LOzgxo';
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
const S={orders:{},rows:[],settings:{open:true,autoHours:false,hours:null,pausedUntil:null,pix:'',pixType:'cnpj',pixName:'LANCHES DO BOY',pixCity:'BELO HORIZONTE',wa:'',drivers:[],soldOut:{},feeDefault:8,perKm:null,feeMin:null,maxKm:null},photos:{},db:true,drivers:[],user:null};
let rq=0;function emit(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;render()})}
function dbFail(e){const m=(e&&e.message)||'Não foi possível concluir. Tente de novo.';toast(m);console.warn(e)}
const rowToOrder=r=>{const i=S.drivers.findIndex(d=>d.id===r.driver);return{id:r.id,code:r.code,createdAt:Date.parse(r.created_at),status:r.status,driver:i<0?null:i,cid:r.customer_id,customer:r.customer,addr:r.addr,items:r.items,subtotal:+r.subtotal,fee:+r.fee,total:+r.total,pay:r.pay,pixPaid:r.pix_paid,paid:r.paid,history:r.history||[],drvId:r.driver,dlat:r.dest_lat,dlng:r.dest_lng,near:r.near_notified_at?Date.parse(r.near_notified_at):null,dist:r.dist_km,eta:r.eta_min,mode:r.mode||'entrega',grp:r.group_id||null}};
function rebuildOrders(){const m={};S.rows.forEach(r=>{m[r.id]=rowToOrder(r)});S.orders=m;S.settings.drivers=S.drivers.map(d=>d.name)}
async function loadOrders(){if(!S.user){S.rows=[];rebuildOrders();emit();return}
  const{data,error}=await sb.from('orders').select('*').is('hidden_at',null).order('created_at',{ascending:false}).limit(300);
  if(error){console.warn(error);return}S.rows=data;rebuildOrders();emit();syncGeo();loadLoc();alertNewOrders(data);alertDriver();notifyCustomer()}
/* ------------------------------ som de pedido novo ------------------------------ */
let actx=null,seenNew=null;
function unlockAudio(){try{const nw=!actx;actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();if(nw){const b=actx.createBuffer(1,1,22050),src=actx.createBufferSource();src.buffer=b;src.connect(actx.destination);src.start(0)}}catch(e){}}
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true}));
function chime(){unlockAudio();if(!actx)return;
  [0,.55,1.1].forEach(d=>[880,1175].forEach((f,i)=>{const t=actx.currentTime+d+i*.18,o=actx.createOscillator(),g=actx.createGain();
    o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.4);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.42)}))}
let seenDrv=null;
setInterval(()=>{if(isMoto()&&!isLoja()&&!document.hidden)loadOrders()},20000);
function alertDriver(){if(!isMoto()||isLoja()){seenDrv=null;return}const me=S.user&&S.user.id;
  const now=S.rows.filter(r=>r.driver===me&&(r.status==='pronto'||r.status==='rota')).map(r=>r);
  if(seenDrv){const fresh=now.filter(r=>!seenDrv.has(r.id));if(fresh.length){chime();vib([300,120,300,120,300]);
    toast(fresh.length>1?fresh.length+' novas entregas para você!':'Nova entrega para você: pedido #'+fresh[0].code);
    if(cur()!=='motoboy')location.hash='#motoboy'}}
  seenDrv=new Set(now.map(r=>r.id))}
function alertNewOrders(rows){
  if(!isLoja()){seenNew=null;return}
  const now=rows.filter(r=>r.status==='novo').map(r=>r.id);
  if(seenNew){const fresh=now.filter(id=>!seenNew.has(id));if(fresh.length){chime();try{navigator.vibrate&&navigator.vibrate([300,120,300,120,300])}catch(e){}toast(fresh.length>1?fresh.length+' pedidos novos!':'Pedido novo!')}}
  seenNew=new Set(now)}
async function loadStaff(){if(!S.user||!sess){S.drivers=[];rebuildOrders();return}
  const{data}=await sb.from('staff').select('user_id,name,role,active').eq('role','motoboy').eq('active',true).order('created_at');
  S.drivers=(data||[]).map(d=>({id:d.user_id,name:d.name}));
  if(isMoto()){const i=S.drivers.findIndex(d=>d.id===S.user.id);sess.drv=i<0?0:i}
  rebuildOrders()}
function setList(arr,items){arr.length=0;items.forEach(x=>arr.push(x))}
async function loadCatalog(){
  const[p,e,z,st,ph]=await Promise.all([sb.from('products').select('*').order('sort'),sb.from('extras').select('*').order('name'),sb.from('zones').select('*'),sb.from('store_settings').select('id,open,pix,pix_type,pix_name,pix_city,wa,fee_default,store_lat,store_lng,auto_hours,hours,paused_until,fee_per_km,fee_min,max_km').eq('id',1).maybeSingle(),sb.from('photos').select('*')]);
  if(p.data&&p.data.length){setList(MENU,p.data.map(r=>({id:r.id,cat:r.cat,name:r.name,price:+r.price,tag:r.tag||'',opts:r.opts?1:0,extras:r.extras_set||undefined,desc:r.descr||'',promo:!!r.promo,hidden:!!r.hidden})));
    Object.keys(P).forEach(k=>delete P[k]);MENU.forEach(m=>P[m.id]=m);
    const so={};p.data.forEach(r=>{if(r.sold_out)so[r.id]=true});S.settings.soldOut=so}
  if(e.data){const by=k=>e.data.filter(x=>x.set_id===k).map(x=>({id:x.id,n:x.name,p:+x.price}));
    setList(EXTRAS,by('default'));setList(EXTRAS_MAC,by('mac'));setList(EXTRAS_MISTO,by('misto'));setList(EXTRAS_OMELETE,by('omelete'))}
  if(z.data&&z.data.length){setList(BAIRROS,z.data.map(r=>({n:r.bairro,fee:+r.fee,lat:r.lat,lng:r.lng})));Object.keys(BM).forEach(k=>delete BM[k]);BAIRROS.forEach(b=>BM[b.n]=b)}
  if(st.data){S.settings.open=st.data.open;S.settings.pix=st.data.pix||'';S.settings.autoHours=!!st.data.auto_hours;S.settings.hours=st.data.hours||null;S.settings.pausedUntil=st.data.paused_until?Date.parse(st.data.paused_until):null;S.settings.pixType=st.data.pix_type||'cnpj';S.settings.pixName=st.data.pix_name||'LANCHES DO BOY';S.settings.pixCity=st.data.pix_city||'BELO HORIZONTE';S.settings.wa=st.data.wa||'';S.settings.feeDefault=+st.data.fee_default;const nn=x=>x==null?null:+x;S.settings.perKm=nn(st.data.fee_per_km);S.settings.feeMin=nn(st.data.fee_min);S.settings.maxKm=nn(st.data.max_km)}
  if(ph.data){const m={};ph.data.forEach(r=>m[r.product_id]=r.data);S.photos=m}
  emit()}
async function saveOrder(){}
async function removeOrder(){}
async function saveSettings(){emit();const{error}=await sb.from('store_settings').update({open:S.settings.open,auto_hours:S.settings.autoHours,hours:S.settings.hours||DEF_HOURS,paused_until:S.settings.pausedUntil?new Date(S.settings.pausedUntil).toISOString():null,pix:S.settings.pix,pix_type:S.settings.pixType,pix_name:S.settings.pixName,pix_city:S.settings.pixCity,wa:S.settings.wa,fee_default:S.settings.feeDefault,fee_per_km:S.settings.perKm,fee_min:S.settings.feeMin,max_km:S.settings.maxKm}).eq('id',1);if(error)dbFail(error)}
async function savePhoto(id,img){S.photos[id]=img;emit();const{error}=await sb.from('photos').upsert({product_id:id,data:img});if(error)dbFail(error)}
async function savePrice(id){const inp=$('#pr-'+id);if(!inp)return;const v=Math.round(parseFloat(inp.value.replace(/\./g,'').replace(',','.'))*100)/100;
  if(!(v>0&&v<1000)){toast('Preço inválido. Use por exemplo 22,90');return}
  const{error}=await sb.from('products').update({price:v}).eq('id',id);if(error){dbFail(error);return}
  if(P[id])P[id].price=v;inp.blur();toast('Preço de '+(P[id]?P[id].name:'item')+' atualizado para '+money(v));emit()}
async function toggleProd(id,k){const p=P[id];if(!p)return;const v=!p[k];p[k]=v;emit();
  const{error}=await sb.from('products').update({[k]:v}).eq('id',id);if(error){p[k]=!v;emit();dbFail(error);return}
  toast(k==='promo'?(v?p.name+' agora aparece em Promoções':p.name+' saiu das Promoções'):(v?p.name+' não aparece mais para o cliente':p.name+' voltou ao cardápio'))}
async function setSold(id){const v=!S.settings.soldOut[id];const so=Object.assign({},S.settings.soldOut);if(v)so[id]=true;else delete so[id];S.settings.soldOut=so;emit();const{error}=await sb.from('products').update({sold_out:v}).eq('id',id);if(error)dbFail(error)}
async function rpc(fn,args){const{data,error}=await sb.rpc(fn,args);if(error){dbFail(error);return{error}}await loadOrders();return{data}}
function upd(){}
let reloadT=0;function reloadSoon(){clearTimeout(reloadT);reloadT=setTimeout(()=>{loadOrders();loadCatalog();loadLoc();loadStaff().then(()=>{loadOrders()})},350)}
async function refreshRole(){setTimeout(checkPush,300);
  if(!S.user){setSess(null);S.drivers=[];rebuildOrders();emit();return}
  const{data}=await sb.rpc('my_role');
  if(data==='loja'||data==='motoboy'){setSess({role:data,drv:0})}else setSess(null);
  await loadStaff();await loadOrders();renderTeam();emit();setTimeout(custPushSync,800)}
function applyUser(u){S.user=u||null;const m=(u&&u.user_metadata)||{};cust=u?{name:m.name||loginOf(u.email).split('@')[0],phone:m.phone||'',email:u.email}:null;
  if(cust){LS.set('lb_cust',Object.assign({},LS.get('lb_cust',{}),{name:cust.name,phone:cust.phone}))}}
async function initData(){
  const sy=$('#sync');sy.innerHTML='<i></i><span>Ao vivo</span>';
  const{data:{session}}=await sb.auth.getSession();applyUser(session&&session.user);
  sb.auth.onAuthStateChange((ev,ses)=>{applyUser(ses&&ses.user);setTimeout(()=>{refreshRole();emit()},0)});
  await loadCatalog();await refreshRole();
  sb.channel('lb-live').on('postgres_changes',{event:'*',schema:'public'},reloadSoon).subscribe();
  emit();
}
async function renderTeam(){const el=$('#teamList');if(!el||!isLoja())return;
  const[{data},lg]=await Promise.all([sb.from('staff').select('user_id,name,role,active').eq('role','motoboy').eq('active',true).order('created_at'),sb.rpc('staff_logins')]);
  const rows=data||[],LG={};(lg.data||[]).forEach(x=>LG[x.user_id]=x.login);
  el.innerHTML=rows.length?rows.map(d=>`<div class="mrow" style="grid-template-columns:1fr;gap:8px" data-uid="${d.user_id}">
    <div class="mini">Login: <b>${esc(LG[d.user_id]||'—')}</b></div><div style="display:flex;gap:8px;align-items:center"><input class="tm-name" value="${esc(d.name)}" aria-label="Nome do motoboy" style="flex:1;min-width:0;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:11px;padding:9px;font:inherit"><button class="btn sm" data-tm="rename">Salvar nome</button></div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input class="tm-pin" inputmode="numeric" maxlength="6" placeholder="Nova senha" aria-label="Nova senha (4 a 6 números)" style="width:120px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:11px;padding:9px;font:inherit"><button class="btn sm ghost" data-tm="pin">Trocar senha</button><button class="btn sm ghost" data-tm="remove" style="margin-left:auto;color:var(--crit)">Remover</button></div></div>`).join(''):'<div class="mini">Nenhum motoboy ainda.</div>';
  $$('[data-tm]',el).forEach(b=>b.addEventListener('click',async()=>{const row=b.closest('[data-uid]'),uid=row.dataset.uid,k=b.dataset.tm;let r;
    if(k==='rename'){const nm=$('.tm-name',row).value.trim();if(nm.length<2){toast('Informe o nome');return}r=await sb.rpc('rename_staff',{uid,nm})}
    else if(k==='pin'){const pin=$('.tm-pin',row).value.trim();if(!/^\d{4,6}$/.test(pin)){toast('A senha deve ter de 4 a 6 números');return}r=await sb.rpc('set_motoboy_pin',{uid,pin})}
    else{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toque de novo para remover';return}r=await sb.rpc('remove_motoboy',{uid})}
    if(r.error){dbFail(r.error);return}
    toast(k==='rename'?'Nome atualizado':k==='pin'?'Senha trocada':'Motoboy removido');await loadStaff();renderTeam();emit()}))}

/* ------------------------------ rota ------------------------------ */
function hav(a,b){const t=x=>x*Math.PI/180,dl=t(b.lng-a.lng),dp=t(b.lat-a.lat),h=Math.sin(dp/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dl/2)**2;return 2*6371*Math.asin(Math.sqrt(h))}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return h}
function ptOf(o){if(o.dlat!=null)return{lat:o.dlat,lng:o.dlng};const b=BM[o.addr.bairro]||BAIRROS[0],h=hash(o.addr.street+o.addr.number);return{lat:b.lat+((h%1000)/1000-.5)*.006,lng:b.lng+(((h>>10)%1000)/1000-.5)*.006}}
function planRoute(orders){
  const st=orders.map(o=>({o,pt:ptOf(o)}));let rem=st.slice(),path=[],cur=STORE;
  while(rem.length){rem.sort((a,b)=>hav(cur,a.pt)-hav(cur,b.pt));const n=rem.shift();path.push(n);cur=n.pt}
  const len=p=>{let d=0,c=STORE;for(const s of p){d+=hav(c,s.pt);c=s.pt}return d};
  let imp=true,guard=0;while(imp&&guard++<30){imp=false;for(let i=0;i<path.length-1;i++)for(let j=i+1;j<path.length;j++){const np=path.slice(0,i).concat(path.slice(i,j+1).reverse(),path.slice(j+1));if(len(np)<len(path)-1e-6){path=np;imp=true}}}
  let c=STORE,tot=0;path.forEach(s=>{s.km=hav(c,s.pt)*1.35;tot+=s.km;c=s.pt});
  return{stops:path,km:tot,min:Math.round(tot*3.2+path.length*4)};
}
const addrText=o=>`${o.addr.street}, ${o.addr.number} - ${o.addr.bairro}, ${o.addr.city||'Belo Horizonte - MG'}${o.addr.cep?', '+o.addr.cep:''}`;
function mapsLegs(stops){const legs=[];let origin=STORE.addr;for(let i=0;i<stops.length;i+=10){const ch=stops.slice(i,i+10),dest=addrText(ch[ch.length-1].o),wp=ch.slice(0,-1).map(s=>addrText(s.o)).join('|');
  legs.push('https://www.google.com/maps/dir/?api=1&travelmode=driving&origin='+encodeURIComponent(origin)+'&destination='+encodeURIComponent(dest)+(wp?'&waypoints='+encodeURIComponent(wp):''));origin=dest}return legs}
const navLink=o=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(addrText(o));
const waLink=(ph,txt)=>{let d=digits(ph);if(d.length<=11)d='55'+d;return 'https://wa.me/'+d+(txt?'?text='+encodeURIComponent(txt):'')};

/* ------------------------------ navegação ------------------------------ */
const VIEWS=['cliente','cozinha','motoboy','entrar'];
const PORTAL=/^\/hamburgueria\/?$/i.test(location.pathname)?'loja':/^\/motoboy\/?$/i.test(location.pathname)?'moto':'cliente';
const cur=()=>{const h=(location.hash||'').slice(1);return VIEWS.includes(h)?h:(PORTAL==='loja'?'cozinha':PORTAL==='moto'?'motoboy':'cliente')};
let drv=LS.get('lb_driver',null);
const pinLoja=()=>S.settings.pinLoja||'1234';
const pinOf=i=>(S.settings.pins||[])[i]||String(1111*(i+1));
let sess=null;
const setSess=x=>{sess=x};
const isLoja=()=>sess&&sess.role==='loja', isMoto=()=>sess&&sess.role==='motoboy';
const motoMode=()=>PORTAL==='moto'||(isMoto()&&!isLoja());
const allowed=v=>PORTAL==='cliente'?v==='cliente':PORTAL==='moto'?((isMoto()||isLoja())&&(v==='motoboy'||v==='cliente')):isLoja()?v!=='entrar':false;
let wanted=null,loginTab='loja',lastAssigned=-1;
function renderLogin(){
  const dn=S.settings.drivers;
  $('#login').innerHTML=`<div class="card" style="max-width:420px;margin:18px auto 0;display:grid;gap:14px">
   <div><b class="d" style="font-size:26px">Acesso da equipe</b><div class="mini">Área restrita. Clientes fazem pedidos na tela inicial.</div></div>
   <div class="tabs" style="box-shadow:none;grid-template-columns:1fr 1fr"><button type="button" data-lt="loja" aria-selected="${loginTab==='loja'}">Hamburgueria</button><button type="button" data-lt="motoboy" aria-selected="${loginTab==='motoboy'}">Motoboy</button></div>
   <form id="lf" class="f" style="gap:12px" novalidate>
    ${loginTab==='motoboy'?`<div class="f"><label for="lf-d">Seu nome</label><select id="lf-d">${dn.map((n,i)=>`<option value="${i}">${esc(n)}</option>`).join('')}</select></div>`:''}
    <div class="f"><label for="lf-p">Senha</label><input id="lf-p" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Digite a senha"><div class="err" id="lf-e" role="alert"></div></div>
    <button class="btn" type="submit">Entrar</button>
    <button class="btn ghost" type="button" data-go="cliente">Voltar ao cardápio</button>
   </form></div>`;
  $('#lf').addEventListener('submit',e=>{e.preventDefault();const pw=$('#lf-p').value.trim();
    if(loginTab==='loja'){if(pw!==pinLoja()){$('#lf-e').textContent='Senha incorreta.';return}setSess({role:'loja'})}
    else{const i=+$('#lf-d').value;if(pw!==pinOf(i)){$('#lf-e').textContent='Senha incorreta.';return}setSess({role:'motoboy',drv:i})}
    const go=wanted&&allowed(wanted)?wanted:(isLoja()?'cozinha':'motoboy');wanted=null;
    if(location.hash==='#'+go)render();else location.hash='#'+go});
  const lp=$('#lf-p');if(lp)lp.focus({preventScroll:true});
}
function render(){
  let v=cur();
  if(PORTAL==='cliente'&&location.hash==='#entrar'){location.replace('/hamburgueria');return}
  if(PORTAL==='cliente'&&isMoto()){location.replace('/motoboy');return}
  if(!allowed(v)){
    if(PORTAL==='cliente'){v='cliente'}else
    if(PORTAL==='moto'&&(isMoto()||isLoja())){location.hash='#motoboy';return}else
    if(isLoja()){location.hash='#cozinha';return}
    else v='entrar'}
  document.body.dataset.v=v;
  const nav=$('#nav');nav.hidden=!(isLoja()||isMoto())||PORTAL==='cliente';nav.classList.toggle('two',motoMode());document.body.classList.toggle('ro-menu',motoMode());$('#logout').hidden=!sess;{const cb=$('#custbtn');cb.hidden=true;if(cust){cb.textContent='Olá, '+cust.name.split(' ')[0]+' · Sair';cb.dataset.act='clogout'}else{cb.textContent='Entrar';cb.dataset.act='login'}}
  $('#t-cliente').hidden=!(isLoja()||isMoto());$('#t-cozinha').hidden=!isLoja()||motoMode();{const sp=$('#t-cliente span');if(sp)sp.textContent=motoMode()?'Cardápio':'Cliente'}
  VIEWS.forEach(x=>{$('#v-'+x).hidden=x!==v;{const t=$('#t-'+x);if(t)t.setAttribute('aria-selected',x===v)}});
  const os=Object.values(S.orders);
  const nNovo=os.filter(o=>o.status==='novo').length;
  const setB=(id,n)=>{const e=$(id);e.hidden=!n;e.textContent=n};
  setB('#b-cozinha',nNovo);
  if(isMoto())drv=sess.drv;
  const myDrv=(drv==null||!S.settings.drivers[drv])?0:drv;
  setB('#b-motoboy',os.filter(o=>o.driver===myDrv&&(o.status==='pronto'||o.status==='rota')).length);
  const mine=myOrders().filter(o=>o.status!=='entregue'&&o.status!=='cancelado');
  setB('#b-cliente',0);
  if(v==='cliente')renderCliente(mine);else if(v==='cozinha')renderCozinha();else if(v==='motoboy')renderMoto();else renderLogin();
  renderDock(v,mine);renderTabbar(v);
  if(sess)setTimeout(syncGeo,0);
  syncSettings();
  if(trackOpen)renderTrack();
}
window.addEventListener('hashchange',()=>{closeSheet();render();window.scrollTo(0,0)});

/* ------------------------------ cliente ------------------------------ */
let cart=LS.get('lb_cart',[]),filter='',catOn='';
const cartCount=()=>cart.reduce((a,l)=>a+l.qty,0),cartSub=()=>cart.reduce((a,l)=>a+l.total*l.qty,0);
const saveCart=()=>LS.set('lb_cart',cart);
function thumb(p){const u=S.photos[p.id]||PHOTOS[p.id];if(u)return `<img src="${u}" alt="${esc(p.name)}" loading="lazy">`;return `<img class="nophoto" src="${LOGO_SM}" alt="Lanches do Boy">`;}
function renderCliente(){
  const ha=$('#heroArt');if(!ha.firstElementChild)ha.innerHTML=IG_URL?`<a class="seal3d iglink" href="${IG_URL}" target="_blank" rel="noopener" aria-label="Abrir o Instagram da hamburgueria"><img class="seal" src="${LOGO}" alt="Selo Food Truck Lanches do Boy, desde 2014"><span class="shine"></span></a>`:`<div class="seal3d"><img class="seal" src="${LOGO}" alt="Selo Food Truck Lanches do Boy, desde 2014"><span class="shine"></span></div>`;
  renderGroupBar();renderOrderStatus();
  $('#feeMin').textContent=money(Math.min(S.settings.perKm!=null&&S.settings.feeMin!=null?S.settings.feeMin:feeFor(''),...BAIRROS.map(b=>b.fee)));
  const open=storeOpen();const pill=$('#openPill');pill.className='pill'+(open?'':' closed');pill.lastElementChild.textContent=open?'Aberta agora':(storeNext()||'Loja fechada');
  $('#chips').innerHTML=CATS.filter(c=>c==='Promoções'?MENU.some(p=>p.promo&&!p.hidden):MENU.some(p=>p.cat===c&&!p.hidden&&!p.promo)).map(c=>`<button class="chip ${catOn===c?'on':''}" data-act="cat" data-c="${c}">${c}</button>`).join('');
  const f=filter.trim().toLowerCase();
  const list=MENU.filter(p=>!p.hidden&&(!f||(p.name+' '+p.desc).toLowerCase().includes(f)));
  let h='';
  const isPromo=p=>!!p.promo;
  if(!f){const st=list.filter(isPromo);if(st.length)h+=`<div class="sec promo" id="cat-Promoções" style="margin-top:6px"><h2>${I('flame')} Promoções <small>${st.length} ${st.length>1?'ofertas':'oferta'}</small></h2><div class="stars">${st.map(p=>{const out=S.settings.soldOut[p.id];return `<button class="star ${out?'out':''}" data-act="prod" data-id="${p.id}" ${out?'disabled':''}><span class="ribbon">Promoção</span><div class="ph">${thumb(p)}</div><div class="b"><b>${esc(p.name)}</b>${p.tag?`<em>${esc(p.tag)}</em>`:''}<div class="pr">${p.old?`<s>${money(p.old)}</s>`:''}<span>${money(p.price)}</span></div><div class="cta">${out?'Esgotado':'Pedir agora'}</div></div></button>`}).join('')}</div></div>`}
  CATS.forEach(c=>{const it=list.filter(p=>p.cat===c&&(f||!p.promo));if(!it.length)return;if(!f&&c==='Promoções')return;
    h+=`<div class="sec" id="cat-${c}"><h2>${c} <small>${it.length} ${it.length>1?'itens':'item'}</small></h2><div class="gi">${it.map(p=>{const out=S.settings.soldOut[p.id];return `<button class="item ${out?'out':''}" data-act="prod" data-id="${p.id}" ${out?'disabled':''}><div class="t"><h3>${esc(p.name)}${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}</h3><p>${esc(p.desc)}</p><div class="price">${money(p.price)}</div></div><div class="ph">${thumb(p)}${out?'<span class="out-tag">Esgotado</span>':'<span class="add">+</span>'}</div></button>`}).join('')}</div></div>`});
  if(!list.length)h=`<div class="empty">Nenhum produto encontrado para "${esc(filter)}".</div>`;
  $('#menu').innerHTML=h;
}
$('#q').addEventListener('input',e=>{filter=e.target.value;renderCliente()});
function renderDock(v,mine){
  const d=$('#dock'),in_=$('#dockIn');
  if(v!=='cliente'){d.hidden=true;return}
  const act=myOrders().filter(o=>o.status!=='entregue'&&o.status!=='cancelado').length;
  const n=groupActive()?0:cartCount(),gb=groupActive()?groupDockBtn():'';
  if(!n&&!gb){d.hidden=true;return}
  d.hidden=false;
  in_.innerHTML=''+gb+(n?`<button class="btn grow" data-act="cart"><span><span class="cnt">${n}</span>Ver sacola</span><b>${money(cartSub())}</b></button>`:'');
}

/* ------------------------------ sheets ------------------------------ */
let trackOpen=false;
function openSheet(html,onReady){const L=$('#layer');L.innerHTML=`<div class="scrim" data-act="scrim"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;document.body.style.overflow='hidden';trackOpen=false;if(onReady)onReady($('.sheet',L))}
function closeSheet(){if(posOn&&$('#layer .sheet')&&!$('#pos')){openPOS();return}posOn=false;$('#layer').innerHTML='';document.body.style.overflow='';trackOpen=false;setTb('home')}
function openProduct(id){if(motoMode()&&PORTAL!=='cliente')return;
  const p=P[id];let qty=1,note='';const ex=new Set(),rm=new Set();
  const list=EXTRA_SETS[p.extras]||EXTRAS;
  const calc=()=>p.price+[...ex].reduce((a,e)=>a+list.find(x=>x.id===e).p,0);
  const html=`<div class="pstick"><button class="back float" data-act="close" aria-label="Voltar ao cardápio"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button></div><div class="pbig ph">${thumb(p)}</div><div class="hd"><h2>${esc(p.name)}</h2></div>
  <div class="bd"><p style="margin:0;color:var(--muted)">${esc(p.desc)}</p>
  ${(p.opts||p.extras)?`<div class="opts"><h4>Adicionais (opcional)</h4>${list.map(e=>`<label class="opt"><span>${e.n} <span class="mini">+ ${money(e.p)}</span></span><input type="checkbox" data-ex="${e.id}"></label>`).join('')}</div>${p.opts?`<div class="opts"><h4>Retirar</h4>${REMOVE.map(e=>`<label class="opt"><span>Sem ${e}</span><input type="checkbox" data-rm="${e}"></label>`).join('')}</div>`:''}`:''}
  <div class="f"><label for="pn">Observação</label><textarea id="pn" rows="2" placeholder="Ex.: ponto da carne, sem sal..."></textarea></div>
  <div style="display:flex;gap:12px;align-items:center"><div class="stepper"><button data-q="-1" aria-label="Menos">−</button><span id="pq">1</span><button data-q="1" aria-label="Mais">+</button></div><button class="btn grow" id="padd" style="flex:1"><span>Adicionar</span><span id="ptot"></span></button></div></div>`;
  openSheet(html,sh=>{
    const tot=()=>{$('#ptot',sh).textContent=money(calc()*qty)};tot();
    sh.addEventListener('change',e=>{const t=e.target;if(t.dataset.ex){t.checked?ex.add(t.dataset.ex):ex.delete(t.dataset.ex);t.closest('.opt').classList.toggle('on',t.checked)}if(t.dataset.rm){t.checked?rm.add(t.dataset.rm):rm.delete(t.dataset.rm);t.closest('.opt').classList.toggle('on',t.checked)}tot()});
    sh.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(q){qty=Math.max(1,Math.min(20,qty+ +q.dataset.q));$('#pq',sh).textContent=qty;tot()}});
    if(posOn)$('#padd span',sh).textContent='Adicionar ao pedido';else if(groupActive())$('#padd span',sh).textContent='Adicionar ao grupo';
    $('#padd',sh).addEventListener('click',()=>{note=$('#pn',sh).value.trim();
      const exs=[...ex].sort(),rms=[...rm].sort(),key=[id,exs,rms,note].join('|');
      if(posOn){posAdd({pid:id,name:p.name,unit:calc()/qty,qty,extras:exs,xn:exs.map(e=>list.find(x=>x.id===e).n),removed:rms,note});openPOS();return}
      if(groupActive()){groupAdd($('#padd',sh),id,qty,exs,rms,note);return}
      const hit=cart.find(l=>l.key===key);if(hit)hit.qty+=qty;else cart.push({key,pid:id,name:p.name,qty,total:calc(),extras:exs.map(e=>list.find(x=>x.id===e).n),xids:exs,removed:rms,note});
      saveCart();closeSheet();toast('Adicionado à sacola');emit()});
  });
}
function openCart(){
  if(!cart.length){closeSheet();return}
  const html=`<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>Sua sacola</h2></div><div class="bd">
  ${cart.map((l,i)=>`<div class="line"><div><b>${l.qty}× ${esc(l.name)}</b>${l.extras.length?`<small>+ ${esc(l.extras.join(', '))}</small>`:''}${l.removed.length?`<small>sem ${esc(l.removed.join(', '))}</small>`:''}${l.note?`<small>“${esc(l.note)}”</small>`:''}<div class="stepper" style="margin-top:8px"><button data-ci="${i}" data-d="-1" aria-label="Menos">−</button><span>${l.qty}</span><button data-ci="${i}" data-d="1" aria-label="Mais">+</button></div></div><b>${money(l.total*l.qty)}</b></div>`).join('')}
  <div class="sum"><div><span>Subtotal</span><span>${money(cartSub())}</span></div><div class="mini"><span>Na próxima etapa escolha entrega ou retirada no local (sem taxa).</span></div></div>
  <button class="btn" data-act="checkout" ${storeOpen()?'':'disabled'}>${storeOpen()?'Continuar':'Loja fechada no momento'}</button></div>`;
  openSheet(html,sh=>sh.addEventListener('click',e=>{const b=e.target.closest('[data-ci]');if(!b)return;const l=cart[+b.dataset.ci];l.qty+= +b.dataset.d;if(l.qty<1)cart.splice(+b.dataset.ci,1);saveCart();emit();openCart()}));
}
function openCheckout(opts){
  const G=opts&&opts.group&&GRP.data?GRP.data:null;const SUB=()=>G?grpSub(G):cartSub();
  const c=Object.assign({},LS.get('lb_cust',{}),cust||{});
  const html=`<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>${G?'Enviar pedido do grupo':'Finalizar pedido'}</h2></div><form class="bd" id="ck" novalidate>
  <div class="opts"><h4>Como você quer receber?</h4>
   <label class="opt on"><span><b>Entrega</b><small class="mini" style="display:block">O motoboy leva até você</small></span><input type="radio" name="mode" value="entrega" checked></label>
   <label class="opt"><span><b>Retirar no local</b><small class="mini" style="display:block">Sem taxa de entrega · ${esc(STORE.addr.replace(', Brasil',''))}</small></span><input type="radio" name="mode" value="retirada"></label></div>
  <div class="g2"><div class="f w"><label for="ck-name">Seu nome</label><input id="ck-name" autocomplete="name" value="${esc(c.name||'')}"><div class="err" id="e-name"></div></div>
  <div class="f w"><label for="ck-phone">WhatsApp</label><input id="ck-phone" inputmode="tel" autocomplete="tel" placeholder="(31) 99999-9999" maxlength="15" value="${esc(fmtPhone(c.phone||''))}"><div class="err" id="e-phone"></div></div></div>
  <div class="g2" id="addrBox"><div class="f w" style="margin:0"><h4 class="lbl" style="margin:0">Endereço de entrega</h4></div>
  <div class="f w"><label for="ck-cep">CEP</label><input id="ck-cep" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" maxlength="9" value="${esc(fmtCep(c.cep||''))}"><div class="mini" id="cep-st" role="status" aria-live="polite">Digite o CEP para preencher o endereço automaticamente.</div><div class="err" id="e-cep"></div></div>
  <div class="f w"><label for="ck-street">Rua ou avenida</label><input id="ck-street" autocomplete="address-line1" value="${esc(c.street||'')}"><div class="err" id="e-street"></div></div>
  <div class="f"><label for="ck-num">Número</label><input id="ck-num" inputmode="numeric" value="${esc(c.num||'')}"><div class="err" id="e-num"></div></div>
  <div class="f"><label for="ck-bairro">Bairro</label><input id="ck-bairro" autocomplete="address-level3" value="${esc(c.bairro||'')}"><div class="err" id="e-bairro"></div></div>
  <div class="f w"><label for="ck-city">Cidade</label><input id="ck-city" autocomplete="address-level2" value="${esc(c.city||'Belo Horizonte - MG')}"></div>
  <div class="f w"><label for="ck-comp">Complemento ou referência</label><input id="ck-comp" value="${esc(c.comp||'')}" placeholder="Apto, bloco, ponto de referência"></div></div>
  <div class="opts"><h4>Pagamento</h4>
   <label class="opt on"><span>Pix (chave aparece após o pedido)</span><input type="radio" name="pay" value="pix" checked></label>
   <label class="opt"><span id="pl-din">Dinheiro na entrega</span><input type="radio" name="pay" value="dinheiro"></label>
   <label class="opt"><span id="pl-car">Cartão na entrega</span><input type="radio" name="pay" value="cartao"></label></div>
  <div class="f" id="chg" hidden><label for="ck-change">Troco para quanto?</label><input id="ck-change" inputmode="decimal" placeholder="Ex.: 50"></div>
  <div class="sum" id="ck-sum"></div>
  <button class="btn" type="submit" ${storeOpen()?'':'disabled'}>${storeOpen()?'Enviar pedido':'Loja fechada no momento'}</button></form>`;
  openSheet(html,sh=>{
    const pick=()=>{const m=$('[name=mode]:checked',sh);return !!m&&m.value==='retirada'};
    const byKm=()=>S.settings.perKm!=null&&!BAIRROS.some(x=>norm(x.n)===norm($('#ck-bairro',sh).value));
    let Q=null,qT=0;const qKey=()=>['ck-street','ck-num','ck-bairro','ck-city'].map(i=>$('#'+i,sh).value.trim().toLowerCase()).join('|');
    const qFee=km=>Math.max(S.settings.feeMin||0,Math.ceil(km*S.settings.perKm*2)/2);const kmTxt=k=>(Math.round(k*10)/10).toFixed(1).replace('.',',');
    const qNow=()=>Q&&Q.key===qKey()?Q:null;
    const outMsg=q=>`Esse endereço fica a ${kmTxt(q.km)} km da loja pela rua e entregamos até ${kmTxt(S.settings.maxKm)} km. Você pode escolher retirar no local.`;
    const fee=()=>{if(pick())return 0;const q=qNow();return byKm()&&q&&q.km!=null&&!q.out&&!q.busy?qFee(q.km):feeFor($('#ck-bairro',sh).value)};
    const quote=async()=>{if(pick()||!byKm())return null;const k=qKey();if(Q&&Q.key===k)return Q.busy?Q.busy:Q;
      const[st,nu,ba]=['ck-street','ck-num','ck-bairro'].map(i=>$('#'+i,sh).value.trim());if(st.length<3||!nu||ba.length<2){Q=null;return null}
      const job=(async()=>{const r={key:k};
        try{const g=await geocodeAddr({street:st,num:nu,bairro:ba,city:$('#ck-city',sh).value});
          if(g){r.g=g;const j=await fetch('/api/frete?lat='+g.lat.toFixed(5)+'&lng='+g.lng.toFixed(5)).then(x=>x.ok?x.json():null).catch(()=>null);
            if(j&&j.far){r.km=+j.km;r.out=true}else if(j&&j.sig){r.km=+j.km;r.route=j}else{r.km=Math.round(kmBetween(g,storePos)*1.4*100)/100;r.approx=true}
            if(!r.out)r.out=S.settings.maxKm!=null&&r.km>S.settings.maxKm}}catch(e){}
        return r})();
      Q={key:k,busy:job};sum();const r=await job;if(Q&&Q.key===k){Q=r;sum()}return r};
    const qSoon=()=>{clearTimeout(qT);qT=setTimeout(quote,900)};
    const sum=()=>{const q=byKm()?qNow():null,busy=!pick()&&q&&q.busy,out=!pick()&&q&&!q.busy&&q.out;const sb2=$('#ck button[type=submit]',sh);if(sb2&&storeOpen()&&sb2.textContent==='Enviar pedido')sb2.disabled=!!out;
      $('#ck-sum',sh).innerHTML=`<div><span>Subtotal</span><span>${money(SUB())}</span></div><div><span>${pick()?'Retirada no local':'Entrega'+(q&&q.km!=null&&!busy?` (${kmTxt(q.km)} km)`:'')}</span><span>${pick()?'Grátis':busy?'calculando…':out?'fora da área':money(fee())}</span></div>${out?`<div class="mini" role="alert" style="color:var(--bad,#B3261E);display:block;margin:6px 0">${outMsg(q)}</div>`:''}<div class="tot"><span>Total</span><span>${out||busy?'—':money(SUB()+fee())}</span></div>`};sum();
    sh.addEventListener('input',e=>{if(['ck-bairro','ck-street','ck-num','ck-city'].includes(e.target.id)){sum();qSoon()}if(e.target.id==='ck-cep'){const d=digits(e.target.value);if(d.length===8)doCep(d)}});
    let lastCep='';
    const doCep=async d=>{if(d===lastCep)return;lastCep=d;const st=$('#cep-st',sh);st.textContent='Buscando endereço...';
      try{const j=await lookupCep(d);
        if(j.notfound){st.textContent='CEP não encontrado. Confira ou preencha o endereço abaixo.';return}
        if(j.logradouro)$('#ck-street',sh).value=j.logradouro;
        if(j.bairro)$('#ck-bairro',sh).value=j.bairro;
        if(j.localidade)$('#ck-city',sh).value=j.localidade+(j.uf?' - '+j.uf:'');
        st.textContent='Endereço encontrado. Informe o número'+(j.logradouro?'.':' e confira os dados.');sum();$('#ck-num',sh).focus();
      }catch(err){st.textContent='Não foi possível consultar o CEP agora. Preencha o endereço manualmente.'}
    };
    if(digits($('#ck-cep',sh).value).length===8)lastCep=digits($('#ck-cep',sh).value);
    qSoon();
    const applyMode=()=>{const p=pick();$('#addrBox',sh).hidden=p;$('#pl-din',sh).textContent=p?'Dinheiro na retirada':'Dinheiro na entrega';$('#pl-car',sh).textContent=p?'Cartão na retirada':'Cartão na entrega';$$('[name=mode]',sh).forEach(r=>r.closest('.opt').classList.toggle('on',r.checked));sum();qSoon()};
    sh.addEventListener('change',e=>{if(e.target.name==='mode')applyMode();if(e.target.name==='pay'){$$('.opt',sh).forEach(x=>{if(x.querySelector('[name=pay]'))x.classList.toggle('on',x.querySelector('[name=pay]').checked)});$('#chg',sh).hidden=e.target.value!=='dinheiro'}});
    $('#ck',sh).addEventListener('submit',e=>{e.preventDefault();
      const v=id=>$('#'+id,sh).value.trim();let bad=false;const chk=(id,er,ok,msg)=>{$('#'+er,sh).textContent=ok?'':msg;if(!ok)bad=true};
      chk('ck-name','e-name',v('ck-name').length>1,'Informe seu nome.');chk('ck-phone','e-phone',digits(v('ck-phone')).length>=10,'Informe o WhatsApp com DDD.');const PK=pick();chk('ck-street','e-street',PK||v('ck-street').length>2,'Informe a rua.');chk('ck-num','e-num',PK||v('ck-num').length>0,'Informe o número.');chk('ck-bairro','e-bairro',PK||v('ck-bairro').length>1,'Informe o bairro.');chk('ck-cep','e-cep',PK||!v('ck-cep')||digits(v('ck-cep')).length===8,'CEP deve ter 8 números.');
      if(bad)return;
      const pay=$('[name=pay]:checked',sh).value;
      const btn=$('#ck button[type=submit]',sh);btn.disabled=true;btn.textContent='Enviando...';
      const payload={mode:PK?'retirada':'entrega',items:cart.map(l=>({pid:l.pid,qty:l.qty,extras:l.xids||[],removed:l.removed||[],note:l.note||''})),
        customer:{name:v('ck-name'),phone:v('ck-phone')},
        addr:{cep:v('ck-cep'),street:v('ck-street'),number:v('ck-num'),bairro:v('ck-bairro'),city:v('ck-city')||'Belo Horizonte - MG',comp:v('ck-comp')},
        pay:{method:pay,change:pay==='dinheiro'?parseFloat(v('ck-change').replace(',','.'))||0:0}};
      btn.textContent=PK?'Enviando...':'Calculando entrega...';(PK?Promise.resolve(null):byKm()?quote().then(q=>q&&q.out?{__out:q}:q&&q.route?(payload.route=q.route,{lat:+q.route.lat,lng:+q.route.lng}):q&&q.g?q.g:geocodeAddr({street:v('ck-street'),num:v('ck-num'),bairro:v('ck-bairro'),city:v('ck-city')})):geocodeAddr({street:v('ck-street'),num:v('ck-num'),bairro:v('ck-bairro'),city:v('ck-city')})).then(g=>{if(g&&g.__out)return{data:null,error:{message:outMsg(g.__out)}};if(g){payload.addr.lat=g.lat;payload.addr.lng=g.lng}btn.textContent='Enviando...';if(G){delete payload.items;return sb.rpc('group_close',{c:GRP.code,p:payload})}return sb.rpc('create_order',{p:payload})}).then(async({data,error})=>{
        if(error){btn.disabled=false;btn.textContent='Enviar pedido';dbFail(error);return}
        const o=rowToOrder(data);S.orders[o.id]=o;
        if(o.mode!=='retirada')LS.set('lb_cust',{name:o.customer.name,phone:o.customer.phone,cep:o.addr.cep,street:o.addr.street,num:o.addr.number,bairro:o.addr.bairro,city:o.addr.city,comp:o.addr.comp});
        if(G)clearGroup();else{cart=[];saveCart()}closeSheet();openSent(o);loadOrders()});
    });
  });
}
function openWhere(){
  const q=encodeURIComponent(STORE.addr);
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>Como chegar</h2></div><div class="bd"><div><b>Lanches do Boy</b><div class="mini">${esc(STORE.addr)}</div></div>
  <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Abrir no Google Maps</a>
  <a class="btn dark" href="https://waze.com/ul?q=${q}&navigate=yes" target="_blank" rel="noopener">Abrir no Waze</a>
  <button class="btn ghost" data-act="copy" data-t="${esc(STORE.addr)}">Copiar endereço</button></div>`);
}
function openTrack(){openSheet('<div class="hd"><button class="back" data-act="close" aria-label="Voltar"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg><span>Voltar</span></button><h2>Meus pedidos</h2></div><div class="bd" id="trk"></div>');trackOpen=true;renderTrack()}
function renderTrackBase(){
  const t=TRK_T||$('#trk');if(!t)return;
  const my=myOrders();
  if(!my.length){t.innerHTML='<div class="empty">Você ainda não fez pedidos.</div>';return}
  t.innerHTML=my.map(o=>{const PK=isPick(o),stp=PK?['novo','preparo','pronto','entregue']:['novo','preparo','pronto','rota','entregue'],lab=PK?['Recebido','Preparando','Pronto p/ retirar','Retirado']:['Recebido','Preparando','Pronto','A caminho','Entregue'];const i=stp.indexOf(o.status);const can=o.status==='cancelado';
    return `<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b class="d" style="font-size:20px">Pedido #${o.code}</b><span class="pill ${can?'closed':o.status==='entregue'?'':'warn'}">${PK&&o.status==='entregue'?'Retirado':PK&&o.status==='pronto'?'Pronto p/ retirar':STATUS[o.status]}</span></div>
    ${can?'<p class="mini">A hamburgueria não pôde aceitar este pedido. Chame no WhatsApp da loja.</p>':`<div class="steps" style="grid-template-columns:repeat(${lab.length},1fr)">${lab.map((l,k)=>`<div class="${k<=i?'on':''}">${l}</div>`).join('')}</div>`}
    ${can?'':trackExtra(o)}<ul style="margin:8px 0;padding-left:18px">${o.items.map(it=>`<li>${it.qty}× ${esc(it.name)}</li>`).join('')}</ul>
    <div class="sum"><div><span>${PK?'Retirada no local':'Entrega em '+esc(o.addr.bairro)}</span><span>${PK?'Grátis':money(o.fee)}</span></div><div class="tot"><span>Total</span><span>${money(o.total)}</span></div></div>
    ${o.pay.method==='pix'&&!o.pixPaid&&!can?pixBox(o):''}
    ${o.pay.method==='pix'&&o.pixPaid?'<p class="pill" style="margin-top:10px"><i></i>Pix confirmado</p>':''}</div>`}).join('<div style="height:10px"></div>');
}

/* ------------------------------ hamburgueria ------------------------------ */
const COLS=[['novo','Novos'],['preparo','Em preparo'],['pronto','Prontos para sair'],['rota','Em rota']];
function itemsHtml(o){return `<ul>${o.items.map(it=>`<li>${it.qty}× ${esc(it.name)}${it.person?` <span class="who">${esc(it.person)}</span>`:''}${(it.extras&&it.extras.length)||(it.removed&&it.removed.length)||it.note?`<small>${it.extras&&it.extras.length?'+ '+esc(it.extras.join(', '))+' ':''}${it.removed&&it.removed.length?'· sem '+esc(it.removed.join(', '))+' ':''}${it.note?'· “'+esc(it.note)+'”':''}</small>`:''}</li>`).join('')}</ul>`}
function payBadge(o){const m=o.pay.method;if(m==='pix')return o.pixPaid?'<span class="pill">Pix pago</span>':'<span class="pill warn">Pix pendente</span>';if(m==='dinheiro')return `<span class="pill warn">Dinheiro${o.pay.change?' · troco p/ '+money(o.pay.change):''}</span>`;return '<span class="pill warn">Cartão na entrega</span>'}
function orderCard(o){
  const dn=S.settings.drivers;let a='';
  if(o.pay.method==='pix'&&!o.pixPaid&&o.status!=='cancelado')a+=`<button class="btn sm ghost" data-act="pix" data-id="${o.id}">Confirmar Pix recebido</button>`;
  if(o.status==='novo')a+=`<button class="btn sm" data-act="st" data-id="${o.id}" data-s="preparo">Aceitar e preparar</button><button class="btn sm ghost" data-act="st" data-id="${o.id}" data-s="cancelado">Recusar</button>`;
  if(o.status==='preparo')a+=`<button class="btn sm ok" data-act="st" data-id="${o.id}" data-s="pronto">Marcar pronto</button>`;
  if(o.status==='pronto'&&isPick(o))a+=`<button class="btn sm ok" data-act="st" data-id="${o.id}" data-s="entregue">${o.mode==='balcao'?'Entregue ao cliente':'Cliente retirou'}</button>`;
  else if(o.status==='pronto')a+=`<select data-act="assign" data-id="${o.id}" aria-label="Destinar a motoboy"><option value="">Escolha o motoboy</option>${dn.map((n,i)=>`<option value="${i}" ${o.driver===i?'selected':''}>${esc(n||'Motoboy '+(i+1))}</option>`).join('')}</select>`;
  if(o.status==='rota')a+=`<button class="btn sm ok" data-act="st" data-id="${o.id}" data-s="entregue">Confirmar entrega</button>`;
  a+=`${o.customer.phone?`<a class="btn sm ghost" target="_blank" rel="noopener" href="${waLink(o.customer.phone,orderMsg(o))}">Enviar resumo no WhatsApp</a>`:''}<button class="btn sm ghost" data-act="oprint" data-id="${o.id}">${I('printer')} Imprimir</button><button class="btn sm ghost" data-act="odetail" data-id="${o.id}">Ver detalhes</button>`;
  const dr=o.driver!=null&&o.driver!==''?`<span class="pill">${I('moto')} ${esc(dn[o.driver]||'Motoboy')}</span>`:(o.mode==='balcao'?'<span class="pill">'+I('receipt')+' Balcão</span>':isPick(o)?'<span class="pill">'+I('store')+' Retirada no local</span>':o.status==='pronto'?'<span class="pill warn">Sem motoboy</span>':'');
  return `<article class="o ${o.status==='novo'?'new':''}"><div class="h"><b>#${o.code}</b><span class="mini">${hhmm(o.createdAt)} · há ${ago(o.createdAt)}</span></div>
   <div><b>${esc(o.customer.name)}</b> <span class="mini">${o.mode==='balcao'?I('receipt')+' Pedido de balcão':isPick(o)?I('store')+' Vai retirar no local':esc(o.addr.street)+', '+esc(o.addr.number)+' · '+esc(o.addr.bairro)}${o.customer.phone?' · '+esc(fmtPhone(o.customer.phone)):''}</span></div>${itemsHtml(o)}
   <div class="meta"><b style="color:var(--ink)">${money(o.total)}</b>${payBadge(o)}${dr}${o.grp?`<span class="pill">${I('users')} Grupo · ${groupPeople(o).length} pessoas</span>`:''}${o.demo?'<span class="pill closed">exemplo</span>':''}</div><div class="acts">${a}</div></article>`}
function renderCozinha(){
  const os=Object.values(S.orders).sort((a,b)=>a.createdAt-b.createdAt);
  const today=os.filter(o=>new Date(o.createdAt).toDateString()===new Date().toDateString()&&o.status!=='cancelado');
  const rev=today.reduce((a,o)=>a+o.total,0);
  const cozinha=os.filter(o=>o.status==='novo'||o.status==='preparo').length;
  $('#stats').innerHTML=`<div class="stat"><b>${today.length}</b><span>Pedidos hoje</span></div><div class="stat"><b>${money(rev)}</b><span>Vendido hoje</span></div><div class="stat"><b>${cozinha}</b><span>Na cozinha agora</span></div><button class="stat statbtn" data-act="daysum"><b>${I('chart')}</b><span>Resumo do dia</span></button>`;
  renderStoreBar();renderHoursForm();
  const kb=$('#kt-badge');if(kb){const n=os.filter(o=>o.status==='novo').length;kb.hidden=!n;kb.textContent=n}
  const live=os.filter(o=>o.status!=='entregue'&&o.status!=='cancelado');
  let h='';
  if(!os.length)h=`<div class="sample"><b class="d" style="font-size:22px">Nenhum pedido ainda</b><span class="mini">Os pedidos feitos na aba Cliente aparecem aqui na hora.</span></div>`;
  else{h=COLS.map(([s,t])=>{const l=live.filter(o=>o.status===s);return `<section class="col" data-s="${s}"><h3>${t} <span class="badge">${l.length}</span></h3>${l.map(orderCard).join('')||'<div class="mini" style="padding:8px 4px">Nenhum pedido.</div>'}</section>`}).join('');
    h+=finishedHtml(os);
  }
  $('#board').innerHTML=h;
  renderExtrasAdmin();
  const ma=$('#menuAdmin'),ae=document.activeElement;if(ae&&ae.tagName==='INPUT'&&ma.contains(ae))return;
  const am=[...MENU].sort((a,b)=>(b.promo-a.promo));
  ma.innerHTML=`<div class="mini" style="padding:4px 0 8px">${I('flame')} ${MENU.filter(p=>p.promo&&!p.hidden).length} na promoção · ${I('eyeoff')} ${MENU.filter(p=>p.hidden).length} ocultos. Só aparece em Promoções o que estiver marcado "Na promoção".</div>`+am.map(p=>`<div class="mrow${p.hidden?' hid':''}"><div class="ph">${thumb(p)}</div><div><b>${esc(p.name)}</b><span class="mini">${esc(p.cat)}${(S.photos[p.id]||PHOTOS[p.id])?' · com foto':''}</span><div class="pr-ed"><span>R$</span><input inputmode="decimal" id="pr-${p.id}" value="${p.price.toFixed(2).replace('.',',')}" aria-label="Preço de ${esc(p.name)}"><button class="btn sm" data-act="price" data-id="${p.id}">Salvar preço</button></div></div><div class="a"><button class="btn sm ghost" data-act="photo" data-id="${p.id}">Foto</button><button class="btn sm ${S.settings.soldOut[p.id]?'dark':'ghost'}" data-act="sold" data-id="${p.id}">${S.settings.soldOut[p.id]?'Esgotado':'Disponível'}</button><button class="btn sm ${p.promo?'':'ghost'}" data-act="ppromo" data-id="${p.id}">${p.promo?I('flame')+' Na promoção':'Pôr na promoção'}</button><button class="btn sm ghost" data-act="phide" data-id="${p.id}">${p.hidden?I('eyeoff')+' Oculto':'Visível'}</button><button class="btn sm ghost danger" data-act="pdel" data-id="${p.id}">Remover</button></div></div>`).join('');
}
function syncSettings(){const m={'s-pix':S.settings.pix,'s-pixtype':S.settings.pixType,'s-pixname':S.settings.pixName,'s-pixcity':S.settings.pixCity,'s-wa':S.settings.wa,'s-fee':String(S.settings.feeDefault!=null?S.settings.feeDefault:8).replace('.',','),'s-perkm':S.settings.perKm==null?'':String(S.settings.perKm).replace('.',','),'s-feemin':S.settings.feeMin==null?'':String(S.settings.feeMin).replace('.',','),'s-maxkm':S.settings.maxKm==null?'':String(S.settings.maxKm).replace('.',',')};for(const k in m){const e=$('#'+k);if(e&&document.activeElement!==e&&e.value!==(m[k]||''))e.value=m[k]||''}pixCheck()}
['s-pix','s-pixtype','s-pixname','s-pixcity','s-wa','s-fee','s-perkm','s-feemin','s-maxkm'].forEach(id=>$('#'+id).addEventListener('change',e=>{const v=e.target.value.trim();if(id==='s-perkm'||id==='s-feemin'||id==='s-maxkm'){const n=parseFloat(v.replace(',','.'));S.settings[{'s-perkm':'perKm','s-feemin':'feeMin','s-maxkm':'maxKm'}[id]]=v===''?null:(isFinite(n)&&n>=0?n:null)}else if(id==='s-fee'){const n=parseFloat(v.replace(',','.'));S.settings.feeDefault=isFinite(n)&&n>=0?n:8}else if(id==='s-pix')S.settings.pix=v;else if(id==='s-pixtype')S.settings.pixType=v;else if(id==='s-pixname')S.settings.pixName=v||'LANCHES DO BOY';else if(id==='s-pixcity')S.settings.pixCity=v||'BELO HORIZONTE';else S.settings.wa=v;saveSettings()}));
document.addEventListener('click',e=>{const k=e.target.closest('[data-k]');if(!k)return;const d=document.getElementById(k.dataset.k);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}});
$('#invF').addEventListener('submit',async e=>{e.preventDefault();const nm=$('#inv-name').value.trim(),pin=$('#inv-pin').value.trim();
  if(nm.length<2||!/^\d{4,6}$/.test(pin)){toast('Informe o nome e uma senha de 4 a 6 números');return}
  const{error}=await sb.rpc('add_motoboy',{nm,pin});if(error){dbFail(error);return}
  $('#inv-name').value='';$('#inv-pin').value='';toast('Motoboy cadastrado. O login dele aparece na lista abaixo.');await loadStaff();renderTeam();emit()});
function bindDrv(){const s=$('#drvSel');if(s)s.addEventListener('change',e=>{drv=+e.target.value;LS.set('lb_driver',drv);render()})}

/* ------------------------------ eventos ------------------------------ */
document.addEventListener('click',e=>{
  const lt=e.target.closest('[data-lt]');if(lt){loginTab=lt.dataset.lt;renderLogin();return}
  const g=e.target.closest('[data-go]');if(g){location.hash='#'+g.dataset.go;return}
  const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,id=b.dataset.id;
  if(a==='scrim'){if(e.target===b)closeSheet();return}
  if(a==='close')closeSheet();
  else if(a==='cat'){catOn=b.dataset.c;filter='';$('#q').value='';renderCliente();const t=document.getElementById('cat-'+catOn);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
  else if(a==='prod')openProduct(id);else if(a==='cart')openCart();else if(a==='checkout'){cust?openCheckout():openLogin('checkout')}else if(a==='login')openLogin();else if(a==='clogout'){sb.auth.signOut().then(()=>{toast('Você saiu');render()})}else if(a==='track')openTrack();else if(a==='where')openWhere();
  else if(a==='copy')copy(b.dataset.t);else if(a==='logout'){sb.auth.signOut().then(()=>{setSess(null);if(PORTAL==='cliente'){location.hash='#cliente'}render()})}
  else if(a==='st'){const ns=b.dataset.s,o0=S.orders[id];if(ns==='preparo'&&o0&&o0.status==='novo'&&LS.get('lb_autoprint',false))printOrder(o0);rpc('set_status',{oid:id,ns})}
  else if(a==='pix')rpc('confirm_pix',{oid:id});
  else if(a==='toggleOpen'){S.settings.open=!S.settings.open;if(S.settings.open)S.settings.pausedUntil=null;saveSettings();emit()}
  else if(a==='pause'){S.settings.pausedUntil=Date.now()+30*60000;saveSettings();emit();toast('Pedidos pausados por 30 minutos')}
  else if(a==='resume'){S.settings.pausedUntil=null;saveSettings();emit();toast('Pedidos retomados')}
  else if(a==='pos')openPOS();
  else if(a==='daysum')openDaySummary();
  
  
  else if(a==='photo'){photoFor=id;$('#photoIn').click()}
  else if(a==='sold')setSold(id);
  else if(a==='price')savePrice(id);
  else if(a==='ppromo'||a==='phide')toggleProd(id,a==='ppromo'?'promo':'hidden');
  else if(a==='geoon'){geoState='off';startGeo(true);renderMoto()}
  else if(a==='pdel')removeProduct(b,id);
  else if(a==='odetail')openOrderDetail(id);
  else if(a==='oprint'){const o=S.orders[id];if(o)printOrder(o)}
  else if(a==='ohide')hideOrder(b,id);
  else if(a==='ohideall')hideAllFinished(b);
  else if(a==='gcreate'){cust?createGroup():openLogin('group')}
  else if(a==='gopen')openGroup();
  else if(a==='gshare')shareGroup();
  else if(a==='gcopy')copy(groupLink());
  else if(a==='grm')groupRemove(b.dataset.item);
  else if(a==='gclose')openCheckout({group:true});
  else if(a==='gcancel')cancelGroup(b);
  else if(a==='gleave')leaveGroup();
  else if(a==='gname')askGroupName();
  else if(a==='start'){startGeo(true);Promise.all(Object.values(S.orders).filter(o=>o.driver===drv&&o.status==='pronto').map(o=>sb.rpc('set_status',{oid:o.id,ns:'rota'}))).then(()=>{loadOrders();toast('Boa entrega!')})}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.act==='assign'){const v=t.value===''?null:+t.value;rpc('assign_driver',{oid:t.dataset.id,drv:v==null?null:S.drivers[v].id}).then(r=>{if(!r.error&&v!=null)toast('Pedido destinado a '+S.settings.drivers[v])})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
setInterval(()=>{if(cur()==='cozinha'&&!document.hidden&&!$('#layer').children.length)renderCozinha()},60000);
(function(){const l=$('.logo');l.textContent='';l.style.background=`url(${LOGO_SM}) center/cover`;l.style.boxShadow='none';
  if(IG_URL){l.setAttribute('role','link');l.setAttribute('tabindex','0');l.setAttribute('aria-label','Abrir o Instagram da hamburgueria');l.title='Instagram';l.style.cursor='pointer';
    const go=()=>window.open(IG_URL,'_blank','noopener');l.addEventListener('click',go);l.addEventListener('keydown',e=>{if(e.key==='Enter')go()})}})();
/* ------------------------------ login (Supabase Auth) ------------------------------ */
const BACKSVG='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
const LDOM='lanchesdoboy.com',CDOM='cliente.'+LDOM;
const normLogin=v=>String(v||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'');
const loginEmail=(v,staff)=>{const l=normLogin(v);return l.includes('@')?l:l+'@'+(staff?LDOM:CDOM)};
const loginOf=e=>String(e||'').replace(/@(cliente\.)?lanchesdoboy\.com$/i,'');
const LOGIN_RX=/^[a-z0-9._-]{3,30}$/,LOGIN_RESERVED=/^(admin|loja|motoboy\d*|root|suporte)$/;
async function signUpNoMail(login,pw,meta){
  try{const rs=await fetch(SB_URL+'/functions/v1/signup',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY},body:JSON.stringify({login,password:pw,name:meta.name,phone:meta.phone,captcha:tsToken})});tsReset();
    const j=await rs.json().catch(()=>({}));
    if(!rs.ok)return{error:{message:j.error||'Não foi possível criar a conta.'}};
    return sb.auth.signInWithPassword({email:loginEmail(login),password:pw})
  }catch(x){return{error:{message:'Sem conexão. Verifique a internet e tente de novo.'}}}
}
let authMode='in';
function openLogin(next){
  const up=authMode==='up',c=LS.get('lb_cust',{});
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>${up?'Criar conta':(next==='checkout'?'Entre para pedir':'Entrar')}</h2></div>
  <form class="bd" id="cl" novalidate>
  <div class="tabs" style="box-shadow:none;grid-template-columns:1fr 1fr"><button type="button" data-am="in" aria-selected="${!up}">Já tenho conta</button><button type="button" data-am="up" aria-selected="${up}">Criar conta</button></div>
  ${up?`<div class="f"><label for="cl-name">Seu nome</label><input id="cl-name" autocomplete="name" value="${esc(c.name||'')}"></div>
  <div class="f"><label for="cl-phone">WhatsApp</label><input id="cl-phone" inputmode="tel" autocomplete="tel" maxlength="15" placeholder="(31) 99999-9999" value="${esc(fmtPhone(c.phone||''))}"></div>`:''}
  <div class="f"><label for="cl-login">Login</label><input id="cl-login" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="${up?'Crie um login, ex.: ana.souza':'Seu login'}" maxlength="40"></div>
  <div class="f"><label for="cl-pw">Senha</label><input id="cl-pw" type="password" autocomplete="${up?'new-password':'current-password'}" placeholder="${up?'Mínimo 6 caracteres':''}"><div class="err" id="cl-err" role="alert"></div></div>
  ${up&&TS_SITE?'<div id="cl-ts" class="tsbox"></div>':''}
  <button class="btn" type="submit">${up?'Criar conta e continuar':'Entrar'}</button>
  ${up?'<p class="mini" style="margin:0;text-align:center">Ao criar a conta você concorda com a <a href="/privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.</p>':''}</form>`,sh=>{
    if(up&&TS_SITE)tsMount($('#cl-ts',sh));
    const ph=$('#cl-phone',sh);if(ph)ph.addEventListener('input',e=>{e.target.value=fmtPhone(e.target.value)});
    $$('[data-am]',sh).forEach(b=>b.addEventListener('click',()=>{authMode=b.dataset.am;openLogin(next)}));
    $('#cl',sh).addEventListener('submit',async e=>{e.preventDefault();const err=$('#cl-err',sh),btn=$('#cl button[type=submit]',sh);
      const lg=normLogin($('#cl-login',sh).value),pw=$('#cl-pw',sh).value;err.textContent='';
      if(!lg.includes('@')&&!LOGIN_RX.test(lg)){err.textContent='O login deve ter de 3 a 30 letras ou números, sem espaços (pode usar ponto, hífen ou _).';return}
      if(up&&(lg.includes('@')||LOGIN_RESERVED.test(lg))){err.textContent='Este login não pode ser usado. Escolha outro.';return}
      if(pw.length<6){err.textContent='A senha precisa ter ao menos 6 caracteres.';return}
      btn.disabled=true;let r;
      if(up){const n=$('#cl-name',sh).value.trim(),p=$('#cl-phone',sh).value.trim();
        if(n.length<2||digits(p).length<10){err.textContent='Informe seu nome e o WhatsApp com DDD.';btn.disabled=false;return}
        if(TS_SITE&&!tsToken){err.textContent='Confirme que você não é um robô.';btn.disabled=false;return}
        r=await signUpNoMail(lg,pw,{name:n,phone:p});
        if(!r.error&&!r.data.session){err.style.color='var(--ok)';err.textContent='Conta criada! Entre com seu login e senha.';btn.disabled=false;return}}
      else r=await sb.auth.signInWithPassword({email:loginEmail(lg),password:pw});
      if(r.error){err.textContent=r.error.message==='Invalid login credentials'?'Login ou senha incorretos.':r.error.message;btn.disabled=false;return}
      applyUser(r.data.user);closeSheet();toast('Olá, '+cust.name.split(' ')[0]+'!');render();if(next==='checkout')openCheckout();else if(next==='group')createGroup()});
    const f=$('#cl-name',sh)||$('#cl-login',sh);f.focus({preventScroll:true})});
}
let staffMode='in',staffWho=PORTAL==='moto'?'moto':'loja',motoList=null;
function renderLogin(){
  if(PORTAL==='moto'){renderMotoLogin();return}
  const up=false;
  $('#login').innerHTML=`<div class="card" style="max-width:420px;margin:18px auto 0;display:grid;gap:14px">
   <div><b class="d" style="font-size:26px">Acesso da hamburgueria</b><div class="mini">Área exclusiva do dono e da equipe da loja.</div></div>
   ${S.user&&!sess?`<div class="card" style="background:var(--warn-soft);border-color:transparent"><b>${esc(loginOf(S.user.email))}</b><div class="mini">Este login não tem acesso à hamburgueria.</div><button class="btn sm ghost" data-act="clogout" style="margin-top:8px">Sair desta conta</button></div>`:''}
   <form id="lf" class="f" style="gap:12px" novalidate>
    <div class="f"><label for="lf-m">Login</label><input id="lf-m" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="admin"></div>
    <div class="f"><label for="lf-p">Senha</label><input id="lf-p" type="password" autocomplete="${up?'new-password':'current-password'}" placeholder="${up?'Mínimo 6 caracteres':''}"><div class="err" id="lf-e" role="alert"></div></div>
    <button class="btn" type="submit">Entrar</button>
   </form></div>`;
  $('#lf').addEventListener('submit',async e=>{e.preventDefault();const err=$('#lf-e'),btn=$('#lf button[type=submit]'),em=loginEmail($('#lf-m').value,true),pw=$('#lf-p').value;err.textContent='';err.style.color='';
    if(normLogin($('#lf-m').value).length<3||pw.length<6){err.textContent='Informe o login e a senha.';return}
    btn.disabled=true;let r;
    if(up){r=await signUpNoMail(em,pw,{name:em.split('@')[0],phone:''});
      if(!r.error&&!r.data.session){err.style.color='var(--ok)';err.textContent='Conta criada! Entre com seu login e senha.';btn.disabled=false;return}}
    else r=await sb.auth.signInWithPassword({email:em,password:pw});
    if(r.error){err.textContent=r.error.message==='Invalid login credentials'?'Login ou senha incorretos.':r.error.message;btn.disabled=false;return}
    applyUser(r.data.user);
    const cl=await sb.rpc('claim_staff');
    if(!cl.data){S.user=r.data.user;setSess(null);renderLogin();btn.disabled=false;return}
    await refreshRole();
    if(!isLoja()){await sb.auth.signOut();setSess(null);S.user=null;err.textContent='Este acesso não é da hamburgueria.';btn.disabled=false;return}
    if(location.hash==='#cozinha')render();else location.hash='#cozinha'});
  const lp=$('#lf-m');if(lp)lp.focus({preventScroll:true});
}
async function renderMotoLogin(){
  const box=$('#login');
  box.innerHTML=`<div class="card" style="max-width:420px;margin:18px auto 0;display:grid;gap:14px">
   <div><b class="d" style="font-size:26px">Acesso do motoboy</b><div class="mini">Entre com o login e a senha que a hamburgueria te passou.</div></div>
   <form id="mf" class="f" style="gap:12px" novalidate>
    <div class="f"><label for="mf-n">Login</label><input id="mf-n" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="username" placeholder="ex.: motoboy1"></div>
    <div class="f"><label for="mf-p">Senha</label><input id="mf-p" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password"><div class="err" id="mf-e" role="alert"></div></div>
    <button class="btn" type="submit">Entrar</button>
   </form></div>`;
  $('#mf').addEventListener('submit',async e=>{e.preventDefault();const err=$('#mf-e'),btn=$('#mf button[type=submit]');err.textContent='';
    const login=$('#mf-n').value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,''),pw=$('#mf-p').value.trim();
    if(!/^motoboy\d+$/.test(login)){err.textContent='Login inválido. Use por exemplo: motoboy1';return}
    if(!/^\d{4,6}$/.test(pw)){err.textContent='Digite a senha (4 a 6 números).';return}
    btn.disabled=true;const r=await sb.auth.signInWithPassword({email:login+'@'+LDOM,password:'boy-'+pw});
    if(r.error){err.textContent=r.error.message==='Invalid login credentials'?'Login ou senha incorretos.':r.error.message;btn.disabled=false;return}
    applyUser(r.data.user);await refreshRole();
    if(!isMoto()){err.textContent='Este motoboy não está ativo. Fale com a hamburgueria.';await sb.auth.signOut();btn.disabled=false;return}
    if(location.hash==='#motoboy')render();else location.hash='#motoboy'});
  $('#mf-n').focus({preventScroll:true});
}
document.addEventListener('click',e=>{const lt=e.target.closest('[data-lt]');if(lt)e.stopImmediatePropagation()},true);

window.addEventListener('unhandledrejection',e=>{$$('button[type=submit]').forEach(b=>b.disabled=false);const m=(e.reason&&e.reason.message)||String(e.reason);['cl-err','lf-e'].forEach(i=>{const x=document.getElementById(i);if(x)x.textContent='Erro: '+m});});
/* foto do produto */
let photoFor=null;
$('#photoIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f||!photoFor)return;
  try{const url=URL.createObjectURL(f),img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});
    const s=Math.min(1,560/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
    await savePhoto(photoFor,c.toDataURL('image/jpeg',.78));toast('Foto atualizada')}catch(err){toast('Não foi possível ler essa imagem')}});

/* ------------------------------ motoboy ------------------------------ */
function renderMoto(){
  if(isMoto())drv=sess.drv;
  const dn=S.settings.drivers;if(drv==null||drv>=dn.length)drv=0;
  const mine=Object.values(S.orders).filter(o=>o.driver===drv&&(o.status==='pronto'||o.status==='rota'));
  const plan=planRoute(mine),legs=mapsLegs(plan.stops),waiting=mine.filter(o=>o.status==='pronto').length;
  let h=geoBanner()+`<div class="card" style="margin-top:6px;display:grid;gap:12px">${isLoja()?`${PORTAL==='moto'?'<div class="mini" style="margin:-2px 0 2px">Você está com o login da hamburgueria. Para entrar como motoboy, toque em <b>Sair</b> e use o login dele.</div>':''}<div class="f"><label for="drvSel">Vendo a tela do motoboy</label><select id="drvSel">${dn.map((n,i)=>`<option value="${i}" ${i===drv?'selected':''}>${esc(n)}</option>`).join('')}</select></div>`:`<div><span class="mini">Olá,</span> <b>${esc(dn[drv])}</b></div>`}
   <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><b class="d" style="font-size:26px">${mine.length} ${mine.length===1?'entrega':'entregas'}</b><div class="mini">${mine.length?`Rota de ${plan.km.toFixed(1).replace('.',',')} km · cerca de ${plan.min} min`:'Aguardando a hamburgueria destinar pedidos'}</div></div></div>
   ${mine.length?`<div style="display:flex;gap:8px;flex-wrap:wrap">${waiting?`<button class="btn" data-act="start" style="flex:1">Sair para entrega (${waiting})</button>`:''}${legs.map((u,i)=>`<a class="btn ${waiting?'ghost':''}" style="flex:1" href="${u}" target="_blank" rel="noopener">Abrir rota no Google Maps${legs.length>1?' · trecho '+(i+1):''}</a>`).join('')}</div>`:''}</div>`;
  if(!mine.length){h+=`<div class="empty" style="margin-top:12px">Nenhuma entrega na fila. Quando a hamburgueria destinar um pedido para você, ele aparece aqui com a rota.</div>`;$('#moto').innerHTML=h;bindDrv();return}
  /* mapa esquemático */
  const pts=[{lat:STORE.lat,lng:STORE.lng}].concat(plan.stops.map(s=>s.pt));const la=pts.map(p=>p.lat),lo=pts.map(p=>p.lng);
  const mnA=Math.min(...la),mxA=Math.max(...la),mnO=Math.min(...lo),mxO=Math.max(...lo),W=400,Hh=230,pad=34;
  const X=p=>pad+((p.lng-mnO)/((mxO-mnO)||1))*(W-2*pad),Y=p=>pad+((mxA-p.lat)/((mxA-mnA)||1))*(Hh-2*pad);
  let svg=`<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Mapa esquemático da rota">`;
  for(let i=1;i<8;i++)svg+=`<path d="M0 ${i*Hh/8}H${W}" stroke="var(--line)" stroke-width="1"/><path d="M${i*W/8} 0V${Hh}" stroke="var(--line)" stroke-width="1"/>`;
  const line=[pts[0]].concat(plan.stops.map(s=>s.pt)).map((p,i)=>(i?'L':'M')+X(p).toFixed(1)+' '+Y(p).toFixed(1)).join('');
  svg+=`<path d="${line}" fill="none" stroke="var(--brand)" stroke-width="3.5" stroke-dasharray="2 7" stroke-linecap="round"/>`;
  svg+=`<g transform="translate(${X(pts[0]).toFixed(1)} ${Y(pts[0]).toFixed(1)})"><circle r="15" fill="var(--ink)"/><text y="5" text-anchor="middle" font-size="14" fill="var(--bg)" font-family="Anton,Impact,sans-serif">LB</text></g>`;
  plan.stops.forEach((s,i)=>{svg+=`<g transform="translate(${X(s.pt).toFixed(1)} ${Y(s.pt).toFixed(1)})"><circle r="14" fill="${s.o.status==='rota'?'var(--brand)':'var(--ink)'}" stroke="var(--surface)" stroke-width="3"/><text y="5.5" text-anchor="middle" font-size="15" fill="#fff" font-family="Anton,Impact,sans-serif">${i+1}</text></g>`});
  svg+='</svg>';
  h+=`<div class="mapbox" style="margin-top:12px">${svg}</div><p class="mini" style="margin:6px 2px 0">Ordem calculada pela menor distância entre os bairros. O desenho é esquemático. Para navegar, use os botões do Google Maps.</p>`;
  h+=plan.stops.map((s,i)=>{const o=s.o;const pay=o.pay.method==='pix'?(o.pixPaid?'Pix já pago, não cobrar':'Pix pendente, confirme com a loja antes de entregar'):o.pay.method==='dinheiro'?`Cobrar ${money(o.total)} em dinheiro${o.pay.change?' · troco para '+money(o.pay.change)+' (devolver '+money(Math.max(0,o.pay.change-o.total))+')':''}`:`Cobrar ${money(o.total)} na máquina de cartão`;
    return `<article class="stop"><div class="n">${i+1}</div><div style="min-width:0"><h3>${esc(o.customer.name)} <span class="mini">#${o.code}</span></h3><div>${esc(o.addr.street)}, ${esc(o.addr.number)} · ${esc(o.addr.bairro)}</div>${o.addr.comp?`<div class="mini">${esc(o.addr.comp)}</div>`:''}
     <div class="mini" style="margin-top:4px">${o.items.map(it=>it.qty+'× '+esc(it.name)).join(', ')} · ${s.km.toFixed(1).replace('.',',')} km do trecho anterior</div><div class="pill ${o.pay.method==='pix'&&o.pixPaid?'':'warn'}" style="margin-top:8px;white-space:normal">${pay}</div>
     <div class="acts"><a class="btn sm" href="${navLink(o)}" target="_blank" rel="noopener">Navegar</a><a class="btn sm ghost" href="${waLink(o.customer.phone,'Olá, '+o.customer.name+'! Aqui é o motoboy do Lanches do Boy, estou a caminho com o seu pedido #'+o.code+'.')}" target="_blank" rel="noopener">WhatsApp</a><button class="btn sm ghost" data-act="copy" data-t="${esc(addrText(o))}">Copiar endereço</button>${o.status==='rota'?`<button class="btn sm ok" data-act="st" data-id="${o.id}" data-s="entregue">Entregue</button>`:''}</div></div></article>`}).join('');
  $('#moto').innerHTML=h;bindDrv();
}

/* ------------------------------ finalizados ------------------------------ */
const isPick=o=>o.mode==='retirada'||o.mode==='balcao';
const isToday=t=>!!t&&new Date(t).toDateString()===new Date().toDateString();
const doneAt=o=>{const h=(o.history||[]).filter(x=>x.s===o.status).pop();return h?h.t:o.createdAt};
function groupPeople(o){const m=new Map();(o.items||[]).forEach(it=>{if(!it.person)return;m.set(it.person,(m.get(it.person)||0)+it.unit*it.qty)});return [...m].map(([person,sub])=>({person,sub}))}
function finishedHtml(os){
  const done=os.filter(o=>o.status==='entregue'||o.status==='cancelado').sort((a,b)=>doneAt(b)-doneAt(a));
  if(!done.length)return '';
  const td=done.filter(o=>isToday(doneAt(o))),old=done.length-td.length;
  return `<section class="col fin" style="grid-column:1/-1"><h3>Finalizados <span class="badge" style="margin-left:0">${done.length}</span><button class="btn sm ghost danger" data-act="ohideall" style="margin-left:auto">Excluir todos</button></h3>
   <div class="mini" style="padding:0 4px">${td.length} hoje${old?` · ${old} de dias anteriores`:''}. Toque em um pedido para conferir.</div>
   <div class="fingrid">${done.slice(0,60).map(o=>`<article class="o fin-o"><button class="fin-open" data-act="odetail" data-id="${o.id}" aria-label="Ver pedido #${o.code}"><div class="h"><b>#${o.code}</b><span class="pill ${o.status==='cancelado'?'closed':''}">${o.status==='entregue'&&isPick(o)?'Retirado':STATUS[o.status]}</span></div>
     <div class="mini">${esc(o.customer.name)} · ${isPick(o)?'Retirada':esc(o.addr.bairro)} · ${hhmm(doneAt(o))}${isToday(doneAt(o))?'':' · '+new Date(doneAt(o)).toLocaleDateString('pt-BR')}</div>
     <div class="fin-row"><b>${money(o.total)}</b><span class="mini">${o.items.reduce((a,it)=>a+it.qty,0)} itens${o.grp?' · '+I('users')+' grupo':''}</span></div></button>
     <button class="btn sm ghost danger" data-act="ohide" data-id="${o.id}">Excluir</button></article>`).join('')}</div></section>`}
function confirmTap(b,txt){if(b.dataset.ok)return true;b.dataset.ok=1;const old=b.textContent;b.textContent=txt||'Toque de novo para confirmar';b.classList.add('confirm');setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=old;b.classList.remove('confirm')}},4000);return false}
async function hideOrder(b,id){if(!confirmTap(b,'Confirmar exclusão'))return;const{error}=await sb.rpc('order_hide',{oid:id});if(error){dbFail(error);return}delete S.orders[id];S.rows=S.rows.filter(r=>r.id!==id);closeSheetIfOrder(id);toast('Pedido excluído');emit()}
async function hideAllFinished(b){if(!confirmTap(b,'Toque de novo para excluir todos'))return;const{data,error}=await sb.rpc('orders_hide_finished');if(error){dbFail(error);return}toast((data||0)+' pedidos finalizados excluídos');await loadOrders()}
function closeSheetIfOrder(id){const d=$('#odet');if(d&&d.dataset.id===id)closeSheet()}
function openOrderDetail(id){const o=S.orders[id];if(!o)return;
  const dn=S.settings.drivers,PK=isPick(o),fin=o.status==='entregue'||o.status==='cancelado';
  const tl=(o.history||[]).map(x=>`<li><b>${x.s==='entregue'&&PK?'Retirado':STATUS[x.s]||x.s}</b><span class="mini">${new Date(x.t).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</span></li>`).join('');
  const ppl=groupPeople(o),fs=ppl.length?o.fee/ppl.length:0;
  openSheet(`<div class="hd" id="odet" data-id="${o.id}"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Pedido #${o.code}</h2><span class="pill ${o.status==='cancelado'?'closed':fin?'':'warn'}">${PK&&o.status==='entregue'?'Retirado':STATUS[o.status]}</span></div>
  <div class="bd">
   <div class="card dgrid"><div><div class="lbl">Cliente</div><b>${esc(o.customer.name)}</b><div class="mini">${esc(fmtPhone(o.customer.phone))}</div></div>
    <div><div class="lbl">${PK?'Retirada':'Entrega'}</div>${PK?'<b>'+I('store')+' Retirada no local</b>':`<b>${esc(o.addr.street)}, ${esc(o.addr.number)}</b><div class="mini">${esc(o.addr.bairro)}${o.addr.comp?' · '+esc(o.addr.comp):''}${o.addr.cep?' · CEP '+esc(o.addr.cep):''}</div>`}</div>
    <div><div class="lbl">Pagamento</div>${payBadge(o)}</div>
    ${!PK&&o.driver!=null?`<div><div class="lbl">Motoboy</div><b>${I('moto')} ${esc(dn[o.driver]||'Motoboy')}</b></div>`:''}</div>
   <div><div class="lbl">Itens${ppl.length?' · '+I('users')+' pedido em grupo':''}</div>${itemsHtml(o)}</div>
   ${ppl.length>1?`<div><div class="lbl">Quanto cada um paga</div>${ppl.map(p=>`<div class="line" style="padding:8px 0"><span>${esc(p.person)}</span><b>${money(p.sub+fs)}</b></div>`).join('')}</div>`:''}
   <div class="sum"><div><span>Subtotal</span><span>${money(o.subtotal)}</span></div><div><span>${PK?'Retirada':'Taxa de entrega'}</span><span>${PK?'Grátis':money(o.fee)}</span></div><div class="tot"><span>Total</span><span>${money(o.total)}</span></div></div>
   <div><div class="lbl">Linha do tempo</div><ul class="tl">${tl}</ul></div>
   <button class="btn dark" data-act="oprint" data-id="${o.id}">${I('printer')} Imprimir cupom</button>
   <a class="btn ok" target="_blank" rel="noopener" href="${waLink(o.customer.phone,orderMsg(o))}">Enviar resumo no WhatsApp</a>
   ${fin?`<button class="btn ghost danger" data-act="ohide" data-id="${o.id}">Excluir pedido</button>`:''}
  </div>`)}

/* ------------------------------ cardápio: novo item ------------------------------ */
const slug=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30)||'item';
function renderNewItemForm(){const f=$('#niF');if(!f||f.dataset.ready)return;f.dataset.ready=1;
  $('#ni-cat').innerHTML=CATS.map(c=>`<option>${c}</option>`).join('');$('#ni-cat').value='Lanches';
  f.addEventListener('submit',async e=>{e.preventDefault();const btn=$('button[type=submit]',f),err=$('#ni-e');err.textContent='';
    const name=$('#ni-name').value.trim(),cat=$('#ni-cat').value,desc=$('#ni-desc').value.trim(),opts=$('#ni-opts').checked;
    const price=Math.round(parseFloat($('#ni-price').value.replace(/\./g,'').replace(',','.'))*100)/100;
    if(name.length<2){err.textContent='Informe o nome do item.';return}
    if(!(price>0&&price<1000)){err.textContent='Informe um preço válido, por exemplo 24,90.';return}
    if(MENU.some(p=>p.name.toLowerCase()===name.toLowerCase())){err.textContent='Já existe um item com esse nome.';return}
    btn.disabled=true;const id=slug(name)+'-'+Math.random().toString(36).slice(2,6);
    const sort=MENU.length?Math.max(...MENU.map((p,i)=>p.sort!=null?p.sort:i))+1:0;
    const promo=!!($('#ni-promo')&&$('#ni-promo').checked)||cat==='Promoções';const{error}=await sb.from('products').insert({id,cat,name,price,descr:desc,opts,sold_out:false,sort,promo});
    btn.disabled=false;if(error){dbFail(error);return}
    f.reset();$('#ni-cat').value='Lanches';toast(name+' adicionado ao cardápio');await loadCatalog();
    const r=$('#pr-'+id);if(r)r.closest('.mrow').scrollIntoView({behavior:'smooth',block:'center'})});
}
async function removeProduct(b,id){const p=P[id];if(!confirmTap(b,'Confirmar'))return;
  const{error}=await sb.from('products').delete().eq('id',id);if(error){dbFail(error);return}
  toast((p?p.name:'Item')+' removido do cardápio');await loadCatalog()}

/* ------------------------------ pedido em grupo ------------------------------ */
const GRP={code:null,person:'',tokens:{},data:null,sig:''};
(function(){const g=LS.get('lb_grp',null);if(g&&g.code){GRP.code=g.code;GRP.person=g.person||'';GRP.tokens=g.tokens||{}}})();
const saveGrp=()=>LS.set('lb_grp',GRP.code?{code:GRP.code,person:GRP.person,tokens:GRP.tokens}:null);
const custView=()=>!sess||PORTAL==='cliente';
const groupActive=()=>!!(custView()&&GRP.code&&GRP.data&&GRP.data.status==='aberto'&&GRP.person);
const groupLink=()=>location.origin+'/#grupo/'+GRP.code;
const grpSub=g=>(g.items||[]).reduce((a,it)=>a+(+it.total),0);
function clearGroup(){GRP.code=null;GRP.person='';GRP.tokens={};GRP.data=null;GRP.sig='';saveGrp();emit()}
async function refreshGroup(){if(!GRP.code)return;const{data,error}=await sb.rpc('group_get',{c:GRP.code});if(error)return;
  if(!data){toast('Este pedido em grupo não existe mais');clearGroup();return}
  const prev=GRP.data;GRP.data=data;const sig=JSON.stringify(data);const changed=sig!==GRP.sig;GRP.sig=sig;
  if(data.status!=='aberto'&&!data.is_owner){const m=data.status==='fechado'?`${data.owner_name} enviou o pedido em grupo${data.order_code?' (#'+data.order_code+')':''}. Bom apetite!`:data.status==='cancelado'?`${data.owner_name} cancelou o pedido em grupo.`:'Este pedido em grupo expirou.';
    if(!prev||prev.status==='aberto')toast(m);clearGroup();if($('#grp'))closeSheet();return}
  if(data.status!=='aberto'&&data.is_owner&&data.status!=='fechado'){toast(data.status==='expirado'?'Seu pedido em grupo expirou.':'Pedido em grupo cancelado.');clearGroup();if($('#grp'))closeSheet();return}
  if(changed){emit();if($('#grp'))renderGroupSheet()}}
setInterval(()=>{if(GRP.code&&document.visibilityState==='visible')refreshGroup()},4000);
async function createGroup(){if(!cust){openLogin('group');return}
  if(groupActive()){openGroup();return}
  const{data,error}=await sb.rpc('group_create',{nm:cust.name});if(error){dbFail(error);return}
  GRP.code=data;GRP.person=cust.name;GRP.tokens={};GRP.data=null;GRP.sig='';saveGrp();await refreshGroup();
  openGroup();toast('Grupo criado! Agora compartilhe o link com a turma')}
async function joinGroup(code){
  const{data,error}=await sb.rpc('group_get',{c:code});
  if(error||!data){toast('Link de pedido em grupo inválido');return}
  if(data.status!=='aberto'){openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Pedido em grupo</h2></div><div class="bd"><div class="empty">${data.status==='fechado'?`${esc(data.owner_name)} já enviou este pedido${data.order_code?' (#'+data.order_code+')':''}.`:data.status==='cancelado'?'Este pedido em grupo foi cancelado.':'Este pedido em grupo expirou.'}</div><button class="btn" data-act="close">Ver o cardápio</button></div>`);return}
  if(GRP.code!==code){GRP.code=code;GRP.tokens={};GRP.person=''}
  GRP.data=data;GRP.sig=JSON.stringify(data);saveGrp();
  if(!GRP.person){if(data.is_owner&&cust)GRP.person=cust.name;else{askGroupName();return}}
  saveGrp();emit();openGroup()}
function askGroupName(){const d=GRP.data;if(!d)return;
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Pedido em grupo</h2></div>
  <form class="bd" id="gnF" novalidate><div class="card gcard"><div class="gicon">${I('users')}</div><div><b>${esc(d.owner_name)} te chamou para um pedido em grupo</b><div class="mini">Cada um escolhe o seu lanche e ${esc(d.owner_name.split(' ')[0])} envia tudo junto, numa entrega só.</div></div></div>
  <div class="f"><label for="gn">Seu nome</label><input id="gn" maxlength="30" autocomplete="given-name" value="${esc(GRP.person||(cust?cust.name:''))}" placeholder="Como os amigos te chamam"><div class="err" id="gn-e"></div></div>
  <button class="btn" type="submit">Entrar no grupo e escolher meu lanche</button></form>`,sh=>{
    const i=$('#gn',sh);i.focus();
    $('#gnF',sh).addEventListener('submit',e=>{e.preventDefault();const v=i.value.trim();if(v.length<2){$('#gn-e',sh).textContent='Informe seu nome.';return}
      GRP.person=v;saveGrp();closeSheet();emit();toast('Escolha seus lanches e toque em "Adicionar ao grupo"')})})}
function groupDockBtn(){const d=GRP.data,n=(d.items||[]).reduce((a,it)=>a+it.qty,0);
  return `<button class="btn grow gbtn" data-act="gopen"><span><span class="cnt">${n}</span>${I('users')} Grupo de ${esc(d.owner_name.split(' ')[0])}</span><b>${money(grpSub(d))}</b></button>`}
function renderGroupBar(){const el=$('#grpBar');if(!el)return;if(!custView()){el.innerHTML='';return}
  if(groupActive()){const d=GRP.data,ppl=new Set(d.items.map(it=>it.person)).size;
    el.innerHTML=`<div class="gbar on"><div class="gicon">${I('users')}</div><div style="min-width:0;flex:1"><b>Você está no pedido em grupo de ${esc(d.owner_name.split(' ')[0])}</b><div class="mini">${ppl} ${ppl===1?'pessoa':'pessoas'} · ${d.items.length} ${d.items.length===1?'item':'itens'} · entrando como ${esc(GRP.person)}</div></div><button class="btn sm" data-act="gopen">Ver grupo</button></div>`}
  else el.innerHTML='';if(0)el.innerHTML=`<button class="gbar" data-act="gcreate"><div class="gicon">${I('users')}</div><div style="min-width:0;flex:1;text-align:left"><b>Pedido em grupo</b><div class="mini">Junte a turma: cada um escolhe o seu e vem tudo numa entrega só.</div></div><span class="go">Criar<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></button>`}
function openGroup(){if(!GRP.data){refreshGroup().then(()=>{if(GRP.data)openGroup()});return}
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar ao cardápio">${BACKSVG}<span>Cardápio</span></button><h2>Pedido em grupo</h2></div><div class="bd" id="grp"></div>`);renderGroupSheet()}
function renderGroupSheet(){const el=$('#grp');if(!el||!GRP.data)return;const d=GRP.data,own=!!d.is_owner;
  const by=new Map();d.items.forEach(it=>{if(!by.has(it.person))by.set(it.person,[]);by.get(it.person).push(it)});
  const people=[...by];const total=grpSub(d),exp=hhmm(Date.parse(d.expires_at));
  el.innerHTML=`<div class="card gcard"><div class="gicon">${I('users')}</div><div style="min-width:0"><b>Grupo de ${esc(d.owner_name)}</b><div class="mini">Código ${esc(d.code)} · aberto até ${exp} · você: ${esc(GRP.person)} <button class="linkbtn" data-act="gname">trocar</button></div></div></div>
   <div class="gshare"><button class="btn ok" data-act="gshare">Chamar a turma no WhatsApp</button><button class="btn ghost" data-act="gcopy">Copiar link</button></div>
   ${people.length?people.map(([p,its])=>{const sub=its.reduce((a,it)=>a+(+it.total),0);return `<div class="gperson"><div class="gph"><b>${I('user')} ${esc(p)}${p===GRP.person?' <span class="mini">(você)</span>':''}</b><b>${money(sub)}</b></div>
     ${its.map(it=>{const can=own||GRP.tokens[it.id];return `<div class="gitem${it.ok?'':' bad'}"><div style="min-width:0"><span>${it.qty}× ${esc(it.name)}</span>${(it.extras&&it.extras.length)||(it.removed&&it.removed.length)||it.note?`<small>${it.extras.length?'+ '+esc(it.extras.join(', '))+' ':''}${it.removed.length?'· sem '+esc(it.removed.join(', '))+' ':''}${it.note?'· “'+esc(it.note)+'”':''}</small>`:''}${it.ok?'':'<small class="err">Indisponível no momento</small>'}</div><span class="gtot">${money(+it.total)}</span>${can?`<button class="x" data-act="grm" data-item="${it.id}" aria-label="Remover ${esc(it.name)}">×</button>`:''}</div>`}).join('')}</div>`}).join(''):`<div class="empty">Ninguém escolheu ainda. Toque em "Cardápio", escolha seu lanche e use "Adicionar ao grupo".</div>`}
   <div class="sum"><div><span>${people.length} ${people.length===1?'pessoa':'pessoas'} · ${(n=>n+(n===1?' item':' itens'))(d.items.reduce((a,it)=>a+it.qty,0))}</span><span>${money(total)}</span></div><div class="mini">A taxa de entrega é calculada no envio e dividida igualmente entre todos.</div><div class="tot"><span>Subtotal</span><span>${money(total)}</span></div></div>
   <button class="btn ghost" data-act="close">+ Adicionar mais lanches</button>
   ${own?`<button class="btn" data-act="gclose" ${d.items.length&&storeOpen()&&d.items.every(it=>it.ok)?'':'disabled'}>${!storeOpen()?'Loja fechada no momento':d.items.every(it=>it.ok)?'Fechar e enviar pedido':'Remova os itens indisponíveis'}</button><button class="btn ghost danger" data-act="gcancel">Cancelar pedido em grupo</button>`:`<div class="mini" style="text-align:center">${esc(d.owner_name.split(' ')[0])} envia o pedido quando todos tiverem escolhido.</div><button class="btn ghost" data-act="gleave">Sair do grupo</button>`}`}
async function groupAdd(btn,pid,qty,exs,rms,note){btn.disabled=true;
  const{data,error}=await sb.rpc('group_add',{c:GRP.code,person:GRP.person,pid,qty,extras:exs,removed:rms,note});
  btn.disabled=false;if(error){dbFail(error);return}
  GRP.tokens[data.id]=data.token;saveGrp();closeSheet();toast('Adicionado ao grupo');await refreshGroup()}
async function groupRemove(item){const{error}=await sb.rpc('group_remove',{c:GRP.code,item,tok:GRP.tokens[item]||''});if(error){dbFail(error);return}
  delete GRP.tokens[item];saveGrp();await refreshGroup();renderGroupSheet()}
function shareGroup(){const d=GRP.data;const msg=`Bora pedir Lanches do Boy juntos? Entra no meu pedido em grupo, escolhe o seu lanche que eu envio tudo numa entrega só:\n${groupLink()}`;
  if(navigator.share){navigator.share({title:'Pedido em grupo · Lanches do Boy',text:msg}).catch(()=>{})}else window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener')}
async function cancelGroup(b){if(!confirmTap(b,'Toque de novo para cancelar o grupo'))return;const{error}=await sb.rpc('group_cancel',{c:GRP.code});if(error){dbFail(error);return}clearGroup();closeSheet();toast('Pedido em grupo cancelado')}
function leaveGroup(){clearGroup();closeSheet();toast('Você saiu do pedido em grupo')}
function checkGroupHash(){const m=(location.hash||'').match(/^#grupo\/([A-Za-z0-9]{5,10})$/);if(!m)return false;
  history.replaceState(null,'',location.pathname+location.search+'#cliente');joinGroup(m[1].toUpperCase());return true}
window.addEventListener('hashchange',()=>{checkGroupHash()});
/* cabeçalho some ao rolar para baixo e volta ao rolar para cima */
(function(){const top=$('#chrome');let last=window.scrollY,tk=false;
  window.addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=window.scrollY;
    if(y>last+6&&y>80)top.classList.add('hide');else if(y<last-6||y<=80)top.classList.remove('hide');last=y;tk=false})},{passive:true});
  window.addEventListener('hashchange',()=>top.classList.remove('hide'))})();

/* ------------------------------ Pix: QR Code e Copia e Cola (padrão BR Code do Banco Central) ------------------------------ */
const PIX_RX={cpf:/^\d{11}$/,cnpj:/^\d{14}$/,telefone:/^\+55\d{10,11}$/,email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,aleatoria:/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/};
function pixKey(){const k=(S.settings.pix||'').trim(),t=S.settings.pixType||'cnpj';
  if(t==='cpf'||t==='cnpj')return digits(k);
  if(t==='telefone'){let d=digits(k);if(d.length>=12&&d.startsWith('55'))d=d.slice(2);return '+55'+d}
  return k.toLowerCase()}
const pixValid=()=>{const t=S.settings.pixType||'cnpj',k=pixKey();return !!S.settings.pix&&!!PIX_RX[t]&&PIX_RX[t].test(k)};
const tlv=(id,v)=>id+String(v.length).padStart(2,'0')+v;
const pixClean=(s,n)=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9 ]/g,'').replace(/\s+/g,' ').trim().toUpperCase().slice(0,n);
function crc16(str){let c=0xFFFF;for(let i=0;i<str.length;i++){c^=str.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')}
function pixPayload(amount,txid){if(!pixValid())return '';
  const p=tlv('00','01')+tlv('26',tlv('00','br.gov.bcb.pix')+tlv('01',pixKey()))+tlv('52','0000')+tlv('53','986')+(amount>0?tlv('54',(+amount).toFixed(2)):'')+tlv('58','BR')
    +tlv('59',pixClean(S.settings.pixName,25)||'LOJA')+tlv('60',pixClean(S.settings.pixCity,15)||'BRASIL')+tlv('62',tlv('05',(String(txid||'').replace(/[^A-Za-z0-9]/g,'').slice(0,25))||'***'))+'6304';
  return p+crc16(p)}
function pixBox(o){const code=pixPayload(o.total,'LB'+o.code);
  if(!code)return `<div class="pixbox"><div class="lbl">Pagamento por Pix</div><div class="mini">A loja vai te enviar os dados do Pix pelo WhatsApp.</div></div>`;
  return `<div class="pixbox"><div class="pixhd"><span class="pixlogo">PIX</span><div><b>Pague ${money(o.total)} com Pix</b><div class="mini">Para ${esc(pixClean(S.settings.pixName,25))} · pedido #${o.code}</div></div></div>
   <button class="btn ok" data-act="copy" data-t="${esc(code)}">Copiar código Pix (Copia e Cola)</button>
   <div class="mini" style="text-align:center">No app do seu banco, escolha <b>Pix Copia e Cola</b> e cole o código. O valor já vem preenchido.</div>
   <div class="pixqr" data-code="${esc(code)}" aria-label="QR Code Pix de ${money(o.total)}"></div>
   <div class="mini" style="text-align:center">Ou escaneie o QR Code em outro celular. Depois de pagar, a loja confirma o recebimento.</div></div>`}
let qrP=null;function loadQR(){if(window.qrcode)return Promise.resolve();return qrP||(qrP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='vendor/qrcode.js';sc.onload=res;sc.onerror=()=>{qrP=null;rej()};document.head.appendChild(sc)}))}
async function renderPixQRs(){const els=$$('.pixqr[data-code]').filter(e=>!e.dataset.done);if(!els.length)return;
  try{await loadQR()}catch(e){els.forEach(x=>x.textContent='');return}
  els.forEach(el=>{try{const q=qrcode(0,'M');q.addData(el.dataset.code);q.make();el.innerHTML=`<img src="${q.createDataURL(6,2)}" alt="QR Code Pix" width="220" height="220">`;el.dataset.done=1}catch(e){el.textContent=''}})}
function pixCheck(){const m=$('#s-pixmsg');if(!m)return;
  if(!S.settings.pix){m.className='mini';m.textContent='Cadastre a chave Pix para o app gerar o QR Code e o Copia e Cola de cada pedido.';$('#s-pixprev').innerHTML='';return}
  if(!pixValid()){m.className='mini err';m.textContent={cpf:'CPF deve ter 11 números.',cnpj:'CNPJ deve ter 14 números.',telefone:'Telefone com DDD, ex.: (31) 99999-9999.',email:'E-mail inválido.',aleatoria:'Chave aleatória tem 36 caracteres, ex.: 123e4567-e89b-12d3-a456-426614174000.'}[S.settings.pixType]||'Chave inválida.';$('#s-pixprev').innerHTML='';return}
  m.className='mini ok-t';m.textContent='Chave válida. Os clientes que escolherem Pix recebem o QR Code e o Copia e Cola com o valor exato do pedido. Teste abaixo pagando R$ 1,00.';
  const c=pixPayload(1,'TESTE');$('#s-pixprev').innerHTML=`<div class="pixqr" data-code="${esc(c)}"></div><button class="btn sm ghost" type="button" data-act="copy" data-t="${esc(c)}">Copiar código de teste (R$ 1,00)</button>`;renderPixQRs()}

/* ------------------------------ status do pedido na tela do cliente ------------------------------ */
function etaFor(o){const loc=o.drvId&&S.loc[o.drvId];
  if(o.status==='rota'&&loc&&o.dlat!=null)return Math.max(3,Math.round(3+kmBetween(loc,{lat:o.dlat,lng:o.dlng})*1.35/22*60));
  if(o.eta)return Math.max(isPick(o)?3:5,Math.round(o.eta-(Date.now()-o.createdAt)/60000));return null}
function statusInfo(o){const PK=isPick(o),m=etaFor(o);
  const steps=PK?['novo','preparo','pronto']:['novo','preparo','pronto','rota'];
  const lab={novo:'Recebido',preparo:'Em preparo',pronto:PK?'Pronto p/ retirar':'Pronto',rota:'Saiu para entrega'}[o.status]||STATUS[o.status];
  const msg={novo:'Aguardando a hamburgueria aceitar.',
    preparo:'Seu pedido está sendo preparado.'+(m?` ${PK?'Pronto':'Chega'} em ~${m} min.`:''),
    pronto:PK?'Seu pedido está pronto! Pode vir retirar.':'Pronto! Aguardando o motoboy sair.',
    rota:o.near?I('moto')+' <b>O motoboy está chegando!</b> Fique de olho no portão.':I('moto')+' O motoboy está a caminho'+(m?`, chega em ~${m} min`:'')+'. Toque para ver no mapa.'}[o.status]||'';
  return{steps,idx:steps.indexOf(o.status),lab,msg}}
function renderOrderStatus(){const el=$('#ordStatus');if(!el)return;
  const act=myOrders().filter(o=>!['entregue','cancelado'].includes(o.status)).sort((a,b)=>b.createdAt-a.createdAt).slice(0,3);
  if(!act.length||!custView()){el.innerHTML='';return}
  el.innerHTML=act.map(o=>{const i=statusInfo(o);return `<button class="ostat s-${o.status}" data-act="track" aria-label="Acompanhar pedido #${o.code}: ${esc(i.lab)}">
    <div class="ostat-h"><span class="ostat-dot"></span><b>Pedido #${o.code}</b><span class="ostat-lab">${esc(i.lab)}</span></div>
    <div class="osteps" style="grid-template-columns:repeat(${i.steps.length},1fr)">${i.steps.map((x,k)=>`<i class="${k<=i.idx?'on':''}${k===i.idx?' cur':''}"></i>`).join('')}</div>
    <div class="ostat-f"><span>${i.msg}</span><span class="go">${o.status==='rota'?'Ver no mapa':'Acompanhar'}<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span></div></button>`}).join('')+(act.some(o=>!isPick(o))?custPushBox():'')}
let lastSt=null;
function notifyCustomer(){if(!custView())return;const mine=myOrders(),now={};mine.forEach(o=>now[o.id]=o.status);
  if(lastSt){mine.forEach(o=>{const p=lastSt[o.id];if(!p||p===o.status)return;const PK=isPick(o);
    const m={preparo:'Seu pedido #'+o.code+' está sendo preparado',pronto:PK?'Pedido #'+o.code+' pronto! Pode vir retirar':'Pedido #'+o.code+' pronto, o motoboy já vai sair',rota:'Pedido #'+o.code+' saiu para entrega',entregue:PK?'Pedido #'+o.code+' retirado. Bom apetite!':'Pedido #'+o.code+' entregue. Bom apetite!',cancelado:'Pedido #'+o.code+' foi cancelado pela loja'}[o.status];
    if(m){toast(m);vib([120,60,120])}})}
  mine.forEach(o=>{if(o.status!=='rota'||!o.near)return;const seen=LS.get('lb_near',[]);if(seen.includes(o.id))return;
    LS.set('lb_near',seen.concat(o.id).slice(-20));arrivingAlert(o)});
  lastSt=now}
const vib=p=>{try{if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(p)}catch(e){}};
function arrivingAlert(o){unlockAudio();chime();vib([400,150,400,150,400]);
  const d=document.createElement('div');d.className='arriving';d.setAttribute('role','alert');
  d.innerHTML=`${I('moto')}<div><b>Seu pedido está chegando!</b><span>Pedido #${o.code}: o motoboy está a poucos minutos. Fique de olho no portão.</span></div><button class="x" aria-label="Fechar">×</button>`;
  d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),15000)}
/* aviso de chegada por notificação (cliente) */
const custPushOn=()=>pushOK()&&Notification.permission==='granted';
function custPushBox(){if(!S.user||sess)return '';
  if(custPushOn())return `<div class="cpush ok">${I('bell')}<span>Você vai receber um aviso quando o motoboy estiver chegando.</span></div>`;
  if(!pushOK()){if(isIOS()&&!standalone())return `<div class="cpush">${I('bell')}<span><b>Quer ser avisado quando o motoboy estiver chegando?</b> No iPhone, toque em Compartilhar e depois em <b>Adicionar à Tela de Início</b>. Abra o app pelo ícone novo e ative o aviso.</span></div>`;return ''}
  if(Notification.permission==='denied')return `<div class="cpush">${I('belloff')}<span>Avisos bloqueados. Para ser avisado quando o motoboy estiver chegando, libere as notificações nos ajustes do celular.</span></div>`;
  return `<div class="cpush">${I('bell')}<span><b>Avise-me quando o motoboy estiver chegando</b>Mandamos uma notificação no seu celular.</span><button class="btn sm" data-act="cpush">Ativar</button></div>`}
async function subscribePush(){const reg=await navigator.serviceWorker.register('/sw.js');let sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUB)});
  const j=sub.toJSON();const{error}=await sb.rpc('push_subscribe',{ep:j.endpoint,k:j.keys.p256dh,a:j.keys.auth,ua:navigator.userAgent.slice(0,200)});if(error)throw error}
async function enableCustPush(btn){if(!pushOK()){toast('Este navegador não recebe notificações');return}
  btn.disabled=true;const perm=await Notification.requestPermission();
  if(perm!=='granted'){btn.disabled=false;toast('Sem permissão, o aviso aparece só com o app aberto');render();return}
  try{await subscribePush();toast('Pronto! Vamos avisar quando o motoboy estiver chegando')}catch(e){console.warn(e);toast('Não foi possível ativar agora. Tente de novo.')}
  btn.disabled=false;render();if($('#sentPush'))$('#sentPush').innerHTML=custPushBox()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=cpush]');if(b){e.stopPropagation();enableCustPush(b)}},true);
async function custPushSync(){if(!S.user||sess||!custPushOn())return;try{await subscribePush()}catch(e){}}
setInterval(()=>{if(custView()&&cur()==='cliente'&&$('#ordStatus')&&$('#ordStatus').children.length){if(myOrders().some(o=>o.status==='rota')){loadLoc();loadOrders()}renderOrderStatus()}},15000);

/* ------------------------------ acréscimos: editar preço, adicionar e remover ------------------------------ */
const XSETS=[['default','Lanches',()=>EXTRAS],['mac','Macarrão',()=>EXTRAS_MAC],['misto','Misto',()=>EXTRAS_MISTO],['omelete','Omelete',()=>EXTRAS_OMELETE]];
let xSet='default';
function xUsedBy(k){return MENU.filter(p=>k==='default'?(p.opts&&!p.extras):p.extras===k).map(p=>p.name)}
function renderExtrasAdmin(){const box=$('#xAdmin');if(!box||!isLoja())return;const ae=document.activeElement;if(ae&&ae.tagName==='INPUT'&&box.contains(ae))return;
  const cur_=XSETS.find(x=>x[0]===xSet)||XSETS[0],list=cur_[2](),used=xUsedBy(xSet);
  box.innerHTML=`<div class="chips" role="tablist" aria-label="Grupo de acréscimos">${XSETS.map(([k,n,f])=>`<button class="chip ${k===xSet?'on':''}" data-xset="${k}" role="tab" aria-selected="${k===xSet}">${n} <span class="mini">(${f().length})</span></button>`).join('')}</div>
   <div class="mini">${used.length?'Aparecem em: '+esc(used.slice(0,6).join(', '))+(used.length>6?` e mais ${used.length-6}`:''):'Nenhum item do cardápio usa este grupo no momento.'}</div>
   ${list.length?list.map(x=>`<div class="xrow" data-xid="${esc(x.id)}"><b>${esc(x.n)}</b><div class="pr-ed"><span>R$</span><input inputmode="decimal" class="x-price" value="${x.p.toFixed(2).replace('.',',')}" aria-label="Preço de ${esc(x.n)}"><button class="btn sm" data-xact="save">Salvar</button><button class="btn sm ghost danger" data-xact="del">Remover</button></div></div>`).join(''):'<div class="empty">Nenhum acréscimo neste grupo.</div>'}
   <form class="xnew" id="xF" novalidate><b>Novo acréscimo em ${esc(cur_[1])}</b><div class="xnew-row"><input id="x-name" maxlength="40" placeholder="Nome (ex.: Cheddar)" aria-label="Nome do acréscimo"><input id="x-price" inputmode="decimal" placeholder="Preço" aria-label="Preço do acréscimo"><button class="btn sm" type="submit">Adicionar</button></div><div class="err" id="x-e" role="alert"></div></form>`;
  $$('[data-xset]',box).forEach(b=>b.addEventListener('click',()=>{xSet=b.dataset.xset;renderExtrasAdmin()}));
  $$('[data-xact]',box).forEach(b=>b.addEventListener('click',async()=>{const row=b.closest('[data-xid]'),id=row.dataset.xid,x=list.find(y=>y.id===id);
    if(b.dataset.xact==='save'){const v=parsePrice($('.x-price',row).value);if(!(v>=0&&v<500)){toast('Preço inválido. Use por exemplo 4,50');return}
      const{error}=await sb.from('extras').update({price:v}).eq('set_id',xSet).eq('id',id);if(error){dbFail(error);return}
      $('.x-price',row).blur();toast(x.n+': '+money(v));await loadCatalog()}
    else{if(!confirmTap(b,'Confirmar'))return;const{error}=await sb.from('extras').delete().eq('set_id',xSet).eq('id',id);if(error){dbFail(error);return}
      toast(x.n+' removido');await loadCatalog()}}));
  $('#xF',box).addEventListener('submit',async e=>{e.preventDefault();const err=$('#x-e',box),nm=$('#x-name',box).value.trim(),v=parsePrice($('#x-price',box).value);err.textContent='';
    if(nm.length<2){err.textContent='Informe o nome do acréscimo.';return}
    if(!(v>=0&&v<500)){err.textContent='Informe um preço válido, por exemplo 4,50 (ou 0 para grátis).';return}
    if(list.some(y=>y.n.toLowerCase()===nm.toLowerCase())){err.textContent='Esse acréscimo já existe neste grupo.';return}
    let id=slug(nm);if(list.some(y=>y.id===id))id+='-'+Math.random().toString(36).slice(2,5);
    const{error}=await sb.from('extras').insert({set_id:xSet,id,name:nm,price:v});if(error){dbFail(error);return}
    toast(nm+' adicionado aos acréscimos');await loadCatalog()})}
function parsePrice(t){t=String(t||'').trim();if(!t)return NaN;return Math.round(parseFloat(t.replace(/\./g,'').replace(',','.'))*100)/100}

/* ------------------------------ barra inferior do cliente e categorias fixas ------------------------------ */
let tbOn='home';
function setTb(k){tbOn=k;$$('#tabbar [data-tb]').forEach(b=>{const on=b.dataset.tb===k;b.classList.toggle('on',on);b.setAttribute('aria-current',on?'page':'false')})}
function renderTabbar(v){const tb=$('#tabbar');if(!tb)return;const show=v==='cliente'&&custView();tb.hidden=!show;document.body.classList.toggle('has-tabbar',show);if(!show)return;
  const act=myOrders().filter(o=>!['entregue','cancelado'].includes(o.status)).length,b1=$('#tb-orders');b1.hidden=!act;b1.textContent=act;
  const gn=groupActive()?GRP.data.items.reduce((a,it)=>a+it.qty,0):0,b2=$('#tb-group');b2.hidden=!groupActive();b2.textContent=gn||'•';
  const lb=$('#tb-acc-l');if(lb)lb.textContent=cust?cust.name.split(' ')[0]:'Entrar';setTb(tbOn)}
function openGroupIntro(){setTb('group');
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Pedido em grupo</h2></div>
  <div class="bd"><div class="card gcard"><div class="gicon">${I('users')}</div><div><b>Junte a turma num pedido só</b><div class="mini">Ideal para o escritório, a faculdade ou a família.</div></div></div>
  <ol class="howto"><li><b>Crie o grupo</b> e mande o link no WhatsApp.</li><li><b>Cada um escolhe</b> o próprio lanche, só com o nome, sem cadastro.</li><li><b>Você envia tudo junto</b>: uma entrega, uma taxa dividida, e o app mostra quanto cada um paga.</li></ol>
  <button class="btn" data-act="gcreate">Criar pedido em grupo</button>
  <button class="btn ghost" data-act="shareapp">${I('share')} Compartilhar o cardápio</button></div>`)}
function openAccount(){if(!cust){openLogin();setTb('account');return}setTb('account');
  const act=myOrders().filter(o=>!['entregue','cancelado'].includes(o.status)).length,tot=myOrders().length;
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Minha conta</h2></div>
  <div class="bd"><div class="card acc"><div class="acc-av">${esc(cust.name.trim().charAt(0).toUpperCase())}</div><div style="min-width:0"><b>${esc(cust.name)}</b><div class="mini">${esc(fmtPhone(cust.phone||''))}${S.user&&S.user.email?' · login: '+esc(loginOf(S.user.email)):''}</div></div></div>
   <button class="btn ghost acc-row" data-tb-go="orders"><span>${I('bag')} Meus pedidos</span><span class="mini">${act?act+' em andamento · ':''}${tot} no total</span></button>
   <button class="btn ghost acc-row" data-tb-go="group"><span>${I('users')} Pedido em grupo</span><span class="mini">${groupActive()?'Grupo aberto':'Criar'}</span></button>
   <button class="btn ghost acc-row" data-act="where"><span>${I('pin')} Endereço da loja</span><span class="mini">Como chegar</span></button>
   <button class="btn ghost danger" data-act="clogout">Sair da conta</button>
   <a class="btn ghost acc-row" href="/privacidade.html" target="_blank" rel="noopener"><span>${I('lock')} Privacidade e meus dados</span><span class="mini">Ler</span></a>
   <button class="btn ghost danger" data-act="accdel" style="font-size:13.5px">Excluir minha conta</button></div>`,sh=>{$$('[data-tb-go]',sh).forEach(b=>b.addEventListener('click',()=>tbGo(b.dataset.tbGo)))})}
function tbGo(k){
  if(k==='home'){closeSheet();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
  if(k==='orders'){openTrack();setTb('orders');return}
  if(k==='group'){if(groupActive()){openGroup();setTb('group')}else openGroupIntro();return}
  if(k==='account')openAccount()}
document.addEventListener('click',e=>{const b=e.target.closest('#tabbar [data-tb]');if(b)tbGo(b.dataset.tb);if(e.target.closest('[data-act=shareapp]')){const url=location.origin+'/',msg='Peça no Lanches do Boy: '+url;if(navigator.share)navigator.share({title:'Lanches do Boy',text:msg,url}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener')}});
/* categorias fixas no topo e marcação da seção atual */
(function(){const root=document.documentElement,top=$('#chrome');let tk=false;
  function sync(){const h=top.classList.contains('hide')?0:top.offsetHeight;root.style.setProperty('--hdrH',Math.max(0,Math.round(h))+'px');
    top.classList.toggle('scrolled',window.scrollY>4);
    const chips=$('#chips');if(!chips||$('#v-cliente').hidden)return;
    const cb=chips.getBoundingClientRect();chips.classList.toggle('stuck',cb.top<=h+1&&window.scrollY>200);
    const secs=$$('#menu .sec');let curSec=null;secs.forEach(sc=>{if(sc.getBoundingClientRect().top<=cb.bottom+12)curSec=sc});
    const c=curSec?curSec.id.slice(4):null;if(c&&c!==catOn){catOn=c;$$('#chips .chip').forEach(x=>{const on=x.dataset.c===c;x.classList.toggle('on',on);if(on)chips.scrollTo({left:x.offsetLeft-16,behavior:'smooth'})})}}
  window.addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;sync()})},{passive:true});
  window.addEventListener('resize',sync);window.addEventListener('hashchange',()=>setTimeout(sync,50));setTimeout(sync,0);setTimeout(sync,600);try{new ResizeObserver(sync).observe(top)}catch(e){}new MutationObserver(sync).observe(top,{attributes:true,attributeFilter:['class']})})();

/* ------------------------------ geocodificação com tentativas ------------------------------ */
async function geocodeAddr(a){const city=String(a.city||'Belo Horizonte - MG').split(' - ')[0].trim()||'Belo Horizonte';
  const tries=[`${a.street}, ${a.num}, ${city}, Brasil`,`${a.street}, ${city}, Brasil`];
  for(let i=0;i<tries.length;i++){if(i)await new Promise(r=>setTimeout(r,1100));const g=await geocode(tries[i]);if(g&&kmBetween(g,storePos)<60)return g}
  const k=Object.keys(BM).find(n=>n.toLowerCase()===String(a.bairro||'').trim().toLowerCase());
  return k&&BM[k].lat!=null?{lat:BM[k].lat,lng:BM[k].lng}:null}

/* ------------------------------ alertas de pedido novo (som + notificação no celular) ------------------------------ */
const VAPID_PUB='BCVOE3hS27nm2ZliUXWB83FRTbmElghRDOnn9V4r-88FtNzwkRDA_mMq4JG1AhWKLPmv7HkxWW_0l02CzJEY7AM';
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const isIOS=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let pushState='?';
function b64u(s){const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))}
async function checkPush(){if(!isLoja())return;
  if(!pushOK()){pushState=isIOS()&&!standalone()?'ios':'nosupport';renderAlertBar();return}
  if(Notification.permission==='denied'){pushState='denied';renderAlertBar();return}
  if(Notification.permission!=='granted'){pushState='off';renderAlertBar();return}
  try{const reg=await navigator.serviceWorker.register('/sw.js');let sub=await reg.pushManager.getSubscription();
    if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUB)});
    const j=sub.toJSON();const{error}=await sb.rpc('push_subscribe',{ep:j.endpoint,k:j.keys.p256dh,a:j.keys.auth,ua:navigator.userAgent.slice(0,200)});pushState=error?'err':'on'}catch(e){console.warn(e);pushState='err'}
  renderAlertBar()}
async function enablePush(btn){unlockAudio();chime();
  if(!pushOK()){toast(isIOS()?'No iPhone, adicione o app à Tela de Início para receber notificações':'Este navegador não recebe notificações. Use o Chrome.');return}
  btn.disabled=true;const perm=await Notification.requestPermission();btn.disabled=false;
  if(perm!=='granted'){pushState=perm==='denied'?'denied':'off';renderAlertBar();toast('Permita as notificações para receber os pedidos');return}
  await checkPush();if(pushState==='on')toast('Alertas ligados! Toque em Testar para conferir')}
async function testPush(btn){btn.disabled=true;try{const{data:{session}}=await sb.auth.getSession();
  const r=await fetch(SB_URL+'/functions/v1/notify-order',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(session&&session.access_token)},body:'{"test":true}'});
  const j=await r.json().catch(()=>({}));toast(r.ok&&j.sent?'Notificação de teste enviada. Ela chega em alguns segundos.':(j.error||'Não foi possível enviar o teste'))}catch(e){toast('Sem conexão para enviar o teste')}btn.disabled=false;chime()}
function renderAlertBar(){const el=$('#alertBar');if(!el)return;if(!isLoja()){el.innerHTML='';return}
  const st=pushState;let h;
  if(st==='on')h=`<div class="mini">${I('bell')} Alertas ligados neste celular: pedido novo apita e chega notificação, mesmo com o app fechado.</div>`;
  else if(st==='ios')h=`<div class="geo off"><div><b>${I('bell')} Receber pedidos com o iPhone bloqueado</b><div class="mini">1. Toque em <b>Compartilhar</b> (quadrado com seta) → <b>Adicionar à Tela de Início</b>.<br>2. Abra a hamburgueria pelo ícone novo e toque em <b>Ativar alertas</b>.<br>Enquanto isso, com esta tela aberta, o celular apita a cada pedido novo.</div></div><button class="btn sm" data-act="psound">Testar som</button></div>`;
  else if(st==='denied')h=`<div class="geo off"><div><b>${I('belloff')} Notificações bloqueadas</b><div class="mini">Libere nas configurações do celular: Ajustes → Notificações → ${isIOS()?'Boy Loja':'Chrome / navegador'} → Permitir. Depois recarregue esta página.</div></div></div>`;
  else if(st==='nosupport')h=`<div class="geo off"><div><b>${I('bell')} Alertas</b><div class="mini">Este navegador não recebe notificações. Com esta tela aberta, o celular apita a cada pedido novo.</div></div><button class="btn sm" data-act="psound">Testar som</button></div>`;
  else if(st==='err')h=`<div class="geo off"><div style="flex:1"><b>${I('bell')} Não foi possível ligar os alertas agora</b><div class="mini">Verifique a internet e tente de novo. Com esta tela aberta, o celular apita a cada pedido novo.</div></div><button class="btn sm" data-act="pon">Tentar de novo</button></div>`;
  else h=`<div class="geo wait"><div style="flex:1"><b>${I('bell')} Ative os alertas de pedido</b><div class="mini">O celular apita e mostra a notificação a cada pedido novo, mesmo com o app fechado.</div></div><button class="btn sm" data-act="pon">Ativar alertas</button></div>`;
  el.innerHTML=h}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=pon],[data-act=ptest],[data-act=psound]');if(!b)return;const a=b.dataset.act;
  if(a==='pon')enablePush(b);else if(a==='ptest')testPush(b);else{unlockAudio();chime();toast('Assim o celular vai apitar a cada pedido novo')}});

/* ------------------------------ Turnstile (não sou robô) ------------------------------ */
const TS_SITE='';let tsToken='',tsWidget=null,tsP=null;
function tsLoad(){if(window.turnstile)return Promise.resolve();return tsP||(tsP=new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';sc.async=true;sc.onload=res;sc.onerror=()=>{tsP=null;rej()};document.head.appendChild(sc)}))}
async function tsMount(el){if(!TS_SITE||!el)return;tsToken='';try{await tsLoad();tsWidget=turnstile.render(el,{sitekey:TS_SITE,language:'pt-br',theme:'auto',callback:t=>{tsToken=t},'expired-callback':()=>{tsToken=''},'error-callback':()=>{tsToken=''}})}catch(e){el.textContent='Não foi possível carregar a verificação. Recarregue a página.'}}
function tsReset(){tsToken='';try{if(window.turnstile&&tsWidget!=null)turnstile.reset(tsWidget)}catch(e){}}

/* ------------------------------ LGPD: excluir conta ------------------------------ */
async function deleteAccount(b){if(!confirmTap(b,'Toque de novo para excluir para sempre'))return;b.disabled=true;
  try{const{data:{session}}=await sb.auth.getSession();
    const r=await fetch(SB_URL+'/functions/v1/delete-account',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(session&&session.access_token)},body:'{}'});
    const j=await r.json().catch(()=>({}));
    if(!r.ok){b.disabled=false;toast(j.error||'Não foi possível excluir agora');return}
    await sb.auth.signOut().catch(()=>{});LS.set('lb_cust',null);cust=null;S.user=null;closeSheet();toast('Sua conta e seus dados pessoais foram excluídos');render()}
  catch(e){b.disabled=false;toast('Sem conexão. Tente de novo.')}}

/* ------------------------------ cópia de segurança ------------------------------ */
function dl(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}
async function fetchAll(q){const out=[];for(let i=0;;i+=1000){const{data,error}=await q().range(i,i+999);if(error)throw error;out.push(...data);if(data.length<1000)break}return out}
const stamp=()=>new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');
async function backupJSON(b){b.disabled=true;try{
  const[products,extras,zones,photos,orders]=await Promise.all([fetchAll(()=>sb.from('products').select('*').order('id')),fetchAll(()=>sb.from('extras').select('*').order('set_id')),fetchAll(()=>sb.from('zones').select('*').order('bairro')),fetchAll(()=>sb.from('photos').select('*').order('product_id')),fetchAll(()=>sb.from('orders').select('*').order('created_at'))]);
  const{data:settings}=await sb.from('store_settings').select('open,pix,pix_type,pix_name,pix_city,wa,fee_default,store_lat,store_lng').eq('id',1).maybeSingle();
  const{data:staff}=await sb.from('staff').select('name,role,active');
  dl(`lanches-do-boy-backup-${stamp()}.json`,JSON.stringify({app:'lanches-do-boy',version:1,exported_at:new Date().toISOString(),settings,products,extras,zones,photos,staff,orders},null,1),'application/json');
  toast(`Cópia baixada: ${products.length} itens, ${extras.length} acréscimos, ${orders.length} pedidos`)}catch(e){dbFail(e)}b.disabled=false}
async function backupCSV(b){b.disabled=true;try{
  const rows=await fetchAll(()=>sb.from('orders').select('code,created_at,status,mode,customer,addr,items,subtotal,fee,total,pay,pix_paid,hidden_at').order('created_at'));
  const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const head=['Pedido','Data','Status','Tipo','Cliente','Telefone','Bairro','Itens','Subtotal','Taxa','Total','Pagamento','Pix confirmado','Excluído'];
  const lines=rows.map(o=>[o.code,new Date(o.created_at).toLocaleString('pt-BR'),STATUS[o.status]||o.status,isPick(o)?'Retirada':'Entrega',o.customer&&o.customer.name,o.customer&&o.customer.phone,o.addr&&o.addr.bairro,(o.items||[]).map(i=>i.qty+'x '+i.name+(i.person?' ('+i.person+')':'')).join(' | '),String(o.subtotal).replace('.',','),String(o.fee).replace('.',','),String(o.total).replace('.',','),o.pay&&o.pay.method,o.pix_paid?'sim':'',o.hidden_at?'sim':''].map(q).join(';'));
  dl(`pedidos-lanches-do-boy-${stamp()}.csv`,'﻿'+[head.map(q).join(';'),...lines].join('\r\n'),'text/csv;charset=utf-8');
  toast(rows.length+' pedidos exportados')}catch(e){dbFail(e)}b.disabled=false}
async function restoreMenu(file){let d;try{d=JSON.parse(await file.text())}catch(e){toast('Arquivo inválido');return}
  if(!d||d.app!=='lanches-do-boy'||!Array.isArray(d.products)){toast('Este arquivo não é uma cópia do Lanches do Boy');return}
  const ok=v=>v&&typeof v==='object';
  const P_=d.products.filter(p=>ok(p)&&p.id&&p.name&&p.cat&&isFinite(+p.price)).map(p=>({id:String(p.id).slice(0,60),cat:String(p.cat).slice(0,30),name:String(p.name).slice(0,80),price:+p.price,tag:p.tag||null,descr:String(p.descr||'').slice(0,400),opts:!!p.opts,extras_set:p.extras_set||null,sold_out:!!p.sold_out,sort:+p.sort||0}));
  const X_=(d.extras||[]).filter(x=>ok(x)&&x.set_id&&x.id&&x.name&&isFinite(+x.price)).map(x=>({set_id:String(x.set_id).slice(0,30),id:String(x.id).slice(0,60),name:String(x.name).slice(0,60),price:+x.price}));
  const Z_=(d.zones||[]).filter(z=>ok(z)&&z.bairro&&isFinite(+z.fee)).map(z=>Object.assign({},z,{fee:+z.fee}));
  const Ph=(d.photos||[]).filter(p=>ok(p)&&p.product_id&&typeof p.data==='string'&&p.data.startsWith('data:image/'));
  const st=$('#bk-st');st.textContent='Restaurando…';
  try{for(const[t,rows,oc]of[['products',P_,'id'],['extras',X_,'set_id,id'],['zones',Z_,'bairro']]){for(let i=0;i<rows.length;i+=200){const{error}=await sb.from(t).upsert(rows.slice(i,i+200),{onConflict:oc});if(error)throw error}}
    for(const p of Ph){if(P_.some(x=>x.id===p.product_id)){const{error}=await sb.from('photos').upsert(p,{onConflict:'product_id'});if(error)throw error}}
    st.textContent=`Restaurado: ${P_.length} itens, ${X_.length} acréscimos, ${Z_.length} bairros, ${Ph.length} fotos.`;toast('Cardápio restaurado');await loadCatalog()}
  catch(e){st.textContent='';dbFail(e)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=bkjson],[data-act=bkcsv],[data-act=bkrest],[data-act=accdel]');if(!b)return;const a=b.dataset.act;
  if(a==='bkjson')backupJSON(b);else if(a==='bkcsv')backupCSV(b);else if(a==='accdel')deleteAccount(b);else{if(!confirmTap(b,'Toque de novo e escolha o arquivo'))return;$('#bk-file').click()}});
document.addEventListener('change',e=>{if(e.target.id==='bk-file'&&e.target.files[0]){restoreMenu(e.target.files[0]);e.target.value=''}});

/* ------------------------------ horário automático e pausa ------------------------------ */
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const DEF_HOURS={0:{on:true,a:'18:00',f:'23:30'},1:{on:false,a:'18:00',f:'23:30'},2:{on:true,a:'18:00',f:'23:30'},3:{on:true,a:'18:00',f:'23:30'},4:{on:true,a:'18:00',f:'23:30'},5:{on:true,a:'18:00',f:'23:59'},6:{on:true,a:'18:00',f:'23:59'}};
function spNow(){const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const g=k=>p.find(x=>x.type===k).value;return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday')),m:(+g('hour'))*60+(+g('minute'))}}
const tmin=t=>{const[h,m]=String(t||'0:0').split(':').map(Number);return h*60+(m||0)};
function inHours(){const H=S.settings.hours||DEF_HOURS,n=spNow(),h=H[n.d],hp=H[(n.d+6)%7];
  if(h&&h.on){const a=tmin(h.a),f=tmin(h.f);if(f>a?(n.m>=a&&n.m<f):(n.m>=a))return true}
  if(hp&&hp.on&&tmin(hp.f)<=tmin(hp.a)&&n.m<tmin(hp.f))return true;return false}
function paused(){return !!(S.settings.pausedUntil&&S.settings.pausedUntil>Date.now())}
function storeOpen(){if(!S.settings.open||paused())return false;return S.settings.autoHours?inHours():true}
function storeNext(){if(!S.settings.open)return 'Loja fechada';if(paused())return 'Volta às '+hhmm(S.settings.pausedUntil);
  if(S.settings.autoHours&&!inHours()){const H=S.settings.hours||DEF_HOURS,n=spNow();for(let k=0;k<7;k++){const d=(n.d+k)%7,h=H[d];if(h&&h.on&&(k>0||tmin(h.a)>n.m))return 'Abre '+(k===0?'hoje':k===1?'amanhã':DIAS[d].toLowerCase())+' às '+h.a}return 'Fechada'}return ''}
function renderStoreBar(){const el=$('#storeBar');if(!el)return;const op=storeOpen(),why=storeNext();
  let info=op?(S.settings.autoHours?(()=>{const H=S.settings.hours||DEF_HOURS,h=H[spNow().d];return h&&h.on?'Fecha às '+h.f:''})():'Recebendo pedidos'):why;
  el.innerHTML=`<div class="sbar ${op?'on':'off'}"><div class="sbar-st"><span class="sdot"></span><div><b>${op?'Loja aberta':paused()?'Pedidos pausados':'Loja fechada'}</b><div class="mini">${esc(info||'')}</div></div></div>
   <div class="sbar-acts">${paused()?'<button class="btn sm" data-act="resume">Retomar agora</button>':op?'<button class="btn sm ghost" data-act="pause">Pausar 30 min</button>':''}<button class="btn sm ${S.settings.open?'ghost':''}" data-act="toggleOpen">${S.settings.open?'Fechar':'Abrir a loja'}</button></div>
   <button class="btn sbar-new" data-act="pos">+ Novo pedido</button></div>`}
setInterval(()=>{if(cur()==='cozinha')renderStoreBar();else if(cur()==='cliente'){const p=$('#openPill');if(p){const o=storeOpen();p.className='pill'+(o?'':' closed');p.lastElementChild.textContent=o?'Aberta agora':(storeNext()||'Loja fechada')}}},30000);
function renderHoursForm(){const el=$('#hoursBox');if(!el||el.contains(document.activeElement))return;const H=S.settings.hours||DEF_HOURS;
  el.innerHTML=`<label class="opt ${S.settings.autoHours?'on':''}"><span><b>Abrir e fechar sozinha</b><small class="mini" style="display:block">Segue os horários abaixo (horário de Brasília)</small></span><input type="checkbox" id="h-auto" ${S.settings.autoHours?'checked':''}></label>
   <div class="hgrid">${[1,2,3,4,5,6,0].map(d=>{const h=H[d]||{on:false,a:'18:00',f:'23:30'};return `<div class="hrow ${h.on?'':'off'}" data-d="${d}"><label class="hday"><input type="checkbox" class="h-on" ${h.on?'checked':''}> ${DIAS[d]}</label><input type="time" class="h-a" value="${h.a}" aria-label="${DIAS[d]} abre"><span class="mini">às</span><input type="time" class="h-f" value="${h.f}" aria-label="${DIAS[d]} fecha"></div>`}).join('')}</div>
   <button class="btn sm" id="h-save">Salvar horários</button>`;
  $('#h-auto',el).addEventListener('change',e=>{S.settings.autoHours=e.target.checked;saveSettings();emit();toast(e.target.checked?'Horário automático ligado':'Horário automático desligado')});
  $$('.h-on',el).forEach(c=>c.addEventListener('change',()=>c.closest('.hrow').classList.toggle('off',!c.checked)));
  $('#h-save',el).addEventListener('click',()=>{const H2={};$$('.hrow',el).forEach(r=>{H2[r.dataset.d]={on:$('.h-on',r).checked,a:$('.h-a',r).value||'18:00',f:$('.h-f',r).value||'23:30'}});S.settings.hours=H2;saveSettings();document.activeElement.blur();emit();toast('Horários salvos')})}

/* ------------------------------ pedido de balcão (loja lança) ------------------------------ */
let posCart=[],posOn=false;
const posKey=it=>[it.pid,it.extras.join(','),it.removed.join(','),it.note].join('|');
function posAdd(it){const k=posKey(it),f=posCart.find(x=>posKey(x)===k);if(f)f.qty+=it.qty;else posCart.push(it)}
function posTotal(){return posCart.reduce((a,it)=>a+it.unit*it.qty,0)}
function openPOS(){posOn=true;const cats=CATS.filter(c=>MENU.some(p=>p.cat===c));
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Fechar">${BACKSVG}<span>Fechar</span></button><h2>Novo pedido</h2></div>
  <div class="bd" id="pos">
   <div class="search" style="margin:0"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="pos-q" type="search" placeholder="Buscar item" autocomplete="off" aria-label="Buscar item"></div>
   <div id="pos-list" class="poslist"></div>
   <div id="pos-cart"></div>
  </div>`,sh=>{
    const q=$('#pos-q',sh);q.addEventListener('input',()=>posList(q.value));posList('');posCartRender();
    sh.addEventListener('click',e=>{const b=e.target.closest('[data-pos]');if(!b)return;const a=b.dataset.pos,id=b.dataset.id;
      if(a==='add'){const p=P[id];if(!p||S.settings.soldOut[id])return;posAdd({pid:id,name:p.name,unit:p.price,qty:1,extras:[],xn:[],removed:[],note:''});posCartRender();b.classList.add('bump');setTimeout(()=>b.classList.remove('bump'),250)}
      else if(a==='opt'){openProduct(id)}
      else if(a==='inc'||a==='dec'){const it=posCart[+id];it.qty+=a==='inc'?1:-1;if(it.qty<1)posCart.splice(+id,1);posCartRender()}
    })})}
function posList(qv){const el=$('#pos-list');if(!el)return;const t=qv.trim().toLowerCase();
  const items=MENU.filter(p=>!t||p.name.toLowerCase().includes(t));
  el.innerHTML=items.map(p=>{const out=!!S.settings.soldOut[p.id];const hasOpt=p.opts||p.extras;return `<div class="posit${out?' out':''}"><button class="posadd" data-pos="add" data-id="${p.id}" ${out?'disabled':''}><b>${esc(p.name)}</b><span>${out?'Esgotado':money(p.price)}</span></button>${hasOpt&&!out?`<button class="btn sm ghost" data-pos="opt" data-id="${p.id}" aria-label="Personalizar ${esc(p.name)}">+ opções</button>`:''}</div>`}).join('')||'<div class="mini">Nenhum item encontrado.</div>'}
function posCartRender(){const el=$('#pos-cart');if(!el)return;
  if(!posCart.length){el.innerHTML='<div class="empty" style="padding:16px">Toque nos itens acima para montar o pedido.</div>';return}
  el.innerHTML=`<div class="card" style="display:grid;gap:12px">
   <div class="lbl" style="margin:0">Pedido</div>
   ${posCart.map((it,i)=>`<div class="pcl"><div style="min-width:0"><b>${esc(it.name)}</b>${it.xn.length||it.removed.length||it.note?`<small>${it.xn.length?'+ '+esc(it.xn.join(', '))+' ':''}${it.removed.length?'· sem '+esc(it.removed.join(', '))+' ':''}${it.note?'· “'+esc(it.note)+'”':''}</small>`:''}</div><div class="stepper"><button data-pos="dec" data-id="${i}" aria-label="Menos">−</button><span>${it.qty}</span><button data-pos="inc" data-id="${i}" aria-label="Mais">+</button></div><b class="pcl-t">${money(it.unit*it.qty)}</b></div>`).join('')}
   <div class="g2">
    <div class="f"><label for="pos-name">Nome do cliente</label><input id="pos-name" maxlength="60" placeholder="Opcional"></div>
    <div class="f"><label for="pos-phone">Telefone</label><input id="pos-phone" inputmode="tel" maxlength="15" placeholder="Opcional"></div>
   </div>
   <div class="segs" role="radiogroup" aria-label="Tipo"><label><input type="radio" name="pos-mode" value="balcao" checked><span>${I('receipt')} Balcão</span></label><label><input type="radio" name="pos-mode" value="entrega"><span>${I('moto')} Entrega</span></label></div>
   <div id="pos-addr" class="g2" hidden><div class="f w"><label for="pos-street">Rua</label><input id="pos-street"></div><div class="f"><label for="pos-num">Número</label><input id="pos-num"></div><div class="f"><label for="pos-bairro">Bairro</label><input id="pos-bairro" list="pos-bairros"><datalist id="pos-bairros">${BAIRROS.map(b=>`<option value="${esc(b.n)}">`).join('')}</datalist></div><div class="f w"><label for="pos-comp">Complemento</label><input id="pos-comp" placeholder="Opcional"></div></div>
   <div class="segs" role="radiogroup" aria-label="Pagamento"><label><input type="radio" name="pos-pay" value="dinheiro" checked><span>Dinheiro</span></label><label><input type="radio" name="pos-pay" value="pix"><span>Pix</span></label><label><input type="radio" name="pos-pay" value="cartao"><span>Cartão</span></label></div>
   <label class="opt"><span>Já está pago</span><input type="checkbox" id="pos-paid"></label>
   <div class="sum"><div class="tot"><span>Total${'<span class="mini" id="pos-feeinfo"></span>'}</span><span id="pos-tot">${money(posTotal())}</span></div></div>
   <div class="err" id="pos-err" role="alert"></div>
   <button class="btn" id="pos-send">Lançar pedido · ${money(posTotal())}</button></div>`;
  const ph=$('#pos-phone');ph.addEventListener('input',e=>{e.target.value=fmtPhone(e.target.value)});
  const upd=()=>{const ent=$('[name=pos-mode]:checked').value==='entrega';$('#pos-addr').hidden=!ent;const fee=ent?feeFor($('#pos-bairro').value):0;$('#pos-feeinfo').textContent=ent?' (com taxa '+money(fee)+')':'';$('#pos-tot').textContent=money(posTotal()+fee);$('#pos-send').textContent='Lançar pedido · '+money(posTotal()+fee)};
  $$('[name=pos-mode]').forEach(r=>r.addEventListener('change',upd));$('#pos-bairro').addEventListener('input',upd);
  $('#pos-send').addEventListener('click',posSend)}
async function posSend(){const err=$('#pos-err'),btn=$('#pos-send');err.textContent='';
  const ent=$('[name=pos-mode]:checked').value==='entrega';
  const addr=ent?{street:$('#pos-street').value.trim(),number:$('#pos-num').value.trim(),bairro:$('#pos-bairro').value.trim(),comp:$('#pos-comp').value.trim(),city:'Belo Horizonte - MG'}:{};
  if(ent&&(addr.street.length<3||!addr.number||addr.bairro.length<2)){err.textContent='Preencha rua, número e bairro da entrega.';return}
  const p={mode:ent?'entrega':'balcao',items:posCart.map(it=>({pid:it.pid,qty:it.qty,extras:it.extras,removed:it.removed,note:it.note})),customer:{name:$('#pos-name').value.trim()||'Balcão',phone:digits($('#pos-phone').value)},addr,pay:{method:$('[name=pos-pay]:checked').value},paid:$('#pos-paid').checked};
  btn.disabled=true;btn.textContent='Lançando…';
  if(ent){const g=await geocodeAddr({street:addr.street,num:addr.number,bairro:addr.bairro,city:addr.city});if(g){addr.lat=g.lat;addr.lng=g.lng}}
  const{data,error}=await sb.rpc('create_counter_order',{p});
  if(error){btn.disabled=false;btn.textContent='Lançar pedido';err.textContent=error.message;return}
  posCart=[];posOn=false;closeSheet();toast('Pedido '+(data&&data.code?'#'+data.code+' ':'')+'lançado na cozinha');if(data&&LS.get('lb_autoprint',false))printOrder(rowToOrder(data));loadOrders()}

/* ------------------------------ resumo do dia ------------------------------ */
function openDaySummary(off){off=off||0;const d0=new Date();d0.setHours(0,0,0,0);d0.setDate(d0.getDate()-off);const d1=new Date(d0);d1.setDate(d1.getDate()+1);
  const all=Object.values(S.orders).filter(o=>o.createdAt>=d0.getTime()&&o.createdAt<d1.getTime());
  const ok=all.filter(o=>o.status!=='cancelado'),canc=all.length-ok.length,tot=ok.reduce((a,o)=>a+o.total,0),fees=ok.reduce((a,o)=>a+o.fee,0);
  const byPay={pix:0,dinheiro:0,cartao:0};ok.forEach(o=>{byPay[o.pay.method]=(byPay[o.pay.method]||0)+o.total});
  const byMode={entrega:0,retirada:0,balcao:0};ok.forEach(o=>{byMode[o.mode]=(byMode[o.mode]||0)+1});
  const prod={};ok.forEach(o=>o.items.forEach(it=>{prod[it.name]=(prod[it.name]||0)+it.qty}));
  const top=Object.entries(prod).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const row=(k,v,s)=>`<div class="line" style="padding:9px 0"><span>${k}</span><b>${v}</b></div>`;
  openSheet(`<div class="hd"><button class="back" data-act="close" aria-label="Voltar">${BACKSVG}<span>Voltar</span></button><h2>Resumo ${off?'de ontem':'de hoje'}</h2></div>
  <div class="bd">
   <div class="segs"><label><input type="radio" name="ds" value="0" ${off?'':'checked'}><span>Hoje</span></label><label><input type="radio" name="ds" value="1" ${off?'checked':''}><span>Ontem</span></label></div>
   <div class="sumgrid"><div class="stat"><b>${money(tot)}</b><span>Vendido</span></div><div class="stat"><b>${ok.length}</b><span>Pedidos</span></div><div class="stat"><b>${ok.length?money(tot/ok.length):'–'}</b><span>Ticket médio</span></div></div>
   <div><div class="lbl">Recebido por forma de pagamento</div>${row(I('pix')+' Pix',money(byPay.pix))}${row(I('cash')+' Dinheiro',money(byPay.dinheiro))}${row(I('card')+' Cartão',money(byPay.cartao))}</div>
   <div><div class="lbl">Pedidos por tipo</div>${row(I('moto')+' Entrega',byMode.entrega)}${row(I('store')+' Retirada',byMode.retirada)}${row(I('receipt')+' Balcão',byMode.balcao)}${row('Taxas de entrega',money(fees))}${canc?row('Cancelados',canc):''}</div>
   ${top.length?`<div><div class="lbl">Mais vendidos</div>${top.map(([n,q],i)=>row((i+1)+'. '+esc(n),q+' un.')).join('')}</div>`:''}
   <p class="mini" style="margin:0">Pedidos excluídos da lista de finalizados não entram no resumo.</p>
  </div>`,sh=>{$$('[name=ds]',sh).forEach(r=>r.addEventListener('change',()=>openDaySummary(+r.value)))})}

/* ------------------------------ abas da hamburgueria ------------------------------ */
let ktab=LS.get('lb_ktab','pedidos');
function setKtab(k){if(!document.querySelector('[data-kt="'+k+'"]'))k='pedidos';ktab=k;LS.set('lb_ktab',k);$$('[data-kt]').forEach(b=>{const on=b.dataset.kt===k;b.setAttribute('aria-selected',on)});$$('[data-kp]').forEach(p=>p.hidden=p.dataset.kp!==k);window.scrollTo({top:0})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-kt]');if(b)setKtab(b.dataset.kt)});
(function(){const kt=$('.ktabs');if(!ADMIN_PANEL){const b=$('[data-kt=painel]'),p=$('[data-kp=painel]');if(b)b.remove();if(p)p.remove()}else if(kt)kt.classList.add('k4')})();
setTimeout(()=>setKtab(ktab),0);
document.addEventListener('click',e=>{const b=e.target.closest('[data-kt=painel]');if(b)repLoad()});

/* ------------------------------ logística: GPS, mapa e tempo estimado ------------------------------ */
let etaInfo=null,TRK_T=null,storePos=LS.get('lb_store',null)||{lat:STORE.lat,lng:STORE.lng};
S.loc=S.loc||{};const maps={};
function etaRange(m){if(!m)return'40 a 55 min';const lo=Math.max(5,Math.round(m*.85/5)*5);let hi=Math.round(m*1.2/5)*5;if(hi<=lo)hi=lo+5;return lo+' a '+hi+' min'}
const kmBetween=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lng-a.lng);return 2*R*Math.asin(Math.min(1,Math.sqrt(Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2)))};
async function geocode(q){try{const c=new AbortController();const t=setTimeout(()=>c.abort(),4500);const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q='+encodeURIComponent(q),{signal:c.signal,headers:{'Accept-Language':'pt-BR'}});clearTimeout(t);const j=await r.json();if(j&&j[0])return{lat:+j[0].lat,lng:+j[0].lon}}catch(e){}return null}
async function loadEta(){try{const{data}=await sb.rpc('calc_eta',{dist:4});if(data){etaInfo=data;const e=$('#etaTxt');if(e)e.textContent=etaRange(data.total);if(isLoja())emit()}}catch(e){}}
async function loadStorePos(){try{const{data}=await sb.from('store_settings').select('store_lat,store_lng').eq('id',1).maybeSingle();if(data&&data.store_lat!=null){storePos={lat:data.store_lat,lng:data.store_lng};STORE.lat=storePos.lat;STORE.lng=storePos.lng;LS.set('lb_store',storePos)}}catch(e){}
  if(isLoja()&&!LS.get('lb_store_geo',false)){const g=await geocode(STORE.addr.replace(', Brasil',''));if(g){await sb.from('store_settings').update({store_lat:g.lat,store_lng:g.lng}).eq('id',1);storePos=g;LS.set('lb_store',g)}LS.set('lb_store_geo',true)}}
async function loadLoc(){if(!S.user)return;try{const{data}=await sb.from('driver_locations').select('*');const m={};(data||[]).forEach(d=>{m[d.driver]={lat:d.lat,lng:d.lng,t:Date.parse(d.updated_at)}});S.loc=m;if(trackOpen)updateTrackLive()}catch(e){}}
let leafP=null;function loadLeaflet(){if(window.L)return Promise.resolve();return leafP||(leafP=new Promise((res,rej)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='vendor/leaflet.css';document.head.appendChild(l);const sc=document.createElement('script');sc.src='vendor/leaflet.js';sc.onload=res;sc.onerror=()=>{leafP=null;rej()};document.head.appendChild(sc)}))}
const ACTIVE=['novo','preparo','pronto','rota'];
function trackExtra(o){if(!ACTIVE.includes(o.status))return'';
  return `<div class="trkbox"><div class="trkhead"><b id="eta-${o.id}">Calculando…</b><span class="mini" id="eta2-${o.id}"></span></div>${isPick(o)?`<div class="mini">${I('store')} Retire em ${esc(STORE.addr.replace(', Brasil',''))}</div>`:o.dlat!=null?`<div class="trkmap" id="map-${o.id}"></div>`:'<div class="mini">Mapa indisponível: não conseguimos localizar este endereço no mapa.</div>'}<div class="mini" id="trkst-${o.id}"></div></div>`}
function renderTrack(){const real=$('#trk');if(!real)return;const tmp=document.createElement('div');TRK_T=tmp;try{renderTrackBase()}finally{TRK_T=null}
  if(real.dataset.sig!==tmp.innerHTML){Object.keys(maps).forEach(k=>{try{maps[k].map.remove()}catch(e){}delete maps[k]});real.innerHTML=tmp.innerHTML;real.dataset.sig=tmp.innerHTML}
  drawMaps();renderPixQRs()}
async function drawMaps(){const els=$$('.trkmap');if(!els.length){updateTrackLive();return}
  try{await loadLeaflet()}catch(e){els.forEach(x=>{x.textContent='Não foi possível carregar o mapa agora.'});updateTrackLive();return}
  Object.keys(maps).forEach(k=>{if(!document.body.contains(maps[k].el)){try{maps[k].map.remove()}catch(e){}delete maps[k]}});
  els.forEach(el=>{const id=el.id.slice(4),o=S.orders[id];if(!o||maps[id])return;
    const map=L.map(el,{attributionControl:true}).setView([o.dlat,o.dlng],14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
    const ic=(e,c)=>L.divIcon({className:'',html:`<div class="mk" style="background:${c}">${e}</div>`,iconSize:[34,34],iconAnchor:[17,17]});
    L.marker([storePos.lat,storePos.lng],{icon:ic(I('burger'),'#C8221A')}).addTo(map);L.marker([o.dlat,o.dlng],{icon:ic(I('home'),'#177A42')}).addTo(map);
    map.fitBounds([[storePos.lat,storePos.lng],[o.dlat,o.dlng]],{padding:[34,34],maxZoom:16});
    maps[id]={map,el,drv:null,ic};setTimeout(()=>map.invalidateSize(),200)});
  updateTrackLive()}
function updateTrackLive(){
  myOrders().filter(o=>ACTIVE.includes(o.status)).forEach(o=>{
    const e1=document.getElementById('eta-'+o.id);if(!e1)return;
    const loc=o.drvId&&S.loc[o.drvId],dest=o.dlat!=null?{lat:o.dlat,lng:o.dlng}:null;let mins=null,st='';
    if(o.status==='rota'&&loc&&dest){const d=kmBetween(loc,dest);mins=3+d*1.35/22*60;const age=Math.round((Date.now()-loc.t)/1000);st=`O motoboy está a ${d<1?Math.round(d*1000)+' m':d.toFixed(1).replace('.',',')+' km'} de você · atualizado ${age<60?'agora':'há '+Math.round(age/60)+' min'}.`;if(age>180)st+=' (sinal do motoboy fraco no momento)'}
    else if(o.eta){mins=Math.max(5,o.eta-(Date.now()-o.createdAt)/60000)}
    if(!st&&isPick(o))st={novo:'Aguardando a hamburgueria aceitar o pedido.',preparo:'Seu pedido está sendo preparado.',pronto:'Seu pedido está pronto! Pode vir retirar.'}[o.status]||'';
    if(isPick(o)&&o.status==='pronto')mins=null;
    if(!st)st={novo:'Aguardando a hamburgueria aceitar o pedido.',preparo:'Seu pedido está sendo preparado.',pronto:'Pedido pronto, aguardando o motoboy sair.',rota:'O motoboy saiu para entrega. Localização em instantes.'}[o.status]||'';
    const m=mins==null?null:Math.max(3,Math.round(mins));
    e1.textContent=isPick(o)&&o.status==='pronto'?'Pronto para retirar':m==null?'Previsão indisponível':(o.status==='rota'?'Chega em ~':isPick(o)?'Pronto em ~':'Previsão: ~')+m+' min';
    const e2=document.getElementById('eta2-'+o.id);if(e2)e2.textContent=m==null?'':'por volta de '+hhmm(Date.now()+m*60000);
    const e3=document.getElementById('trkst-'+o.id);if(e3)e3.textContent=st;
    const mp=maps[o.id];if(mp&&mp.map){
      if(o.status==='rota'&&loc){if(!mp.drv){mp.drv=L.marker([loc.lat,loc.lng],{icon:mp.ic(I('moto'),'#2457B8'),zIndexOffset:900}).addTo(mp.map);if(dest)mp.map.fitBounds([[loc.lat,loc.lng],[dest.lat,dest.lng],[storePos.lat,storePos.lng]],{padding:[34,34],maxZoom:16})}else mp.drv.setLatLng([loc.lat,loc.lng])}
      else if(mp.drv){mp.map.removeLayer(mp.drv);mp.drv=null}}})}
setInterval(()=>{if(trackOpen&&S.user)loadLoc()},8000);setInterval(()=>{updateTrackLive()},30000);setInterval(loadEta,60000);
let watchId=null,lastSent=0;
let geoState='off',geoErr='',wakeLock=null;
function geoDriverId(){if(isMoto())return S.user&&S.user.id;if(isLoja()&&cur()==='motoboy'){const d=S.drivers[drv==null?0:drv];return d&&d.id}return null}
function myRota(){const id=geoDriverId();return !!(sess&&id&&Object.values(S.orders).some(o=>o.status==='rota'&&o.drvId===id))}
function startGeo(force){if(watchId!=null||!navigator.geolocation)return;if(!force&&!myRota())return;
  geoState='wait';watchId=navigator.geolocation.watchPosition(p=>{if(geoState!=='on'){geoState='on';geoErr='';if($('#v-motoboy')&&!$('#v-motoboy').hidden)renderMoto()}
      const n=Date.now();if(n-lastSent<8000)return;lastSent=n;sb.rpc('post_location',{la:p.coords.latitude,lo:p.coords.longitude,drv:isLoja()?geoDriverId():null}).then(r=>{if(r.error)console.warn(r.error.message)})},
    e=>{geoState='err';geoErr=e&&e.code===1?'denied':'unavailable';navigator.geolocation.clearWatch(watchId);watchId=null;if($('#v-motoboy')&&!$('#v-motoboy').hidden)renderMoto();
      toast(geoErr==='denied'?'Permita a localização para o cliente acompanhar a entrega':'Não foi possível pegar sua localização. Verifique o GPS.')},
    {enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  keepAwake()}
async function keepAwake(){try{if('wakeLock' in navigator&&!wakeLock){wakeLock=await navigator.wakeLock.request('screen');wakeLock.addEventListener('release',()=>{wakeLock=null})}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&watchId!=null)keepAwake()});
function stopGeo(){if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null}geoState='off';try{wakeLock&&wakeLock.release()}catch(e){}wakeLock=null}
function syncGeo(){const need=myRota();if(need&&watchId==null&&geoState!=='err')startGeo();else if(!need&&watchId!=null)stopGeo()}
function geoBanner(){if(!myRota())return '';
  if(geoState==='on')return `<div class="geo on"><span class="geo-dot"></span><div><b>Localização ligada</b><div class="mini">O cliente está vendo você no mapa. Mantenha esta tela aberta durante a entrega.</div></div></div>`;
  if(geoState==='wait')return `<div class="geo wait"><span class="geo-dot"></span><div><b>Ligando a localização…</b><div class="mini">Se o celular perguntar, toque em <b>Permitir</b>.</div></div></div>`;
  return `<div class="geo off"><div><b>${I('pin')} Localização desligada</b><div class="mini">${geoErr==='denied'?'O celular bloqueou a localização. No iPhone: Ajustes → Privacidade → Serviços de Localização → Safari → "Ao Usar o App". Depois toque abaixo.':'Ligue a localização para o cliente acompanhar você no mapa.'}</div></div><button class="btn sm" data-act="geoon">Ligar localização</button></div>`}

window.__applyAssets=function(){const lg=$('.logo');if(lg){lg.textContent='';lg.style.background='url('+LOGO_SM+') center/cover'}const ha=$('#heroArt');if(ha)ha.innerHTML='';emit()};
{const ml=document.createElement('link');ml.rel='manifest';ml.href=PORTAL==='loja'?'/manifest-loja.webmanifest':PORTAL==='moto'?'/manifest-moto.webmanifest':'/manifest.webmanifest';document.head.appendChild(ml)}
document.title=PORTAL==='loja'?'Hamburgueria · Lanches do Boy':PORTAL==='moto'?'Motoboy · Lanches do Boy':'Lanches do Boy Delivery';
initData().then(()=>{loadEta();loadStorePos();if(!checkGroupHash()&&GRP.code)refreshGroup();renderNewItemForm()});render();{const b=document.getElementById('boot');if(b)b.remove()}

/* ------------------------------ cupom de preparo (impressão) ------------------------------ */
function receiptHTML(o){const PK=isPick(o),dn=S.settings.drivers;
  const pay=o.pay.method==='pix'?(o.pixPaid?'PIX - PAGO':'PIX - CONFIRMAR PAGAMENTO'):o.pay.method==='dinheiro'?'DINHEIRO NA '+(PK?'RETIRADA':'ENTREGA')+(o.pay.change?' - TROCO P/ '+money(o.pay.change)+' (devolver '+money(Math.max(0,o.pay.change-o.total))+')':''):'CARTÃO NA '+(PK?'RETIRADA':'ENTREGA');
  let lastP=null;const its=o.items.map(it=>{let h='';if(it.person&&it.person!==lastP){lastP=it.person;h+=`<div class="per">${esc(it.person)}</div>`}
    h+=`<div class="it"><b>${it.qty}x ${esc(it.name)}</b><span>${money(it.unit*it.qty)}</span></div>`;
    (it.extras||[]).forEach(x=>h+=`<div class="sub">+ ${esc(x)}</div>`);(it.removed||[]).forEach(x=>h+=`<div class="sub neg">SEM ${esc(x)}</div>`);
    if(it.note)h+=`<div class="sub obs">OBS: ${esc(it.note)}</div>`;return h}).join('');
  const modo=o.mode==='balcao'?'BALCÃO':PK?'RETIRADA NO LOCAL':'ENTREGA',bm=$('.brandmark b');
  return `<div class="c md">${esc(bm?bm.textContent:'')}</div>
<div class="c">${new Date(o.createdAt).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}</div><hr>
<div class="c big">PEDIDO #${o.code}</div><div class="c md">${modo}${o.grp?' · GRUPO':''}</div><hr>
<div><b>Cliente:</b> ${esc(o.customer.name)}</div>${o.customer.phone?`<div><b>Fone:</b> ${esc(fmtPhone(o.customer.phone))}</div>`:''}
${!PK?`<div><b>End.:</b> ${esc(o.addr.street)}, ${esc(o.addr.number)}</div><div><b>Bairro:</b> ${esc(o.addr.bairro)}</div>${o.addr.comp?`<div><b>Compl.:</b> ${esc(o.addr.comp)}</div>`:''}${o.driver!=null&&dn[o.driver]?`<div><b>Motoboy:</b> ${esc(dn[o.driver])}</div>`:''}`:''}
<hr>${its}<hr>
<div class="row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div><div class="row"><span>${PK?'Retirada':'Taxa de entrega'}</span><span>${PK?'GRÁTIS':money(o.fee)}</span></div>
<div class="row tot"><span>TOTAL</span><span>${money(o.total)}</span></div><div class="box">${pay}</div>
<hr><div class="c">Impresso às ${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</div>`}
let lastPrint=0;
function printOrder(o){if(Date.now()-lastPrint<1200)return;lastPrint=Date.now();if(BT.ch){btPrint(o).catch(e=>{console.warn(e);toast('Falha na impressora Bluetooth. Abrindo a impressão comum.');sysPrint(o)});return}sysPrint(o)}
function sysPrint(o){try{const W=LS.get('lb_paper','80');
  let st=document.getElementById('printCss');if(!st){st=document.createElement('style');st.id='printCss';document.head.appendChild(st)}
  st.textContent=`#printArea{display:none}
@media print{@page{size:${W}mm auto;margin:3mm}html,body{background:#fff!important;padding:0!important;margin:0!important}
body.printing>*:not(#printArea){display:none!important}body.printing::before{display:none!important}
#printArea{display:block!important;width:${W==='58'?'52':'74'}mm;color:#000;background:#fff;font:${W==='58'?'11':'12.5'}px/1.3 "Courier New",Courier,monospace}
#printArea *{color:#000!important}#printArea .c{text-align:center}#printArea .big{font-size:2em;font-weight:900}#printArea .md{font-size:1.25em;font-weight:900}
#printArea hr{border:0;border-top:1px dashed #000;margin:6px 0}#printArea .it{display:flex;justify-content:space-between;gap:6px;margin-top:5px;font-size:1.15em}
#printArea .it span{white-space:nowrap}#printArea .sub{padding-left:12px}#printArea .neg{font-weight:700}#printArea .obs{font-weight:700;text-decoration:underline}
#printArea .per{margin-top:7px;font-weight:900;text-transform:uppercase;border-bottom:1px solid #000}#printArea .row{display:flex;justify-content:space-between}
#printArea .tot{font-weight:900;font-size:1.25em}#printArea .box{border:2px solid #000;padding:3px 5px;margin-top:4px;font-weight:700}}`;
  let a=document.getElementById('printArea');if(!a){a=document.createElement('div');a.id='printArea';document.body.appendChild(a)}
  a.innerHTML=receiptHTML(o);document.body.classList.add('printing');
  const done=()=>{document.body.classList.remove('printing');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);
  setTimeout(()=>{try{window.print()}catch(e){toast('Não foi possível abrir a impressão')}},60)}catch(e){console.warn(e);toast('Não foi possível abrir a impressão')}}
function renderPrintBox(){const el=$('#printBox');if(!el)return;if(el.dataset.ready&&el.dataset.bt===BT.state)return;el.dataset.ready=1;el.dataset.bt=BT.state;const W=LS.get('lb_paper','80');
  const sup=!!(navigator.bluetooth&&navigator.bluetooth.requestDevice),nm=LS.get('lb_btname','');
  const bt=!sup?`<div class="geo off"><div><b>${I('printer')} Impressora Bluetooth</b><div class="mini">${isIOS()?'O iPhone não permite que sites conectem impressoras Bluetooth. Use um celular Android (Chrome) ou um computador com Chrome. No iPhone, a impressão abre pela janela comum (AirPrint).':'Este navegador não conecta impressoras Bluetooth. Abra o app pelo Google Chrome (Android ou computador).'}</div></div></div>`
   :BT.state==='on'?`<div class="geo on"><div class="geo-dot"></div><div><b>Impressora conectada: ${esc(BT.name||nm)}</b><div class="mini">Os cupons saem direto nela, sem abrir janela.</div></div><button class="btn sm ghost" data-act="bttest">Testar</button><button class="btn sm ghost" data-act="btoff">Desconectar</button></div>`
   :BT.state==='wait'?`<div class="geo wait"><div class="geo-dot"></div><div><b>Conectando à impressora…</b><div class="mini">Deixe a impressora ligada e perto do aparelho.</div></div></div>`
   :`<div class="geo wait"><div><b>${I('printer')} Impressora Bluetooth</b><div class="mini">${nm?'Última impressora: <b>'+esc(nm)+'</b>. Toque em Conectar sempre que abrir o app.':'Ligue a impressora térmica e toque em Conectar. Escolha a impressora na lista.'}</div></div><button class="btn sm" data-act="bton">${nm?'Reconectar':'Conectar'}</button></div>`;
  el.innerHTML=bt+`<label class="opt"><span><b>Imprimir o cupom ao aceitar o pedido</b><small class="mini" style="display:block">Vale também para pedido de balcão. Fica salvo neste aparelho.</small></span><input type="checkbox" id="pr-auto" ${LS.get('lb_autoprint',false)?'checked':''}></label>
  <div class="f"><label for="pr-paper">Largura do papel</label><select id="pr-paper"><option value="80" ${W==='80'?'selected':''}>80 mm (impressora térmica padrão)</option><option value="58" ${W==='58'?'selected':''}>58 mm (impressora pequena / Bluetooth)</option></select></div>
  <div class="mini">Sem impressora Bluetooth conectada, o botão Imprimir abre a janela de impressão comum do aparelho.</div>`;
  $('#pr-auto').addEventListener('change',e=>{LS.set('lb_autoprint',e.target.checked);e.target.closest('.opt').classList.toggle('on',e.target.checked);toast(e.target.checked?'O cupom vai imprimir ao aceitar cada pedido':'Impressão automática desligada')});
  $('#pr-auto').closest('.opt').classList.toggle('on',$('#pr-auto').checked);
  $('#pr-paper').addEventListener('change',e=>{LS.set('lb_paper',e.target.value);toast('Papel de '+e.target.value+' mm')})}
/* ---------- impressora térmica Bluetooth (ESC/POS via Web Bluetooth) ---------- */
const BT={dev:null,ch:null,name:'',state:'off'};
const BT_SVC=['000018f0-0000-1000-8000-00805f9b34fb','e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455','0000ff00-0000-1000-8000-00805f9b34fb','0000ffe0-0000-1000-8000-00805f9b34fb','0000fee7-0000-1000-8000-00805f9b34fb','0000ae30-0000-1000-8000-00805f9b34fb','0000fff0-0000-1000-8000-00805f9b34fb'];
function btSet(st){BT.state=st;renderPrintBox()}
async function btFindChar(server){const svcs=await server.getPrimaryServices();
  for(const sv of svcs){try{for(const c of await sv.getCharacteristics()){if(c.properties.writeWithoutResponse||c.properties.write)return c}}catch(e){}}
  throw new Error('Esta impressora não aceitou a conexão. Verifique se ela é compatível com Bluetooth (BLE).')}
async function btConnect(dev){btSet('wait');try{const server=await dev.gatt.connect();BT.ch=await btFindChar(server);BT.dev=dev;BT.name=dev.name||'Impressora';LS.set('lb_btname',BT.name);
    dev.addEventListener('gattserverdisconnected',()=>{BT.ch=null;btSet('off');toast('Impressora Bluetooth desconectada')},{once:true});btSet('on');toast('Impressora conectada: '+BT.name)}
  catch(e){BT.ch=null;btSet('off');toast(e.message&&e.message.length<140?e.message:'Não foi possível conectar à impressora');console.warn(e)}}
async function btPick(){try{const dev=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:BT_SVC});await btConnect(dev)}
  catch(e){if(e&&e.name!=='NotFoundError')toast('Não foi possível abrir a lista de impressoras');btSet(BT.ch?'on':'off')}}
async function btAuto(){try{if(!navigator.bluetooth||!navigator.bluetooth.getDevices||BT.ch)return;const nm=LS.get('lb_btname','');if(!nm)return;
  const devs=await navigator.bluetooth.getDevices();const d=devs.find(x=>x.name===nm)||devs[0];if(d)await btConnect(d)}catch(e){}}
const ascii=t=>String(t==null?'':t).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\x20-\x7E]/g,'');
function escpos(o){const C=LS.get('lb_paper','80')==='58'?32:48,PK=isPick(o),dn=S.settings.drivers,out=[];
  const E=(...b)=>out.push(...b),T=t=>{for(const ch of ascii(t))out.push(ch.charCodeAt(0))},L=t=>{T(t);E(10)};
  const wrap=(t,w,ind='')=>{const words=ascii(t).split(' ');const lines=[];let cur='';words.forEach(wd=>{if((cur+' '+wd).trim().length>w){if(cur)lines.push(cur);cur=ind+wd}else cur=(cur?cur+' ':'')+wd});if(cur)lines.push(cur);return lines};
  const two=(a,b,w=C)=>{a=ascii(a);b=ascii(b);const sp=w-a.length-b.length;if(sp>=1)return [a+' '.repeat(sp)+b];return wrap(a,w).concat([' '.repeat(Math.max(0,w-b.length))+b])};
  const hr=()=>L('-'.repeat(C)),bold=v=>E(27,69,v?1:0),size=v=>E(29,33,v),center=v=>E(27,97,v?1:0);
  E(27,64);center(1);bold(1);L(($('.brandmark b')||{}).textContent||'');bold(0);
  L(new Date(o.createdAt).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}));hr();
  size(17);bold(1);L('PEDIDO #'+o.code);size(0);L((o.mode==='balcao'?'BALCAO':PK?'RETIRADA NO LOCAL':'ENTREGA')+(o.grp?' - GRUPO':''));bold(0);center(0);hr();
  wrap('Cliente: '+o.customer.name,C).forEach(L);if(o.customer.phone)L('Fone: '+fmtPhone(o.customer.phone));
  if(!PK){wrap('End.: '+o.addr.street+', '+o.addr.number,C).forEach(L);wrap('Bairro: '+o.addr.bairro,C).forEach(L);if(o.addr.comp)wrap('Compl.: '+o.addr.comp,C).forEach(L);if(o.driver!=null&&dn[o.driver])L('Motoboy: '+dn[o.driver])}
  hr();let lastP=null;
  o.items.forEach(it=>{if(it.person&&it.person!==lastP){lastP=it.person;bold(1);L('> '+it.person.toUpperCase());bold(0)}
    bold(1);size(1);wrap(it.qty+'x '+it.name,Math.floor(C)).forEach(L);size(0);bold(0);
    (it.extras||[]).forEach(x=>wrap('  + '+x,C,'    ').forEach(L));bold(1);(it.removed||[]).forEach(x=>wrap('  SEM '+x,C,'    ').forEach(L));
    if(it.note)wrap('  OBS: '+it.note,C,'    ').forEach(L);bold(0);two('',money(it.unit*it.qty)).forEach(L)});
  hr();two('Subtotal',money(o.subtotal)).forEach(L);two(PK?'Retirada':'Taxa de entrega',PK?'GRATIS':money(o.fee)).forEach(L);
  bold(1);size(1);two('TOTAL',money(o.total),C).forEach(L);size(0);
  const pay=o.pay.method==='pix'?(o.pixPaid?'PIX - PAGO':'PIX - CONFIRMAR PAGAMENTO'):o.pay.method==='dinheiro'?'DINHEIRO NA '+(PK?'RETIRADA':'ENTREGA')+(o.pay.change?' - TROCO P/ '+money(o.pay.change)+' (devolver '+money(Math.max(0,o.pay.change-o.total))+')':''):'CARTAO NA '+(PK?'RETIRADA':'ENTREGA');
  wrap(pay,C).forEach(L);bold(0);hr();center(1);L('Impresso as '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}));center(0);
  E(10,10,10,10);E(29,86,66,0);return new Uint8Array(out)}
async function btWrite(data){const ch=BT.ch,n=100;for(let i=0;i<data.length;i+=n){const part=data.slice(i,i+n);
  if(ch.properties.writeWithoutResponse&&ch.writeValueWithoutResponse)await ch.writeValueWithoutResponse(part);else await ch.writeValue(part);await new Promise(r=>setTimeout(r,20))}}
async function btPrint(o){await btWrite(escpos(o));toast('Cupom do pedido #'+o.code+' enviado para a impressora')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=bton],[data-act=btoff],[data-act=bttest]');if(!b)return;const a=b.dataset.act;
  if(a==='bton')btPick();else if(a==='btoff'){try{BT.dev&&BT.dev.gatt.disconnect()}catch(x){}BT.ch=null;btSet('off')}
  else{const t={code:'TESTE',createdAt:Date.now(),mode:'retirada',customer:{name:'Teste de impressao',phone:''},addr:{},items:[{name:'X-Tudo',qty:1,unit:20,extras:['Bacon'],removed:['cebola'],note:'Teste'}],subtotal:20,fee:0,total:20,pay:{method:'pix'},pixPaid:true,history:[]};
    btPrint(t).catch(x=>{console.warn(x);toast('A impressora não respondeu')})}});
setTimeout(btAuto,1500);
setInterval(renderPrintBox,1000);setTimeout(renderPrintBox,300);

/* ------------------------------ painel administrativo e relatórios ------------------------------ */
const REP={per:LS.get('lb_rper','7'),d1:null,d2:null,data:null,busy:false};
const ymd=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};
const brD=s=>{const [y,m,d]=s.split('-');return d+'/'+m};
const brDY=s=>{const [y,m,d]=s.split('-');return d+'/'+m+'/'+y};
function repRange(){const t=new Date();t.setHours(12,0,0,0);const k=REP.per;
  if(k==='hoje')return [ymd(t),ymd(t)];
  if(k==='7'){const a=new Date(t);a.setDate(a.getDate()-6);return [ymd(a),ymd(t)]}
  if(k==='30'){const a=new Date(t);a.setDate(a.getDate()-29);return [ymd(a),ymd(t)]}
  if(k==='mes'){const a=new Date(t.getFullYear(),t.getMonth(),1,12);return [ymd(a),ymd(t)]}
  if(k==='mesant'){const a=new Date(t.getFullYear(),t.getMonth()-1,1,12),b=new Date(t.getFullYear(),t.getMonth(),0,12);return [ymd(a),ymd(b)]}
  return [REP.d1||ymd(t),REP.d2||ymd(t)]}
async function repLoad(){const el=$('#rep');if(!el||!isLoja()||REP.busy)return;REP.busy=true;
  const [d1,d2]=repRange();REP.cur=[d1,d2];if(!REP.data)el.innerHTML=repHead()+'<div class="rep-empty">Carregando relatório…</div>';
  const[{data,error},ex]=await Promise.all([sb.rpc('sales_report',{d1,d2}),sb.rpc('sales_extra',{d1,d2})]);REP.busy=false;REP.extra=ex&&!ex.error?ex.data:null;
  if(error){el.innerHTML=repHead()+`<div class="rep-empty">Não foi possível carregar o relatório. ${esc(error.message||'')}</div>`;return}
  REP.data=data;repRender()}
function repHead(){const P=[['hoje','Hoje'],['7','7 dias'],['30','30 dias'],['mes','Este mês'],['mesant','Mês passado'],['custom','Escolher datas']];
  const [d1,d2]=REP.cur||repRange();
  return `<div class="rep-per" role="tablist" aria-label="Período do relatório">${P.map(([k,l])=>`<button data-rper="${k}" class="${REP.per===k?'on':''}" aria-selected="${REP.per===k}">${l}</button>`).join('')}</div>
  ${REP.per==='custom'?`<div class="rep-range"><div class="f"><label for="rp-d1">De</label><input type="date" id="rp-d1" value="${d1}"></div><div class="f"><label for="rp-d2">Até</label><input type="date" id="rp-d2" value="${d2}"></div><button class="btn sm" data-act="rpgo">Ver</button></div>`:''}`}
function pct(a,b){if(!b)return '';const p=Math.round((a-b)/b*100);return `<span class="dl ${p>=0?'up':'down'}">${p>=0?'▲':'▼'} ${Math.abs(p)}% vs. período anterior</span>`}
const MLAB={pix:'Pix',dinheiro:'Dinheiro',cartao:'Cartão'},MODE={entrega:'Entrega',retirada:'Retirada no local',balcao:'Balcão'},WD=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
function bars(rows,lab,val,opt={}){const W=420,H=Math.round((opt.h||190)*.78),pl=4,pr=4,pt=20,pb=22,n=rows.length;if(!n)return '';
  const mx=Math.max(1,...rows.map(val)),bw=(W-pl-pr)/n,gap=Math.min(6,bw*.25),y=v=>pt+(H-pt-pb)*(1-v/mx);
  const every=Math.ceil(n/(opt.maxLabels||12)),best=rows.reduce((a,r,i)=>val(r)>val(rows[a])?i:a,0);
  let g=`<line x1="${pl}" x2="${W-pr}" y1="${H-pb}" y2="${H-pb}" stroke="var(--line)"/>`;
  rows.forEach((r,i)=>{const v=val(r),x=pl+i*bw+gap/2,w=Math.max(1,bw-gap),yy=y(v),on=v>0&&i===best;
    g+=`<rect x="${x.toFixed(1)}" y="${yy.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(0,H-pb-yy).toFixed(1)}" rx="${Math.min(4,w/3).toFixed(1)}" fill="${on?'var(--brand)':'color-mix(in srgb,var(--brand) 45%,var(--surface2))'}"><title>${esc(lab(r))}: ${esc(opt.fmt?opt.fmt(v):String(v))}</title></rect>`;
    if(on)g+=`<text x="${(x+w/2).toFixed(1)}" y="${(yy-6).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${esc(opt.fmt?opt.fmt(v):String(v))}</text>`;
    if(i%every===0||i===n-1&&n<=31)g+=`<text x="${(x+w/2).toFixed(1)}" y="${H-6}" text-anchor="middle" font-size="11.5" fill="var(--muted)">${esc(lab(r))}</text>`});
  return `<div class="rchart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.title||'')}">${g}</svg></div>`}
function rlist(rows,name,val,sub,fmt){if(!rows.length)return '<div class="mini">Sem dados no período.</div>';const mx=Math.max(1,...rows.map(val));
  return `<div class="rlist">${rows.map((r,i)=>`<div class="rrow"><span class="nm">${i+1}. ${esc(name(r))}</span><span class="vl">${fmt(val(r))}</span><span class="rbar"><i style="width:${(val(r)/mx*100).toFixed(1)}%"></i></span>${sub?`<span class="sb">${sub(r)}</span>`:''}</div>`).join('')}</div>`}
function repRender(){const el=$('#rep'),D=REP.data;if(!el||!D)return;const K=D.kpi,[d1,d2]=REP.cur,one=d1===d2,cnt=n=>n+(n===1?' pedido':' pedidos');
  const per=one?brDY(d1):brDY(d1)+' a '+brDY(d2);
  let h=repHead()+`<div class="mini">Período: <b>${per}</b>. Pedidos cancelados não entram no faturamento.</div>
  <div class="kpis">
   <div class="kpi"><small>Faturamento</small><b>${money(K.revenue)}</b>${pct(+K.revenue,+K.prev_revenue)||'<span class="dl mut">&nbsp;</span>'}</div>
   <div class="kpi"><small>Pedidos</small><b>${K.orders}</b>${pct(+K.orders,+K.prev_orders)||'<span class="dl mut">&nbsp;</span>'}</div>
   <div class="kpi"><small>Ticket médio</small><b>${money(K.avg)}</b><span class="dl mut">por pedido</span></div>
   <div class="kpi"><small>Itens vendidos</small><b>${K.items}</b><span class="dl mut">${K.customers} ${K.customers===1?'cliente':'clientes'} do app</span></div>
   <div class="kpi"><small>Taxas de entrega</small><b>${money(K.fees)}</b><span class="dl mut">incluídas no faturamento</span></div>
   <div class="kpi"><small>Cancelados</small><b>${K.canceled}</b><span class="dl ${K.canceled?'down':'mut'}">${K.canceled?money(K.canceled_value)+' perdidos':'nenhum'}</span></div>
  </div>`;
  h=h.replace('<div class="kpis">',repGoal()+'<div class="kpis">');
  if(!K.orders){el.innerHTML=h+'<div class="rep-empty">Nenhuma venda neste período.</div>'+repCsvBtn();return}
  h+=repOps();
  h+='<div class="rgrid">';
  if(!one)h+=`<div class="rcard"><h3>Vendas por dia</h3><div class="lead">Faturamento de cada dia. A barra destacada é o melhor dia.</div>${bars(D.by_day,r=>brD(r.d),r=>+r.revenue,{fmt:money,title:'Vendas por dia',maxLabels:7})}</div>`;
  const hrs=D.by_hour.filter(r=>r.orders>0),h0=hrs.length?Math.max(0,Math.min(...hrs.map(r=>r.h))-1):0,h1=hrs.length?Math.min(23,Math.max(...hrs.map(r=>r.h))+1):23;
  h+=`<div class="rcard"><h3>Horário de pico</h3><div class="lead">Quantidade de pedidos por hora do dia.</div>${bars(D.by_hour.filter(r=>r.h>=h0&&r.h<=h1),r=>r.h+'h',r=>r.orders,{fmt:v=>cnt(v),title:'Pedidos por hora',maxLabels:8,h:170})}</div>`;
  if(!one)h+=`<div class="rcard"><h3>Dias da semana</h3><div class="lead">Pedidos por dia da semana no período.</div>${bars(D.by_weekday,r=>WD[r.w],r=>r.orders,{fmt:v=>cnt(v),title:'Pedidos por dia da semana',h:160})}</div>`;
  h+='</div>';
  h+=`<div class="rgrid">
   <div class="rcard"><h3>Mais vendidos</h3>${rlist(D.products,r=>r.name,r=>+r.qty,r=>`<span>${money(r.revenue)}</span>`,v=>v+' un.')}</div>
   <div class="rcard"><h3>Formas de pagamento</h3>${rlist(D.payments,r=>MLAB[r.method]||r.method,r=>+r.revenue,r=>`<span>${cnt(r.orders)}</span><span>${Math.round(r.revenue/K.revenue*100)}%</span>`,money)}
     <h3 style="margin-top:6px">Tipo de pedido</h3>${rlist(D.modes,r=>MODE[r.mode]||r.mode,r=>+r.orders,r=>`<span>${money(r.revenue)}</span><span>${Math.round(r.orders/K.orders*100)}%</span>`,v=>cnt(v))}</div>
   <div class="rcard"><h3>Bairros que mais pedem</h3>${rlist(D.bairros,r=>r.bairro,r=>+r.orders,r=>`<span>${money(r.revenue)}</span><span>taxas ${money(r.fees)}</span>`,v=>cnt(v))}</div>
   <div class="rcard"><h3>Entregas por motoboy</h3>${rlist(D.drivers,r=>r.name,r=>+r.deliveries,r=>`<span>taxas ${money(r.fees)}</span>`,v=>v+(v===1?' entrega':' entregas'))}</div>
   <div class="rcard"><h3>Melhores clientes</h3>${rlist(D.customers,r=>r.name||'Cliente',r=>+r.revenue,r=>`<span>${cnt(r.orders)}${r.phone?' · '+esc(fmtPhone(r.phone)):''}</span><span>último ${new Date(r.last).toLocaleDateString('pt-BR')}</span>`,money)}</div>
  </div>`+repCsvBtn();
  el.innerHTML=h}
const repCsvBtn=()=>`<div><button class="btn ghost" data-act="rpcsv">${I('receipt')} Baixar planilha do período (.csv)</button><div class="mini" style="margin-top:6px">Abre no Excel ou no Google Planilhas, com um pedido por linha.</div></div>`;
async function repCsv(btn){const [d1,d2]=REP.cur||repRange();btn.disabled=true;const{data,error}=await sb.rpc('orders_in_range',{d1,d2});btn.disabled=false;
  if(error){dbFail(error);return}const q=v=>{v=v==null?'':String(v);return /[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v},n=v=>String((+v||0).toFixed(2)).replace('.',',');
  const L=[['Pedido','Data','Hora','Status','Tipo','Cliente','WhatsApp','Bairro','Itens','Subtotal','Taxa','Total','Pagamento','Pago','Motoboy'].join(';')];
  const dn={};S.drivers.forEach(d=>dn[d.id]=d.name);
  (data||[]).forEach(o=>{const t=new Date(o.created_at);L.push([o.code,t.toLocaleDateString('pt-BR'),t.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}),STATUS[o.status]||o.status,MODE[o.mode]||o.mode,(o.customer||{}).name,(o.customer||{}).phone,(o.addr||{}).bairro,
    (o.items||[]).map(i=>i.qty+'x '+i.name+((i.extras||[]).length?' (+'+i.extras.join(', ')+')':'')).join(' | '),n(o.subtotal),n(o.fee),n(o.total),MLAB[(o.pay||{}).method]||'',o.paid||o.pix_paid?'Sim':'Não',dn[o.driver]||''].map(q).join(';'))});
  const blob=new Blob(['﻿'+L.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='relatorio-'+d1+'-a-'+d2+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
  toast((data||[]).length+' pedidos na planilha')}
document.addEventListener('click',e=>{const p=e.target.closest('[data-rper]');if(p){REP.per=p.dataset.rper;LS.set('lb_rper',REP.per);if(REP.per==='custom'){REP.cur=repRange();$('#rep').innerHTML=repHead()+($('#rep .kpis')?'':'');if(REP.data)repRender()}else repLoad();return}
  const b=e.target.closest('[data-act=rpgo],[data-act=rpcsv]');if(!b)return;
  if(b.dataset.act==='rpgo'){const a=$('#rp-d1').value,z=$('#rp-d2').value;if(!a||!z||z<a){toast('Escolha a data inicial e a final');return}REP.d1=a;REP.d2=z;repLoad()}else repCsv(b)});
setInterval(()=>{if(ktab==='painel'&&isLoja()&&!document.hidden&&REP.per==='hoje')repLoad()},60000);
setTimeout(()=>{if(ktab==='painel')repLoad()},1200);

/* ---------- painel: meta, caixa, tempos e clientes ---------- */
function repGoal(){const X=REP.extra;if(!X)return '';const M=X.month,g=+X.goal||0,rev=+M.revenue,proj=M.day?rev/M.day*M.days:0,left=Math.max(0,M.days-M.day);
  const mes=new Date().toLocaleDateString('pt-BR',{month:'long'});
  if(REP.editGoal||!g)return `<div class="rcard goal"><div class="goal-h"><h3>Meta de faturamento de ${mes}</h3></div>
    <div class="mini">${g?'Altere a meta do mês.':'Defina quanto quer faturar no mês para acompanhar o progresso e a previsão.'} Até agora: <b>${money(rev)}</b> em ${M.orders} pedidos.</div>
    <div class="rep-range"><div class="f"><label for="rp-goal">Meta do mês (R$)</label><input id="rp-goal" inputmode="decimal" placeholder="Ex.: 15.000" value="${g?String(g).replace('.',','):''}"></div><button class="btn sm" data-act="rpgoal">Salvar meta</button>${g?'<button class="btn sm ghost" data-act="rpgoalx">Cancelar</button>':''}</div></div>`;
  const p=Math.min(100,rev/g*100),pp=Math.min(100,proj/g*100),ok=rev>=g,need=left?Math.max(0,g-rev)/left:0;
  return `<div class="rcard goal"><div class="goal-h"><h3>Meta de ${mes}: ${money(g)}</h3><button class="linkbtn" data-act="rpgoaledit">Alterar</button></div>
   <div class="goal-bar" role="img" aria-label="${Math.round(rev/g*100)}% da meta"><i style="width:${p.toFixed(1)}%"></i><span style="left:${pp.toFixed(1)}%" title="Previsão"></span></div>
   <div class="goal-n"><div><b>${money(rev)}</b><small>faturado (${Math.round(rev/g*100)}%)</small></div><div><b>${money(proj)}</b><small>previsão para o mês</small></div><div><b>${ok?'Meta batida!':money(Math.max(0,g-rev))}</b><small>${ok?'parabéns':'faltam'}</small></div></div>
   <div class="mini">${ok?'Você já passou da meta deste mês.':left?`Para bater a meta, venda em média <b>${money(need)}</b> por dia nos ${left} dias que faltam.`:'Último dia do mês.'} A linha fina na barra é a previsão, pelo ritmo de vendas até hoje.</div></div>`}
function repOps(){const X=REP.extra,D=REP.data;if(!X)return '';const C=X.cash,T=X.times,L=X.clients,K=D.kpi;
  const dr=D.drivers||[],rep=dr.reduce((a,r)=>a+(+r.fees),0),tm=v=>v==null?'—':v<60?v+' min':Math.floor(v/60)+'h'+String(v%60).padStart(2,'0');
  return `<div class="rgrid">
   <div class="rcard"><div class="goal-h"><h3>Fechamento de caixa</h3><button class="btn sm ghost" data-act="rpprint">${I('printer')} Imprimir</button></div>
    <div class="cash">
     <div><span>${I('pix')} Pix recebido</span><b>${money(C.pix_ok)}</b></div>
     <div class="${C.pix_pending_n?'warn':''}"><span>${I('pix')} Pix a confirmar (${C.pix_pending_n})</span><b>${money(C.pix_pending)}</b></div>
     <div><span>${I('cash')} Dinheiro</span><b>${money(C.dinheiro)}</b></div>
     <div><span>${I('card')} Cartão</span><b>${money(C.cartao)}</b></div>
     <div class="tot"><span>Total vendido</span><b>${money(K.revenue)}</b></div>
     ${C.open_n?`<div class="mut"><span>Ainda em andamento (${C.open_n})</span><b>${money(C.open)}</b></div>`:''}
     ${rep?`<div class="mut"><span>${I('moto')} Taxas de entrega dos motoboys</span><b>${money(rep)}</b></div>`:''}
    </div>${C.pix_pending_n?'<div class="mini">Confira no banco os Pix a confirmar e marque "Confirmar Pix recebido" em cada pedido.</div>':''}</div>
   <div class="rcard"><h3>Tempo médio</h3><div class="times">
     <div><b>${tm(T.prep)}</b><small>do pedido até ficar pronto</small></div>
     <div><b>${tm(T.route)}</b><small>na rua com o motoboy</small></div>
     <div><b>${tm(T.total)}</b><small>do pedido até a entrega</small></div></div>
    <div class="mini">Calculado pelos horários em que cada pedido mudou de etapa${T.n?' ('+T.n+' pedidos)':''}.</div>
    <h3 style="margin-top:4px">Clientes</h3><div class="times">
     <div><b>${L.new}</b><small>novos (1º pedido)</small></div><div><b>${L.returning}</b><small>voltaram a pedir</small></div><div><b>${L.counter}</b><small>pedidos de balcão</small></div></div></div>
  </div>`}
function repPrint(){const D=REP.data,X=REP.extra;if(!D)return;const [d1,d2]=REP.cur,K=D.kpi,C=X?X.cash:null;
  const L=[{t:($('.brandmark b')||{}).textContent||'',c:1,b:1},{t:'FECHAMENTO DE CAIXA',c:1,b:1,big:1},{t:d1===d2?brDY(d1):brDY(d1)+' a '+brDY(d2),c:1},{hr:1},
    {two:['Pedidos',String(K.orders)]},{two:['Itens vendidos',String(K.items)]},{two:['Ticket medio',money(K.avg)]},{hr:1}];
  if(C){L.push({two:['Pix recebido',money(C.pix_ok)]},{two:['Pix a confirmar ('+C.pix_pending_n+')',money(C.pix_pending)]},{two:['Dinheiro',money(C.dinheiro)]},{two:['Cartao',money(C.cartao)]})}
  L.push({hr:1},{two:['TOTAL VENDIDO',money(K.revenue)],b:1,big2:1},{two:['Taxas de entrega',money(K.fees)]},{two:['Cancelados ('+K.canceled+')',money(K.canceled_value)]});
  if((D.drivers||[]).length){L.push({hr:1},{t:'MOTOBOYS',b:1});D.drivers.forEach(r=>L.push({two:[r.name+' ('+r.deliveries+')',money(r.fees)]}))}
  if((D.products||[]).length){L.push({hr:1},{t:'MAIS VENDIDOS',b:1});D.products.slice(0,8).forEach(r=>L.push({two:[r.qty+'x '+r.name,money(r.revenue)]}))}
  L.push({hr:1},{t:'Impresso em '+new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}),c:1});
  printLines(L)}
function printLines(L){if(BT.ch){const C=LS.get('lb_paper','80')==='58'?32:48,out=[],E=(...b)=>out.push(...b),T=t=>{for(const ch of ascii(t))out.push(ch.charCodeAt(0))};
    E(27,64);L.forEach(l=>{if(l.hr){T('-'.repeat(C));E(10);return}E(27,97,l.c?1:0);E(27,69,l.b?1:0);E(29,33,l.big?17:l.big2?1:0);
      if(l.two){let a=ascii(l.two[0]),b=ascii(l.two[1]);const w=l.big?C/2:C;if(a.length+b.length+1>w)a=a.slice(0,Math.max(1,w-b.length-1));T(a+' '.repeat(Math.max(1,w-a.length-b.length))+b)}else T(l.t);E(10)});
    E(27,69,0);E(29,33,0);E(27,97,0);E(10,10,10,10);E(29,86,66,0);
    btWrite(new Uint8Array(out)).then(()=>toast('Fechamento enviado para a impressora')).catch(()=>{toast('Falha na impressora Bluetooth');sysLines(L)});return}
  sysLines(L)}
function sysLines(L){const html=L.map(l=>l.hr?'<hr>':l.two?`<div class="row${l.b?' tot':''}"><span>${esc(l.two[0])}</span><span>${esc(l.two[1])}</span></div>`:`<div class="${l.c?'c ':''}${l.big?'big':l.b?'md':''}">${esc(l.t)}</div>`).join('');
  const fake={code:'',createdAt:Date.now(),mode:'retirada',customer:{name:''},addr:{},items:[],subtotal:0,fee:0,total:0,pay:{method:'pix'},history:[]};
  sysPrint(fake);const a=$('#printArea');if(a)a.innerHTML=html}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act=rpgoal],[data-act=rpgoalx],[data-act=rpgoaledit],[data-act=rpprint]');if(!b)return;const a=b.dataset.act;
  if(a==='rpgoaledit'){REP.editGoal=true;repRender();const i=$('#rp-goal');if(i)i.focus();return}
  if(a==='rpgoalx'){REP.editGoal=false;repRender();return}
  if(a==='rpprint'){repPrint();return}
  const raw=($('#rp-goal').value||'').replace(/[^\d,\.]/g,'').replace(/\./g,'').replace(',','.'),v=Math.round(parseFloat(raw)*100)/100;
  if(!(v>0)){toast('Digite a meta em reais, por exemplo 15.000');return}
  b.disabled=true;const{error}=await sb.rpc('set_revenue_goal',{v});b.disabled=false;if(error){dbFail(error);return}
  REP.editGoal=false;if(REP.extra)REP.extra.goal=v;toast('Meta do mês: '+money(v));repRender()});
})();