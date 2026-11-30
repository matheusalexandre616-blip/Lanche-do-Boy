// Gera uma cópia "white label" do app em ./dist para outra lanchonete.
// Uso (no Vercel do cliente): Build Command = node brand/build.js demo · Output Directory = dist
// O site principal (Lanches do Boy) não usa este script e continua igual.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), brand = process.argv[2] || 'demo';
const B = require(`./${brand}/brand.json`), BD = path.join(__dirname, brand), OUT = path.join(ROOT, 'dist');

fs.rmSync(OUT, { recursive: true, force: true });
const skip = new Set(['.git', 'brand', 'dist', 'api', 'node_modules', 'README.md', '591.supabase.js']);
(function copy(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    if (skip.has(f)) continue;
    const s = path.join(src, f), d = path.join(dst, f);
    fs.statSync(s).isDirectory() ? copy(s, d) : fs.copyFileSync(s, d);
  }
})(ROOT, OUT);

// Logo, ícones e fotos da marca
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(BD, f)).toString('base64');
fs.writeFileSync(path.join(OUT, 'assets.js'),
  `LOGO="${b64('logo.png')}";LOGO_SM="${b64('logo-sm.png')}";\nwindow.__applyAssets&&window.__applyAssets();\n`);
for (const f of ['icon-192.png', 'icon-512.png', 'apple-touch-icon.png']) fs.copyFileSync(path.join(BD, f), path.join(OUT, f));

// Textos e conexões
const swap = (file, pairs) => {
  const p = path.join(OUT, file); let t = fs.readFileSync(p, 'utf8');
  for (const [a, b] of pairs) { if (!t.includes(a)) continue; t = t.split(a).join(b); }
  fs.writeFileSync(p, t);
};
const common = [
  ['Lanches<br>do Boy', B.heroName],
  ['Avenida João XXIII, 439, Belo Horizonte, Brasil', B.addrFull],
  ['Avenida João XXIII, 439', B.addrShort],
  ['Av. João XXIII, 439', B.addrShort],
  ['João XXIII, 439', B.addrShort.replace(/^Av\.\s*/, '')],
  ['Desde 2014', B.since], ['desde 2014', B.since.toLowerCase()],
  ['O melhor sabor de BH', B.slogan],
  ['Lanches do Boy', B.name],
  ['LANCHES DO BOY', B.name.toUpperCase()],
  ['"Boy Loja"', '"'+(B.shortName||B.name)+' Loja"'], ['"Boy Moto"', '"'+(B.shortName||B.name)+' Moto"'], ['"Boy Motoboy"', '"'+(B.shortName||B.name)+' Moto"'],
  ['>LB</text>', '>'+(B.initials||'LB')+'</text>'],
  ['lanches-do-boy', B.slug],
  ['lat:-19.8415,lng:-43.9710', `lat:${B.lat},lng:${B.lng}`],
];
const SRC = { url: 'https://dvrupqsedmgqpfmoyivm.supabase.co', ref: 'dvrupqsedmgqpfmoyivm' };
swap('app.js', [
  [SRC.url, B.supabaseUrl],
  [/SB_KEY='[^']+'/.exec(fs.readFileSync(path.join(OUT, 'app.js'), 'utf8'))[0], `SB_KEY='${B.supabaseAnonKey}'`],
  ["const ADMIN_PANEL=true;", "const ADMIN_PANEL="+(B.adminPanel?'true':'false')+";"],
  ["const IG_URL='https://www.instagram.com/lanchesdo_boy/';", "const IG_URL='"+(B.instagram||'')+"';"],
  [/VAPID_PUB='[^']+'/.exec(fs.readFileSync(path.join(OUT, 'app.js'), 'utf8'))[0], `VAPID_PUB='${B.vapidPublic}'`],
  ...common,
]);
// Opcionais: categorias, cidade padrão e cores da marca
const extra = [];
if (B.cats) {
  extra.push(["const CATS=['Promoções','Lanches','Pratos','Bebidas'];", 'const CATS=' + JSON.stringify(['Promoções', ...B.cats.filter(c => c !== 'Promoções')]) + ';']);
  extra.push(["$('#ni-cat').value='Lanches'", "$('#ni-cat').value=" + JSON.stringify(B.cats[0])]);
}
if (B.city) {
  const cityName = B.city.split(' - ')[0];
  extra.push(['Belo Horizonte - MG', B.city], ["||'Belo Horizonte';", '||' + JSON.stringify(cityName) + ';'], ["pixCity:'BELO HORIZONTE'", 'pixCity:' + JSON.stringify(cityName.toUpperCase())], ["pix_city||'BELO HORIZONTE'", 'pix_city||' + JSON.stringify(cityName.toUpperCase())], ["v||'BELO HORIZONTE'", 'v||' + JSON.stringify(cityName.toUpperCase())]);
}
if (extra.length) swap('app.js', extra);
if (B.colors) for (const f of ['index.html', 'app.js']) swap(f, B.colors);

