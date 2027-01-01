(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const POSTS = [
    { id: 'shanle', title: '刪了', date: '2026-08-21 01:02', body: ['小紅書上寫渡口和族譜的那幾篇筆記，我都刪了。主頁留了幾句話，懂的人能看懂。', '族譜網站先不動，陳伯出院回來還要用。'] },
    { id: 'xin', title: '如果我沒回來', date: '2026-08-24 23:50', locked: true },
    { id: 'xiaoming', title: '為什麼族譜裡不寫小名', date: '2026-08-04 22:30', body: ['錄族譜錄到自己那一欄，乳名那格我想填，奶奶不讓。', '她講，大名是給外人叫的，寫在譜上、寫在戶口上、寫在燈上都行。[[小名是屋裡人叫的，不能落在紙上。寫下來，就誰都叫得到了]]。', '我問誰是「誰都」。她不答，去灶屋燒火了。', '我小時候發高燒，奶奶半夜去渡口喊過我一回，我還記得她那天的聲音。所以這格空著就空著吧。', '凡例裡我也照寫了：乳名不錄，依本村舊俗。'] },
    { id: 'shangwang', title: '把族譜搬上網', date: '2026-08-01 23:15', body: ['暑假在奶奶家，幫宗親會把卷三錄成了網頁，順便給水府廟做了個網站。', '網站兩塊：族譜查詢，還有中元放燈的網上登記。登記表單提交以後，會用廟裡的賬號自動提交到倉庫的 lanterns/ 目錄，每盞燈一條記錄，[[提交時間就是登記時間]]，提交的標題裡也寫著。這樣陳伯想查哪天誰登的，翻提交記錄就行。', '後台賬號交給陳伯了，[[他住院那幾天交給大伯代管]]。', '[[代碼在 GitHub 上，開源社暑期項目展的海報上有鏈接]]。'], link: ['club.html#/', '開源社'] },
    { id: 'fen', title: '寧川的粉', date: '2026-07-05 12:20', body: ['回來第一頓是渡口小賣部隔壁的米粉。老闆還記得我，說我小時候吃粉不吃蔥。現在吃了。'] },
    { id: 'qimo', title: '期末週', date: '2026-06-28 02:10', body: ['數據結構考完了。最後一題是並查集，寫到一半想起來路徑壓縮沒寫。算了。'] }
  ];
  const LETTER = ['溪：', '你能打開這篇，說明你還記得那年的燈。', '長話短說。有人在廟裡給我登了一盞燈。燈是給死人放的。', '我撤過一次，他又登上了。倉庫裡每次提交都有時間，你去看。',
    '這一盞七月十三晚上就放下水了，網上撤不了。怎麼撤，老輩有老輩的辦法，奶奶曉得。你去找奶奶。',
    '光撤燈不夠。他手上有廟裡的賬號，撤了還能再登。去找陳伯，讓他把賬號鎖了。他的微聊號是 shuifu-chen，認人不認號，加他要報家門。', '要是我真被叫走了，奶奶會去渡口喊我。她喊的是我的小名，你聽過，就在我發給你的那條語音裡。', '別寫下來。打字也不行。', '禾'];

  function list() {
    main.innerHTML = POSTS.map(p => '<div class="post-item"><h2><a href="#/p/' + p.id + '">' + esc(p.title) + '</a>' + (p.locked ? '<span class="lock">加密</span>' : '') + '</h2><div class="date">' + p.date + '</div></div>').join('');
    document.title = '禾的小站';
  }
  function post(id) {
    const p = POSTS.find(x => x.id === id);
    if (!p) return list();
    document.title = p.title + ' - 禾的小站';
    if (p.locked) return locked(p);
    main.innerHTML = '<article><h1>' + esc(p.title) + '</h1><span class="date">' + p.date + '</span>' + p.body.map(t => '<p>' + XM.rich(t) + '</p>').join('') +
      (p.link ? '<p><a href="' + p.link[0] + '" target="_blank" rel="noopener">' + esc(p.link[1]) + '</a></p>' : '') + '<p><a href="#/">← 返回</a></p></article>';
  }
  function locked(p) {
    const open = XM.flag('letterRead');
    if (open) {
      XM.set('letterRead');
      main.innerHTML = '<article class="letter"><h1>' + esc(p.title) + '</h1><span class="date">' + p.date + '</span>' + LETTER.map(t => '<p>' + esc(t) + '</p>').join('') + '<p><a href="#/">← 返回</a></p></article>';
      return;
    }
    main.innerHTML = '<article><h1>' + esc(p.title) + '</h1><span class="date">' + p.date + '</span><div class="pw"><p>這是一篇加密文章，輸入密碼查看。</p><form id="pf"><input id="pwd" type="password" aria-label="密碼"> <button type="submit">查看</button></form><div class="err" id="err"></div></div></article>';
    document.getElementById('pf').addEventListener('submit', e => {
      e.preventDefault();
      const v = XM.norm(document.getElementById('pwd').value).replace(/(年|nian)$/, '');
      if (v === 'jiawu') { XM.set('letterRead'); locked(p); return; }
      document.getElementById('err').textContent = /^\d{4}$/.test(v) ? '奶奶不這麼說年份' : /[^\x00-\x7f]/.test(v) ? '密碼只能是字母或數字' : '密碼不對';
    });
  }
  function about() {
    main.innerHTML = '<div class="about"><p>許禾，臨江大學計算機系2024級，寧川白鷺渡人。</p><p>小紅書：禾不是河。</p><p>這裡記點不想發到別處的東西。</p></div>';
    document.title = '關於 - 禾的小站';
  }
  XM.route([[/^\/$/, list], [/^\/p\/(\w+)$/, post], [/^\/about$/, about]], list);
})();
