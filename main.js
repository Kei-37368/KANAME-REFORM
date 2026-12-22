{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// menu
const mb = $('menuBtn'), sp = $('spnav');
if (mb && sp) mb.addEventListener('click', () => { const o = sp.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
if (sp) sp.addEventListener('click', e => { if (e.target.tagName === 'A') { sp.classList.remove('open'); mb && mb.setAttribute('aria-expanded', false); } });

// menu & price data
const MENU = [
  {k:'toilet', name:'トイレ交換', from:15, lo:15, hi:30, days:'1日', cat:'水まわり'},
  {k:'kitchen', name:'キッチン交換', from:70, lo:70, hi:150, days:'3〜5日', cat:'水まわり'},
  {k:'bath', name:'浴室（ユニットバス）交換', from:80, lo:80, hi:150, days:'4〜6日', cat:'水まわり'},
  {k:'wall', name:'外壁塗装（30坪の目安）', from:90, lo:90, hi:160, days:'10〜14日', cat:'外壁・屋根'},
  {k:'roof', name:'屋根塗装・修理', from:50, lo:50, hi:120, days:'5〜10日', cat:'外壁・屋根'},
  {k:'hand', name:'手すり取り付け・段差解消', from:2, lo:2, hi:15, days:'半日〜', cat:'手すり・段差'}
];
const pl = $('priceList');
if (pl) pl.innerHTML = MENU.map(m => `<div class="price"><b>${esc(m.name)}</b><span class="yen">${m.from}<small>万円〜</small></span><span class="days">工期の目安 ${esc(m.days)}</span></div>`).join('');

// simulator
const st = $('simType');
if (st) {
  st.innerHTML = MENU.map(m => `<option value="${m.k}"${m.k==='bath'?' selected':''}>${esc(m.name)}</option>`).join('');
  const round = (v, small) => small ? Math.max(1, Math.round(v)) : Math.round(v / 5) * 5;
  const calc = () => {
    const m = MENU.find(x => x.k === st.value), g = +$('simGrade').value, a = +$('simAge').value;
    const small = m.hi < 40;
    const lo = round(m.lo * g * a, small), hi = round(m.hi * g * a, small);
    $('simAmt').textContent = `${lo}万円〜${hi}万円`;
    const pick = {type: m.name, grade: $('simGrade').selectedOptions[0].text, age: $('simAge').selectedOptions[0].text, amount: `${lo}万円〜${hi}万円`};
    try { sessionStorage.setItem('kanameSim', JSON.stringify(pick)); } catch (e) {}
  };
  ['simType','simGrade','simAge'].forEach(id => $(id).addEventListener('change', calc));
  calc();
}

// works data
const WORKS = [
  {area:'旭市', who:'Y様邸', name:'浴室リフォーム', cat:'水まわり', days:'5日', cost:'98万円', img:'work-bath.jpg', text:'タイルの寒いお風呂を、断熱材入りのユニットバスに。冬でもヒヤッとしなくなりました。', voice:'朝晩のお風呂が楽しみになりました。', top:true},
  {area:'匝瑳市', who:'K様邸', name:'外壁・屋根塗装', cat:'外壁・屋根', days:'12日', cost:'138万円', img:'work-wall.jpg', text:'海風で傷んだ外壁を、塩害に強い塗料で塗り直しました。', voice:'色選びの相談にも乗ってもらえました。', top:true},
  {area:'銚子市', who:'S様邸', name:'手すり・段差解消', cat:'手すり・段差', days:'1日', cost:'18万円（自己負担1割）', img:'work-hand.jpg', text:'玄関と廊下に手すりを付け、段差をスロープに。介護保険を使い、自己負担は1割で済みました。', voice:'申請の手続きまで手伝ってもらえて助かりました。', top:true},
  {area:'香取市', who:'M様邸', name:'キッチン交換', cat:'水まわり', days:'4日', cost:'86万円', img:'work-kitchen.jpg', text:'壁付けの古いキッチンを、収納の多いシステムキッチンに交換しました。', voice:'引き出しが使いやすく、片付けが楽になりました。'},
  {area:'旭市', who:'T様邸', name:'トイレ交換', cat:'水まわり', days:'1日', cost:'21万円', img:'work-toilet.jpg', text:'和式のトイレを洋式に。床と壁も張り替え、明るい空間になりました。', voice:'1日で終わって驚きました。'},
  {area:'東庄町', who:'H様邸', name:'和室を洋室に', cat:'内装', days:'6日', cost:'72万円', img:'work-room.jpg', text:'使っていない和室を、フローリングの洋室に。在宅ワークの部屋として使われています。', voice:'見違えるほど明るい部屋になりました。'}
];
const card = w => `<article class="work"><div class="ph pic shot"><img src="img/${esc(w.img)}" alt="${esc(w.area)}の${esc(w.name)}の仕上がりイメージ" loading="lazy" width="1280" height="853"></div><div class="body"><div class="tag"><i>${esc(w.cat)}</i><span>${esc(w.area)}　${esc(w.who)}</span></div><h3>${esc(w.name)}</h3><p>${esc(w.text)}</p><dl><dt>工期</dt><dd>${esc(w.days)}</dd><dt>費用</dt><dd>${esc(w.cost)}</dd><dt>お客様</dt><dd>${esc(w.voice)}</dd></dl></div></article>`;
const wt = $('worksTop');
if (wt) wt.innerHTML = WORKS.filter(w => w.top).map(card).join('');
const wa = $('worksAll'), fl = $('filters');
if (wa && fl) {
  const cats = ['すべて', '水まわり', '外壁・屋根', '手すり・段差', '内装'];
  let cur = 'すべて';
  const draw = () => {
    fl.innerHTML = cats.map(c => `<button type="button" data-c="${esc(c)}" aria-pressed="${c===cur}">${esc(c)}</button>`).join('');
    wa.innerHTML = WORKS.filter(w => cur === 'すべて' || w.cat === cur).map(card).join('');
  };
  fl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur = b.dataset.c; draw(); } });
  draw();
}