// Lovable Cloud: URL e chave vêm de /sb-config.js (gerado pelo projeto Lovable) e
// cadastro/exclusão de conta usam funções do banco no lugar das Edge Functions.
if (B.lovableCloud) {
  const p = path.join(OUT, 'app.js'); let t = fs.readFileSync(p, 'utf8');
  const must = (a, b) => { if (!t.includes(a)) throw new Error('Trecho não encontrado em app.js: ' + a.slice(0, 60)); t = t.split(a).join(b); };
  must(`const SB_URL='${B.supabaseUrl}',SB_KEY='${B.supabaseAnonKey}';`, "const SB_URL=(window.__SB||{}).url||'',SB_KEY=(window.__SB||{}).key||'';");
  must("const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});",
    "const sbFetch=(i,o={})=>{const h=new Headers(o.headers||(i instanceof Request?i.headers:undefined));if(h.get('Authorization')==='Bearer '+SB_KEY&&SB_KEY.startsWith('sb_'))h.delete('Authorization');h.set('apikey',SB_KEY);return fetch(i,{...o,headers:h})};\nconst sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true},global:{fetch:sbFetch}});");
  must("const rs=await fetch(SB_URL+'/functions/v1/signup',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY},body:JSON.stringify({login,password:pw,name:meta.name,phone:meta.phone,captcha:tsToken})});tsReset();\n    const j=await rs.json().catch(()=>({}));\n    if(!rs.ok)return{error:{message:j.error||'Não foi possível criar a conta.'}};",
    "const{error:se}=await sb.rpc('signup_client',{lg:login,pw,nm:meta.name||'',ph:meta.phone||''});tsReset();\n    if(se)return{error:{message:se.message||'Não foi possível criar a conta.'}};");
  must("const r=await fetch(SB_URL+'/functions/v1/delete-account',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+(session&&session.access_token)},body:'{}'});\n    const j=await r.json().catch(()=>({}));\n    if(!r.ok){b.disabled=false;toast(j.error||'Não foi possível excluir agora');return}",
    "const{error:de}=await sb.rpc('delete_my_account');\n    if(de){b.disabled=false;toast(de.message||'Não foi possível excluir agora');return}");
  fs.writeFileSync(p, t);
  swap('index.html', [['<script defer src="supabase.js"></script>', '<script src="/sb-config.js"></script>\n<script defer src="supabase.js"></script>']]);
}
// Sem bairros padrão do Lanche do Boy: só valem os bairros cadastrados no painel (tabela zones);
// o resto usa a taxa padrão. O mapa usa o endereço da loja quando não há bairro conhecido.
if (B.noDefaultBairros) {
  const p = path.join(OUT, 'app.js'); let t = fs.readFileSync(p, 'utf8');
  const i = t.indexOf('const BAIRROS=['), j = t.indexOf('];', i);
  if (i < 0 || j < 0) throw new Error('BAIRROS não encontrado em app.js');
  t = t.slice(0, i) + 'const BAIRROS=[' + t.slice(j);
  const k = 'BM[o.addr.bairro]||BAIRROS[0],';
  if (!t.includes(k)) throw new Error('ptOf não encontrado em app.js');
  t = t.split(k).join(`BM[o.addr.bairro]||BAIRROS[0]||{lat:${B.lat},lng:${B.lng}},`);
  fs.writeFileSync(p, t);
}
// Hospedagem estática fora da Lovable (ex.: Vercel): gera /sb-config.js, libera o host no CSP e copia as fotos.
if (B.lovableCloud && B.cloudUrl) {
  fs.writeFileSync(path.join(OUT, 'sb-config.js'), 'window.__SB=' + JSON.stringify({ url: B.cloudUrl, key: B.cloudKey }) + ';\n');
  const h = new URL(B.cloudUrl).host;
  swap('vercel.json', [['connect-src \'self\'', `connect-src 'self' https://${h} wss://${h}`]]);
}
const FD = path.join(BD, 'fotos');
if (fs.existsSync(FD)) { fs.mkdirSync(path.join(OUT, 'fotos'), { recursive: true }); for (const f of fs.readdirSync(FD)) fs.copyFileSync(path.join(FD, f), path.join(OUT, 'fotos', f)); }
for (const f of ['index.html', 'privacidade.html', 'sw.js', 'manifest.webmanifest', 'manifest-loja.webmanifest', 'manifest-moto.webmanifest']) swap(f, common);
const ref = new URL(B.supabaseUrl).hostname.split('.')[0];
swap('vercel.json', [[SRC.ref, ref]]);
if (B.themeColor) for (const f of ['manifest.webmanifest', 'manifest-loja.webmanifest', 'manifest-moto.webmanifest']) {
  const p = path.join(OUT, f), m = JSON.parse(fs.readFileSync(p, 'utf8')); m.theme_color = B.themeColor; fs.writeFileSync(p, JSON.stringify(m));
}
console.log('Marca', B.name, 'gerada em dist/');
