(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const side = document.getElementById('side');
  const A = [
    { id: '20260826', date: '2026-08-26 07:05', title: '白鷺渡一女大學生夜間失聯 救援隊連夜沿河搜尋', img: 'assets/img/news-2026.jpg', cap: '8月25日夜，救援隊員在白鷺渡渡口下游搜尋。（寧川縣民間應急救援隊供圖）', author: '記者 周敏',
      body: ['8月25日晚，白鷺渡村一名20歲女大學生在出門後失聯。家屬稱，她晚上九點多出門，說要去渡口放東西，此後聯繫不上。當晚，村民在渡口台階上撿到其手機。', '接到求助後，寧川縣民間應急救援隊連夜趕到現場，組織船隻在渡口及下游河段搜尋，26日凌晨5時恢復搜索，並使用無人機航拍。', '救援隊提醒，近期上游降雨，寧川河白鷺渡段水位上漲、流速較快，請沿河群眾注意安全，發現線索及時與家屬或救援隊聯繫。', '目前搜尋仍在進行中，本台將持續關注。'] },
    { id: '20260805', date: '2026-08-05 16:20', title: '白鷺渡水府廟中元放燈今年可網上登記', author: '通訊員 王立',
      body: ['記者從白鷺渡村瞭解到，今年農曆七月半，白鷺渡水府廟的傳統放燈活動開通了網上登記。村民可通過水府廟網站登記燈主大名和生辰，由廟裡統一制燈、統一放燈。', '據水府廟管事陳守義介紹，網站由在外讀大學的本村學生許禾利用暑假義務搭建，同時還在幫宗親會整理族譜電子版。「老人家不會弄的，來廟裡我幫他登。」', '中元放燈是白鷺渡一帶的老習俗。按當地講究，[[燈上只寫大名，不寫小名]]。'] },
    { id: '20260720', date: '2026-07-20 09:00', title: '我縣啟動汛期防溺水專項行動', author: '記者 周敏', body: ['近日，我縣啟動汛期防溺水專項行動，在重點水域增設警示牌和救生設備。'] },
    { id: '20260703', date: '2026-07-03 10:30', title: '縣人民醫院新院區預計九月啟用', author: '記者 李響', body: ['縣人民醫院新院區主體工程已完工，預計九月啟用，老院區門診將逐步遷移。'] },
    { id: '20250907', date: '2025-09-07 08:40', title: '白鷺渡渡口一少年中元夜溺亡', img: 'assets/img/news-2025.jpg', cap: '9月6日夜，白鷺渡渡口台階。（寧川融媒 資料圖）', author: '記者 周敏', tags: ['許平', '平平'],
      body: ['[[9月6日晚]]，白鷺渡村渡口發生一起溺水事件，一名15歲少年許某落水，經救援隊搜尋打撈，確認已無生命體徵。', '據村民介紹，當天是[[許某15週歲（公曆）生日]]，又逢農曆七月十五，家人帶他到渡口放燈慶生。晚上十點左右，有人聽見河邊有人喊他，隨後他在台階附近落水。事發時，少年的堂姐也在渡口。', '事發後，家屬按當地習俗在渡口連聲呼喊少年小名，未果。據瞭解，[[當晚少年的生日燈上寫的就是他的小名]]。', '7日早上，記者在[[許某的鵝聊空間]]看到，同學前一天給他留的生日祝福還在。', { img: 'assets/img/zh-Hant/news-2025-space.jpg', cap: '許某的鵝聊空間。（網絡截圖，隱私信息已作處理）' }, '縣應急管理局提醒，夜間請勿在河邊逗留，家長務必看護好孩子。'] },
    { id: '20250820', date: '2025-08-20 15:10', title: '白鷺渡至縣城公路完成路面修補', author: '通訊員 王立', body: ['白鷺渡至縣城公路破損路段已完成修補，恢復雙向通行。'] }
  ];
  const fig = (src, cap) => '<figure><img src="' + src + '" alt="' + esc(cap) + '" data-zoom><figcaption>' + esc(cap) + '</figcaption></figure>';
  const text = a => a.body.filter(p => typeof p === 'string').join('');
  function sideHtml() {
    side.innerHTML = '<div class="side-box"><h3>熱點排行</h3><ol>' + A.filter(a => a.date >= '2026').map(a => '<li><a href="#/a/' + a.id + '">' + esc(a.title) + '</a></li>').join('') + '</ol></div>' +
      '<div class="side-box"><h3>便民</h3><ol><li><a href="rescue.html#/" target="_blank" rel="noopener">寧川縣民間應急救援隊</a></li><li><a href="miao.html#/" target="_blank" rel="noopener">白鷺渡水府廟</a></li></ol></div>';
  }
  function home() {
    const top = A[0];
    main.innerHTML = '<div class="flash"><b>快訊</b><a href="#/a/' + top.id + '">' + esc(top.title) + '</a></div>' +
      '<div class="head-news"><img src="' + top.img + '" alt="" data-zoom><div><h2><a href="#/a/' + top.id + '">' + esc(top.title) + '</a></h2><p style="color:#555;font-size:14px">' + esc(XM.plain(top.body[0]).slice(0, 70)) + '……</p></div></div>' +
      A.slice(1).filter(a => a.date >= '2026').map(a => '<div class="list-item"><a href="#/a/' + a.id + '">' + esc(a.title) + '</a><span>' + a.date.slice(5, 10) + '</span></div>').join('') +
      '<p style="font-size:13px;color:#999;margin-top:14px">往期新聞請使用搜索。</p>';
    sideHtml();
    document.title = '寧川融媒';
  }
  function search(q) {
    const kw = decodeURIComponent(q || '').trim();
    document.getElementById('q').value = kw;
    const parts = kw.split(/\s+/).filter(Boolean).map(XM.norm);
    const hits = !parts.length ? [] : A.filter(a => parts.every(p => XM.norm(XM.plain(a.title + text(a) + (a.tags || []).join(' '))).includes(p)));
    main.innerHTML = '<h2 style="font-size:18px">搜索「' + esc(kw) + '」，共 ' + hits.length + ' 條</h2>' +
      (hits.length ? hits.map(a => '<div class="list-item"><a href="#/a/' + a.id + '">' + esc(a.title) + '</a><span>' + a.date.slice(0, 10) + '</span></div>').join('') : '<p>沒有找到相關新聞。</p>');
    sideHtml();
  }
  function article(id) {
    const a = A.find(x => x.id === id);
    if (!a) return home();
    main.innerHTML = '<div class="article"><h1>' + esc(a.title) + '</h1><div class="src">' + esc(a.date) + '　來源：寧川融媒　' + esc(a.author) + '</div>' +
      (a.img ? fig(a.img, a.cap) : '') +
      a.body.map(p => typeof p === 'string' ? '<p>' + XM.rich(p) + '</p>' : fig(p.img, p.cap)).join('') + '<div class="editor">責任編輯：陳思</div></div>';
    sideHtml();
    document.title = a.title + ' - 寧川融媒';
  }
  document.getElementById('sf').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/s/' + encodeURIComponent(document.getElementById('q').value.trim()); });
  XM.route([[/^\/$/, home], [/^\/s\/(.*)$/, search], [/^\/a\/(\d+)$/, article]], home);
})();
