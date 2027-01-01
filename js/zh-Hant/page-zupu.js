(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const P = {
    dechang: { name: '許德昌', rows: [['世次', '第二十一世　德字輩'], ['生', '甲申年十月初十'], ['卒', '己亥年（2019）冬月'], ['配', '周氏桂香，壬午年三月初三生'], ['子', '建國　建軍'], ['女', '秀英（適程）　秀芝（適王）']] },
    guixiang: { name: '周桂香', rows: [['身份', '德昌公配'], ['生', '壬午年三月初三'], ['籍', '寧川縣周家灣']] },
    jianguo: { name: '許建國', rows: [['世次', '第二十二世　建字輩'], ['父', '德昌公長子'], ['生', '丙午年臘月十八'], ['配', '李氏秋雲'], ['子', '一（殤，不錄）'], ['備註', '水府廟理事']] },
    jianjun: { name: '許建軍', rows: [['世次', '第二十二世　建字輩'], ['父', '德昌公次子'], ['生', '庚戌年四月廿一'], ['配', '吳氏'], ['女', '禾']] },
    xiuying: { name: '許秀英', rows: [['父', '德昌公長女'], ['生', '戊申年八月十二'], ['適', '程']] },
    xiuzhi: { name: '許秀芝', rows: [['父', '德昌公次女'], ['生', '甲寅年正月初六'], ['適', '王']] },
    xuhe: { name: '許禾', rows: [['世次', '第二十三世'], ['父', '建軍公之女'], ['生', '丙戌年六月初九辰時'], ['乳名', '—（依俗不錄）'], ['錄入', '本人，2026年8月3日']] }
  };
  function nav(k) { document.querySelectorAll('.zp-nav a').forEach(a => a.classList.toggle('on', a.dataset.k === k)); }
  function home() {
    nav('home');
    main.innerHTML = '<div class="sheet"><h2>前言</h2><p>白鷺渡許氏自明末遷居寧川河邊，到今天二十三世。老譜民國三十六年重修過一次，1993年續修一次，紙本存放在水府廟。</p><p>2026年暑假，宗親會請許禾把卷三（德字輩以下）錄成電子版，方便在外的族人查閱。卷一卷二還在錄。</p><p>有錯漏請聯繫水府廟管事。</p></div>' +
      '<div class="sheet"><h2>卷三目錄</h2><div class="res">' + Object.keys(P).map(id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '<small>' + esc(P[id].rows[0][1]) + '</small></a>').join('') + '</div></div>';
    document.title = '白鷺渡許氏宗譜';
  }
  function tree() {
    nav('tree');
    const a = id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '</a>';
    main.innerHTML = '<div class="sheet"><h2>卷三世系</h2><ul class="tree"><li>' + a('dechang') + '　配 ' + a('guixiang') + '<ul>' +
      '<li>' + a('jianguo') + '　配 李秋雲<ul><li class="dim">子一　殤，不錄</li></ul></li>' +
      '<li>' + a('jianjun') + '　配 吳氏<ul><li>' + a('xuhe') + '</li></ul></li>' +
      '<li>' + a('xiuying') + '　<span class="dim">適程</span></li><li>' + a('xiuzhi') + '　<span class="dim">適王</span></li></ul></li></ul></div>';
    document.title = '世系 - 白鷺渡許氏宗譜';
  }
  function person(id) {
    const p = P[id];
    if (!p) return home();
    nav('');
    main.innerHTML = '<div class="sheet"><h2>' + esc(p.name) + '</h2><table class="person">' + p.rows.map(r => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</table><p style="margin-top:14px"><a href="#/tree">看世系</a></p></div>';
    document.title = p.name + ' - 白鷺渡許氏宗譜';
  }
  function search(q) {
    nav('');
    const kw = (q || '').trim();
    const k = XM.norm(kw);
    document.getElementById('q').value = kw;
    const hits = Object.keys(P).filter(id => k && XM.norm(P[id].name).includes(k));
    let note = '';
    if (!hits.length && /平/.test(k)) note = '<p>譜中沒有這個名字。凡例：殤不入譜，乳名不錄。</p>';
    main.innerHTML = '<div class="sheet"><h2>檢索：' + esc(kw) + '</h2><div class="res">' + (hits.length ? hits.map(id => '<a href="#/p/' + id + '">' + esc(P[id].name) + '<small>' + esc(P[id].rows[0][1]) + '</small></a>').join('') : (note || '<p>卷三裡沒有找到。卷一卷二還在錄入。</p>')) + '</div></div>';
  }
  function fanli() {
    nav('fanli');
    main.innerHTML = '<div class="sheet"><h2>凡例</h2><ol class="fl"><li>本電子版以1993年續修本為底本，補錄到2026年。</li><li>男女都錄。女兒註明所適之姓。</li><li>殤不入譜。未滿二十歲亡故的，只記「殤」，不錄名。</li><li>乳名不錄，依本村舊俗。</li><li>生辰用農曆干支紀年。</li><li>電子版錄入：許禾，2026年7月至8月。</li></ol></div>';
  }
  function scan() {
    nav('scan');
    main.innerHTML = '<div class="sheet scan"><h2>原譜影像 · 卷三</h2><img src="assets/img/zupu-scan.jpg" alt="族譜卷三影像" data-zoom><p style="font-size:13px;color:#8a7a5e">紙本藏水府廟。拍攝：許禾，2026年8月。</p></div>';
  }
  document.getElementById('sf').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/s/' + encodeURIComponent(document.getElementById('q').value.trim()); });
  XM.route([[/^\/$/, home], [/^\/tree$/, tree], [/^\/p\/(\w+)$/, person], [/^\/s\/(.*)$/, search], [/^\/fanli$/, fanli], [/^\/scan$/, scan]], home);
})();