// contact form
const kinds = $('kinds');
if (kinds) {
  const ks = ['水まわり', '外壁・屋根', '雨漏り', '手すり・段差', '内装', 'その他'];
  kinds.innerHTML = ks.map((k, i) => `<label><input type="checkbox" id="k${i}" value="${esc(k)}">${esc(k)}</label>`).join('');
  let pick = null;
  try { pick = JSON.parse(sessionStorage.getItem('kanameSim') || 'null'); } catch (e) {}
  if (pick && pick.type) {
    const c = $('carry');
    c.textContent = `かんたん試算の内容：${pick.type}／${pick.grade}／築${pick.age.replace(/^築/, '')}　おおよそ ${pick.amount}`;
    c.classList.add('show');
    const map = {'トイレ':'水まわり','キッチン':'水まわり','浴室':'水まわり','外壁':'外壁・屋根','屋根':'外壁・屋根','手すり':'手すり・段差'};
    const hit = Object.keys(map).find(w => pick.type.includes(w));
    if (hit) kinds.querySelectorAll('input').forEach(i => { if (i.value === map[hit]) i.checked = true; });
  }
  const ph = $('fPhoto'), th = $('thumbs');
  ph.addEventListener('change', () => {
    const files = [...ph.files].slice(0, 3);
    th.innerHTML = '';
    files.forEach(f => { const img = document.createElement('img'); img.alt = '選んだ写真'; img.src = URL.createObjectURL(f); th.appendChild(img); });
    if (ph.files.length > 3) $('ferr').textContent = '写真は3枚までです。最初の3枚を使います。';
  });
  $('cform').addEventListener('submit', e => {
    e.preventDefault();
    const miss = [['fName','お名前'],['fTel','電話番号'],['fCity','お住まいの市町村']].filter(([id]) => !$(id).value.trim()).map(x => x[1]);
    if (miss.length) { $('ferr').textContent = `${miss.join('・')}を入力してください。`; $(miss.length && ['fName','fTel','fCity'].find(id => !$(id).value.trim())).focus(); return; }
    $('ferr').textContent = '';
    $('cform').reset(); th.innerHTML = '';
    try { sessionStorage.removeItem('kanameSim'); } catch (e) {}
    $('carry').classList.remove('show');
    const d = $('done'); d.classList.add('show'); d.focus();
  });
}
}
