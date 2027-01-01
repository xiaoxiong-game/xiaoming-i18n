(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const P = {
    dechang: { name: '许德昌', rows: [['世次', '第二十一世　德字辈'], ['生', '甲申年十月初十'], ['卒', '己亥年（2019）冬月'], ['配', '周氏桂香，壬午年三月初三生'], ['子', '建国　建军'], ['女', '秀英（适程）　秀芝（适王）']] },
    guixiang: { name: '周桂香', rows: [['身份', '德昌公配'], ['生', '壬午年三月初三'], ['籍', '宁川县周家湾']] },
    jianguo: { name: '许建国', rows: [['世次', '第二十二世　建字辈'], ['父', '德昌公长子'], ['生', '丙午年腊月十八'], ['配', '李氏秋云'], ['子', '一（殇，不录）'], ['备注', '水府庙理事']] },
    jianjun: { name: '许建军', rows: [['世次', '第二十二世　建字辈'], ['父', '德昌公次子'], ['生', '庚戌年四月廿一'], ['配', '吴氏'], ['女', '禾']] },
    xiuying: { name: '许秀英', rows: [['父', '德昌公长女'], ['生', '戊申年八月十二'], ['适', '程']] },
    xiuzhi: { name: '许秀芝', rows: [['父', '德昌公次女'], ['生', '甲寅年正月初六'], ['适', '王']] },
    xuhe: { name: '许禾', rows: [['世次', '第二十三世'], ['父', '建军公之女'], ['生', '丙戌年六月初九辰时'], ['乳名', '—（依俗不录）'], ['录入', '本人，2026年8月3日']] }
  };
  function nav(k) { document.querySelectorAll('.zp-nav a').forEach(a => a.classList.toggle('on', a.dataset.k === k)); }
  function home() {
    nav('home');
    main.innerHTML = '<div class="sheet"><h2>前言</h2><p>白鹭渡许氏自明末迁居宁川河边，到今天二十三世。老谱民国三十六年重修过一次，1993年续修一次，纸本存放在水府庙。</p><p>2026年暑假，宗亲会请许禾把卷三（德字辈以下）录成电子版，方便在外的族人查阅。卷一卷二还在录。</p><p>有错漏请联系水府庙管事。</p></div>' +
      '<div class="sheet"><h2>卷三目录</h2><div class="res">' + Object.keys(P).map(id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '<small>' + esc(P[id].rows[0][1]) + '</small></a>').join('') + '</div></div>';
    document.title = '白鹭渡许氏宗谱';
  }
  function tree() {
    nav('tree');
    const a = id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '</a>';
    main.innerHTML = '<div class="sheet"><h2>卷三世系</h2><ul class="tree"><li>' + a('dechang') + '　配 ' + a('guixiang') + '<ul>' +
      '<li>' + a('jianguo') + '　配 李秋云<ul><li class="dim">子一　殇，不录</li></ul></li>' +
      '<li>' + a('jianjun') + '　配 吴氏<ul><li>' + a('xuhe') + '</li></ul></li>' +
      '<li>' + a('xiuying') + '　<span class="dim">适程</span></li><li>' + a('xiuzhi') + '　<span class="dim">适王</span></li></ul></li></ul></div>';
    document.title = '世系 - 白鹭渡许氏宗谱';
  }
  function person(id) {
    const p = P[id];
    if (!p) return home();
    nav('');
    main.innerHTML = '<div class="sheet"><h2>' + esc(p.name) + '</h2><table class="person">' + p.rows.map(r => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table><p style="margin-top:14px"><a href="#/tree">看世系</a></p></div>';
    document.title = p.name + ' - 白鹭渡许氏宗谱';
  }
  function search(q) {
    nav('');
    const kw = (q || '').trim();
    const k = XM.norm(kw);
    document.getElementById('q').value = kw;
    const hits = Object.keys(P).filter(id => k && XM.norm(P[id].name).includes(k));
    let note = '';
    if (!hits.length && /平/.test(k)) note = '<p>谱中没有这个名字。凡例：殇不入谱，乳名不录。</p>';
    main.innerHTML = '<div class="sheet"><h2>检索：' + esc(kw) + '</h2><div class="res">' + (hits.length ? hits.map(id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '<small>' + esc(P[id].rows[0][1]) + '</small></a>').join('') : (note || '<p>卷三里没有找到。卷一卷二还在录入。</p>')) + '</div></div>';
  }
  function fanli() {
    nav('fanli');
    main.innerHTML = '<div class="sheet"><h2>凡例</h2><ol class="fl"><li>本电子版以1993年续修本为底本，补录到2026年。</li><li>男女都录。女儿注明所适之姓。</li><li>殇不入谱。未满二十岁亡故的，只记“殇”，不录名。</li><li>乳名不录，依本村旧俗。</li><li>生辰用农历干支纪年。</li><li>电子版录入：许禾，2026年7月至8月。</li></ol></div>';
  }
  function scan() {
    nav('scan');
    main.innerHTML = '<div class="sheet scan"><h2>原谱影像 · 卷三</h2><img src="assets/img/zupu-scan.jpg" alt="族谱卷三影像" data-zoom><p style="font-size:13px;color:#8a7a5e">纸本藏水府庙。拍摄：许禾，2026年8月。</p></div>';
  }
  document.getElementById('sf').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/s/' + encodeURIComponent(document.getElementById('q').value.trim()); });
  XM.route([[/^\/$/, home], [/^\/tree$/, tree], [/^\/p\/(\w+)$/, person], [/^\/s\/(.*)$/, search], [/^\/fanli$/, fanli], [/^\/scan$/, scan]], home);
})();
