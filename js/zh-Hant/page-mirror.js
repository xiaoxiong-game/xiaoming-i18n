(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const REPO = 'xuhe06/bailudu-zupu';
  const DESC = '白鷺渡許氏宗譜數字化 + 水府廟網站（虛構作品《小名》的一部分）';
  const AV = { xuhe06: 'assets/img/av-xuhe.jpg', 'bailudu-temple': 'assets/img/temple.jpg' };
  const LAMPS = {
    '2026-0711-01': '陳德厚,甲戌年三月十二,七月十一', '2026-0711-02': '陳氏歷代,—,七月十一', '2026-0711-05': '周長林,壬午年臘月初八,七月十一',
    '2026-0712-03': '王金鳳,戊子年正月廿二,七月十二', '2026-0712-11': '許氏歷代,—,七月十二', '2026-0712-14': '李滿倉,辛未年九月初三,七月十二',
    '2026-0713-01': '周玉蘭,乙丑年五月十七,七月十三', '2026-0713-03': '許平,庚寅年七月廿八,七月十三', '2026-0713-07': '許禾,丙戌年六月初九,七月十三',
    '2026-0714-02': '黃有才,己亥年冬月初一,七月十四', '2026-0714-06': '胡秀珍,癸酉年八月十五,七月十四', '2026-0714-09': '董春生,丁卯年二月初二,七月十四',
    '2026-0715-01': '李氏歷代,—,七月十五', '2026-0715-04': '王建設,乙巳年四月初六,七月十五', '2026-0715-08': '陳小梅,庚子年六月十九,七月十五',
    '2026-0715-12': '許德昌,甲申年十月初十,七月十五', '2026-0715-15': '方桂英,丙子年三月廿四,七月十五', '2026-0715-21': '金福生,甲子年臘月十六,七月十五',
    '2026-0715-22': '周氏歷代,—,七月十五'
  };
  const C = [
    ['c87a3ba', '2026-08-23 10:12', 'bailudu-temple', '加燈：2026-0715-22（2026-08-23 10:12 登記）', 'add', '來源：網站表單'],
    ['eeaac06', '2026-08-22 03:05', 'bailudu-temple', '加燈：2026-0713-07（2026-08-22 03:05 登記）', 'add', '來源：後台'],
    ['25eb9cc', '2026-08-21 19:42', 'bailudu-temple', '加燈：2026-0715-21（2026-08-21 19:42 登記）', 'add', '來源：網站表單'],
    ['17d4a13', '2026-08-20 21:46', 'xuhe06', '撤：2026-0713-07（燈主本人未同意）', 'del', '燈主還活著。'],
    ['d3efb7f', '2026-08-20 10:15', 'bailudu-temple', '加燈：2026-0715-15（2026-08-20 10:15 登記）', 'add', '來源：網站表單'],
    ['0aa60b4', '2026-08-19 16:30', 'bailudu-temple', '加燈：2026-0715-12（2026-08-19 16:30 登記）', 'add', '來源：後台'],
    ['aaba109', '2026-08-18 09:02', 'bailudu-temple', '加燈：2026-0715-08（2026-08-18 09:02 登記）', 'add', '來源：後台'],
    ['7c75094', '2026-08-14 11:24', 'bailudu-temple', '加燈：2026-0715-04（2026-08-14 11:24 登記）', 'add', '來源：網站表單'],
    ['09629e8', '2026-08-13 02:17', 'bailudu-temple', '加燈：2026-0713-07（2026-08-13 02:17 登記）', 'add', '來源：後台'],
    ['5745504', '2026-08-12 15:48', 'bailudu-temple', '加燈：2026-0715-01（2026-08-12 15:48 登記）', 'add', '來源：網站表單'],
    ['22a232c', '2026-08-12 09:31', 'bailudu-temple', '加燈：2026-0714-09（2026-08-12 09:31 登記）', 'add', '來源：網站表單'],
    ['e627744', '2026-08-11 20:05', 'bailudu-temple', '加燈：2026-0714-06（2026-08-11 20:05 登記）', 'add', '來源：網站表單'],
    ['2734a50', '2026-08-10 18:40', 'bailudu-temple', '加燈：2026-0714-02（2026-08-10 18:40 登記）', 'add', '來源：網站表單'],
    ['4c461b5', '2026-08-09 21:12', 'bailudu-temple', '加燈：2026-0713-03（2026-08-09 21:12 登記）', 'add', '來源：網站表單'],
    ['71dfc27', '2026-08-07 10:20', 'bailudu-temple', '加燈：2026-0713-01（2026-08-07 10:20 登記）', 'add', '來源：後台'],
    ['0429950', '2026-08-06 17:55', 'bailudu-temple', '加燈：2026-0712-14（2026-08-06 17:55 登記）', 'add', '來源：網站表單'],
    ['5b1c76b', '2026-08-06 08:47', 'bailudu-temple', '加燈：2026-0712-11（2026-08-06 08:47 登記）', 'add', '來源：後台'],
    ['d599ece', '2026-08-05 14:09', 'bailudu-temple', '加燈：2026-0712-03（2026-08-05 14:09 登記）', 'add', '來源：網站表單'],
    ['137fd24', '2026-08-04 19:33', 'bailudu-temple', '加燈：2026-0711-05（2026-08-04 19:33 登記）', 'add', '來源：網站表單'],
    ['90274e0', '2026-08-03 23:05', 'xuhe06', '卷三錄完', 'none', '德字輩以下全部錄入。'],
    ['ce25b54', '2026-08-03 16:21', 'bailudu-temple', '加燈：2026-0711-02（2026-08-03 16:21 登記）', 'add', '來源：網站表單'],
    ['3e70951', '2026-08-03 16:18', 'bailudu-temple', '加燈：2026-0711-01（2026-08-03 16:18 登記）', 'add', '來源：網站表單'],
    ['8281255', '2026-08-01 22:58', 'xuhe06', '放燈登記上線', 'none', '表單提交後用 bailudu-temple 賬號自動提交到 lanterns/2026.csv。'],
    ['99fd487', '2026-07-26 21:40', 'xuhe06', '民俗：取名舊俗', 'none', ''],
    ['53ae53d', '2026-07-12 20:03', 'xuhe06', 'init', 'none', '']
  ];
  const lampOf = c => c[3].replace(/^加[灯燈]：|^撤：/, '').replace(/（.*$/, '');
  function lampLine(no, date) { return no + ',' + LAMPS[no] + ',' + date; }
  function csv2026() {
    const live = new Map();
    C.slice().reverse().forEach(c => {
      if (c[4] === 'add') live.set(lampOf(c), c[1].slice(0, 10));
      if (c[4] === 'del') live.delete(lampOf(c));
    });
    return ['燈號,燈主,生辰,放燈日,登記日期'].concat(Array.from(live.keys()).sort().map(no => lampLine(no, live.get(no)))).join('\n');
  }
  const md = s => '<div class="md">' + s + '</div>';
  const code = s => '<pre class="code">' + esc(s) + '</pre>';
  const FILES = {
    'README.md': () => md('<h1>bailudu-zupu</h1><p>白鷺渡許氏宗譜數字化，順帶給水府廟做的網站。</p><ul><li><code>site/</code> 網站代碼（族譜查詢 + 中元放燈登記）</li><li><code>scans/</code> 卷三影像</li><li><code>docs/</code> 凡例</li><li><code>lanterns/</code> 放燈登記數據。網站表單提交後，用 <code>bailudu-temple</code> 賬號自動提交，提交時間就是登記時間。2025 年的數據是照紙本登記簿補錄的。</li></ul>' +
      '<h2>查登記記錄</h2><p>陳伯要查哪盞燈是哪天幾點、用哪個賬號登的：打開 <code>lanterns/2026.csv</code>，點右上角的 <b>History</b>，每一條提交就是一次登記或撤燈，標題裡寫著登記時間（北京時間）。</p>' +
      '<h2>賬號</h2><p>網站後台賬號由水府廟管事保管。管事不在時交給理事代管，用後台登的燈，提交說明裡寫「來源：後台」。</p>' +
      '<h2>說明</h2><p>族譜只錄大名，乳名不錄，見 <code>docs/凡例.md</code>。</p><hr><p>本倉庫是虛構作品《小名》的一部分，人物、地點、機構都是編的。</p>'),
    'docs/凡例.md': () => md('<h1>凡例</h1><ol><li>以1993年續修本為底本，補錄到2026年。</li><li>男女都錄，女兒註明所適之姓。</li><li>殤不入譜：未滿二十歲亡故的只記「殤」，不錄名。</li><li>乳名不錄，依本村舊俗。</li><li>生辰用農曆干支紀年。</li></ol>'),
    'lanterns/2025.csv': () => code(['燈號,燈主,生辰,放燈日,登記日期', '2025-0715-03,陳德厚,甲戌年三月十二,七月十五,2025-08-30', '2025-0715-07,許氏歷代,—,七月十五,2025-09-01', '2025-0715-12,周長林,壬午年臘月初八,七月十五,2025-09-02', '2025-0715-15,李滿倉,辛未年九月初三,七月十五,2025-09-03', '2025-0715-20,黃有才,己亥年冬月初一,七月十五,2025-09-05'].join('\n')),
    'lanterns/2026.csv': () => code(csv2026()),
    'scans/juan3-p12.jpg': () => md('<img src="assets/img/zupu-scan.jpg" alt="卷三第12頁" data-zoom style="max-width:100%;cursor:zoom-in">'),
    'site/fangdeng.js': () => code("// 中元放燈登記\n// 燈號：年份-放燈日期(農曆月日)-當晚序號，例 2026-0714-03\nfunction lampNo(year, lunarMD, seq) {\n  return year + '-' + lunarMD + '-' + String(seq).padStart(2, '0');\n}\n\n// 燈籤號由後台生成，短信發給登記人，也印在燈籤上\n\n// 撤燈：只撤還沒放的燈。已經放下水的燈，網上撤不了\nfunction canWithdraw(tagNo) {\n  const rec = findLamp(tagNo);\n  return rec && !rec.released;\n}\n\n// TODO: 燈主須為過世親人，登記時加個確認\n"),
    'site/index.html': () => code('<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n<title>白鷺渡水府廟</title>\n</head>\n<body>\n<h1>白鷺渡水府廟</h1>\n<nav><a href="#zupu">許氏宗譜</a> · <a href="#fangdeng">中元放燈</a> · <a href="#minsu">民俗</a></nav>\n<main id="app"></main>\n<script src="zupu.js"><\/script>\n<script src="fangdeng.js"><\/script>\n</body>\n</html>\n'),
    'site/minsu.md': () => md('<h1>白鷺渡取名舊俗</h1><p>白鷺渡人家添了伢子，先有小名，後有大名。大名按族譜字輩取，上譜，上戶口。小名由外婆或奶奶取，只在屋裡叫。</p><p><b>小名多取旱地上長的東西，麥、粟、豆、薯都有。</b>老人講，渡口人家離水近，取個旱地的名字，水裡認不得。</p><p><b>小名不落筆。</b>不上譜，不寫在紙上，也不寫在燈上。奶奶的說法是，寫下來就叫得到了。</p><p>伢子嚇著了，或者落水救上來不醒，屋裡人夜裡到渡口喊魂，喊的是小名。<b>一個人在前頭喊，屋裡人在後頭跟一聲。</b></p><p><b>七月裡在河邊，有人叫你大名，莫應。</b></p><p>整理：許禾　口述：周桂香、陳守義　2026年7月</p>'),
    'site/zupu.js': () => code("// 族譜檢索：只按大名查。乳名不錄（見 docs/凡例.md）\nlet PEOPLE = [];\n\nfetch('zupu.json').then(r => r.json()).then(list => { PEOPLE = list; });\n\nfunction search(name) {\n  const q = name.trim();\n  return q ? PEOPLE.filter(p => p.name.includes(q)) : [];\n}\n")
  };
  const TREE = [['docs', 'dir'], ['lanterns', 'dir'], ['scans', 'dir'], ['site', 'dir'], ['README.md', 'file']];
  const LAST = { docs: '90274e0', lanterns: 'c87a3ba', scans: '90274e0', site: '8281255', 'README.md': '8281255' };
  function commit(sha) { return C.find(c => c[0] === sha); }
  function syncBar() { return '<div class="sync">鏡像，只讀。上次從 GitHub 同步：2026-08-26 22:00。時間都按北京時間顯示。</div>'; }
  function repoHead(tab) {
    return '<h1 class="repo-h"><img src="' + AV.xuhe06 + '" alt=""><a href="#/xuhe06">xuhe06</a> / <a href="#/' + REPO + '"><b>bailudu-zupu</b></a></h1><nav class="tabs"><a href="#/' + REPO + '" class="' + (tab === 'code' ? 'on' : '') + '">代碼</a><a href="#/' + REPO + '/commits" class="' + (tab === 'commits' ? 'on' : '') + '">提交（' + C.length + '）</a></nav>' + syncBar();
  }
  function latest() { const c = C[0]; return '<div class="bh"><img src="' + AV[c[2]] + '" alt=""><b>' + c[2] + '</b><a href="#/' + REPO + '/commit/' + c[0] + '">' + esc(c[3]) + '</a><span class="muted">' + c[0] + ' · ' + c[1] + '</span></div>'; }
  function repo() {
    main.innerHTML = repoHead('code') + '<div class="box">' + latest() + TREE.map(f => {
      const c = commit(LAST[f[0]]);
      const href = f[1] === 'dir' ? '#/' + REPO + '/tree/' + f[0] : '#/' + REPO + '/blob/' + f[0];
      return '<div class="frow"><span class="ic">' + (f[1] === 'dir' ? '📁' : '📄') + '</span><a class="nm" href="' + href + '">' + f[0] + '</a><span class="msg">' + esc(c[3]) + '</span><span class="tm">' + c[1].slice(0, 10) + '</span></div>';
    }).join('') + '</div><div class="box"><div class="bh"><b>README.md</b></div>' + FILES['README.md']() + '</div>';
    document.title = REPO + ' · 碼倉';
  }
  function tree(dir) {
    const files = Object.keys(FILES).filter(f => f.startsWith(dir + '/'));
    main.innerHTML = repoHead('code') + '<div class="box"><div class="bh"><a href="#/' + REPO + '">bailudu-zupu</a> / <b>' + esc(dir) + '</b></div>' +
      files.map(f => '<div class="frow"><span class="ic">📄</span><a class="nm" href="#/' + REPO + '/blob/' + f + '">' + esc(f.split('/')[1]) + '</a></div>').join('') + '</div>';
  }
  function blob(path) {
    const render = FILES[path];
    main.innerHTML = repoHead('code') + '<div class="box"><div class="bh"><a href="#/' + REPO + '">bailudu-zupu</a> / ' + esc(path) + (render ? '<a class="muted" href="#/' + REPO + '/commits">History</a>' : '') + '</div>' + (render ? render() : '<div class="md"><p>沒有這個文件。</p></div>') + '</div>';
  }
  function commits() {
    let day = '';
    main.innerHTML = repoHead('commits') + C.map(c => {
      const d = c[1].slice(0, 10);
      const head = d !== day ? '<div class="day">提交於 ' + d + '</div>' : '';
      day = d;
      return head + '<div class="box" style="margin-bottom:6px"><div class="crow"><img src="' + AV[c[2]] + '" alt=""><div class="t"><a href="#/' + REPO + '/commit/' + c[0] + '">' + esc(c[3]) + '</a><div>' + c[2] + ' 提交於 ' + c[1] + '</div></div><a class="sha" href="#/' + REPO + '/commit/' + c[0] + '">' + c[0] + '</a></div></div>';
    }).join('');
    document.title = '提交 · ' + REPO;
  }
  function commitPage(sha) {
    const c = commit(sha);
    if (!c) return commits();
    const no = lampOf(c);
    let diff = '';
    if (c[4] === 'add') diff = '<span class="add">+' + esc(lampLine(no, c[1].slice(0, 10))) + '</span>';
    if (c[4] === 'del') diff = '<span class="del">-' + esc(lampLine(no, '2026-08-13')) + '</span>';
    main.innerHTML = repoHead('commits') + '<div class="box"><div class="bh"><img src="' + AV[c[2]] + '" alt=""><b>' + esc(c[3]) + '</b></div><div class="md"><p>' + esc(c[5] || '（無說明）') + '</p><p style="color:#656d76">' + c[2] + ' 提交於 ' + c[1] + '　<span class="sha">' + c[0] + '</span></p></div></div>' +
      (diff ? '<div class="box"><div class="bh"><b>lanterns/2026.csv</b></div><pre class="code">' + diff + '</pre></div>' : '');
  }
  function user(name) {
    if (name === 'xuhe06') {
      main.innerHTML = '<div class="user"><div class="l"><img src="' + AV.xuhe06 + '" alt="xuhe06 的頭像" data-zoom><h2>許禾</h2><div class="lg">xuhe06</div><p>計算機系大二。暑假回奶奶家，把族譜一頁頁拍下來、敲進電腦。</p><p style="color:#656d76">白鷺渡</p></div><div class="r"><h3>倉庫</h3>' +
        '<div class="rcard"><a href="#/' + REPO + '"><b>bailudu-zupu</b></a><p>' + DESC + '</p></div></div></div>';
      document.title = 'xuhe06 · 碼倉';
      return;
    }
    const other = { 'siyuan-c': 'lju-timetable', 'yiming-liu': 'power-alert', zhouke: 'booksxchg' }[name];
    if (other) { main.innerHTML = '<h2>' + esc(name) + '</h2><div class="rcard"><b>' + other + '</b><p>同步中……</p></div>'; return; }
    main.innerHTML = '<p>沒有找到用戶 ' + esc(name) + '。</p>';
  }
  function home() {
    main.innerHTML = '<h2>碼倉</h2><p>開源社成員倉庫的 GitHub 鏡像，每小時同步一次。按 GitHub 用戶名或倉庫名搜。</p><div class="box"><div class="bh"><b>最近同步</b></div>' +
      [['siyuan-c', 'lju-timetable', '10 分鐘前'], ['yiming-liu', 'power-alert', '1 小時前'], ['zhouke', 'booksxchg', '1 小時前']].map(r => '<div class="frow"><span class="ic">📦</span><a class="nm" href="#/' + r[0] + '">' + r[0] + '/' + r[1] + '</a><span class="msg"></span><span class="tm">' + r[2] + '</span></div>').join('') + '</div>';
    document.title = '碼倉 · LJU OSC 鏡像';
  }
  function search(q) {
    const k = XM.norm(q);
    document.getElementById('q').value = q;
    if (k.includes('xuhe06') && k.includes('bailudu')) return (location.hash = '#/' + REPO);
    if (k === 'xuhe06') return user('xuhe06');
    if (k.includes('bailudu')) { main.innerHTML = '<h2>搜索：' + esc(q) + '</h2><div class="rcard"><a href="#/' + REPO + '"><b>' + REPO + '</b></a><p>' + DESC + '</p></div>'; return; }
    if (['siyuanc', 'yimingliu', 'zhouke'].includes(k)) return user({ siyuanc: 'siyuan-c', yimingliu: 'yiming-liu', zhouke: 'zhouke' }[k]);
    main.innerHTML = '<h2>搜索：' + esc(q) + '</h2><p>沒有找到。用戶名要寫全，比如 siyuan-c。</p>';
  }
  document.getElementById('sf').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/search/' + encodeURIComponent(document.getElementById('q').value.trim()); });
  XM.route([
    [/^\/$/, home],
    [/^\/search\/(.*)$/, search],
    [/^\/xuhe06\/bailudu-zupu$/, repo],
    [/^\/xuhe06\/bailudu-zupu\/commits$/, commits],
    [/^\/xuhe06\/bailudu-zupu\/commit\/(\w+)$/, commitPage],
    [/^\/xuhe06\/bailudu-zupu\/tree\/(\w+)$/, tree],
    [/^\/xuhe06\/bailudu-zupu\/blob\/(.+)$/, blob],
    [/^\/([\w-]+)$/, user]
  ], home);
})();
