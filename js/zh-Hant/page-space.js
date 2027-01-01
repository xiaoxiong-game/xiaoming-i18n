(function () {
  const esc = XM.esc;
  const main = document.getElementById('main');
  const ID = '28150906';
  const BLOG = [
    '明天我生日，十五歲，正好又是七月半。',
    '爸非要在生日燈上寫「平平平安」，說四個字湊一起好看，水府廟的菩薩也認得。我說我十五了，別再叫平平，同學聽到要笑一年。他說[[燈上就要寫小名]]，大名是給外人叫的。',
    '吵不過他。他寫字的時候手抖，平字寫歪了一個。',
    '姐下午一直在渡口台階上搞她的族譜，一本一本拍照，說要放到網上去。我問她族譜上有沒有我，她翻給我看，說你的大名早就上了。我說那小名呢，她說[[小名不上譜]]，奶奶說的，[[上了譜就叫得到了]]。',
    '我問叫得到是什麼意思。她說她也不懂，老人講的。',
    '明天晚上她陪我去放燈。'
  ];
  const MSGS = [
    ['阿浩', 'u-qiang', '2025-09-06 07:02', '生日快樂平平哈哈哈哈'],
    ['小胖', 'u-chen', '2025-09-06 12:40', '十五了還平平，生日快樂'],
    ['阿浩', 'u-qiang', '2025-09-08 21:13', '兄弟一路走好'],
    ['班長', 'u-xiayu', '2025-09-10 19:30', '許平，班上給你留著座位。'],
    ['渡口老許', 'av-laoxu', '2025-09-20 23:52', '平平，爸的手機一直開著，號不換，還是尾號0906那個。想家了就打。'],
    ['小胖', 'u-chen', '2025-12-31 23:59', '新年快樂。我還是會來這裡說一聲。'],
    ['阿浩', 'u-qiang', '2026-06-01 20:05', '中考完了，我們都考得不好，你肯定笑我們'],
    ['秋雲', 'u-laoxu', '2026-08-13 02:52', '平平，七月了。媽給你點了燈，窗戶開著。']
  ];
  const SHUO = [
    ['2025-09-06 18:40', '十五歲。晚上去渡口放燈，燈是爸寫的，醜。'],
    ['2025-08-30 22:15', '宣佈一下，以後誰再叫我平平我就拉黑誰，包括我爸。'],
    ['2025-07-02 16:03', '放假了！姐回來了，說帶我去縣城吃粉。'],
    ['2025-06-20 23:05', '打球回來晚了。跟我媽約好的，晚了不敲門，[[在窗戶底下吹兩聲口哨]]，她就下來開門，燈都不開，免得吵醒我爸。']
  ];
  const ANON = [['2026-08-14 02:20', '水裡好冷。我想回家。'], ['2026-08-22 03:10', '快了。'], ['2026-08-25 23:11', '姐應了一聲。']];

  function home() {
    main.innerHTML = '<div class="panel gate"><h2>訪問好友空間</h2><p>輸入鵝聊號</p><input id="qq" inputmode="numeric" aria-label="鵝聊號"><div class="err" id="err"></div><button type="button" id="go">進入</button></div>';
    document.body.classList.add('locked');
    const go = () => {
      const v = XM.norm(document.getElementById('qq').value);
      if (v === ID) { location.hash = '#/' + ID; return; }
      document.getElementById('err').textContent = /^\d{5,11}$/.test(v) ? '該用戶不存在或已註銷' : '請輸入正確的鵝聊號';
    };
    document.getElementById('go').addEventListener('click', go);
    document.getElementById('qq').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  }
  function gate(sub) {
    if (XM.flag('spaceOpened')) return page(sub);
    document.body.classList.add('locked');
    main.innerHTML = '<div class="panel gate"><h2>平平別叫我平平 的空間</h2><p>主人設置了訪問權限，回答問題後進入：</p><p><b>我最討厭別人叫我什麼？</b></p><input id="ans" aria-label="答案"><div class="err" id="err"></div><button type="button" id="go">確定</button></div>';
    const go = () => {
      const v = XM.norm(document.getElementById('ans').value);
      if (v === LANG.fold('平平')) { XM.set('spaceOpened'); page(sub); return; }
      document.getElementById('err').textContent = v ? '答案不對' : '請輸入答案';
    };
    document.getElementById('go').addEventListener('click', go);
    document.getElementById('ans').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  }
  function page(sub) {
    document.body.classList.remove('locked');
    sub = sub || 'main';
    const tab = (k, t) => '<a href="#/' + ID + (k === 'main' ? '' : '/' + k) + '" class="' + (sub === k ? 'on' : '') + '">' + t + '</a>';
    let body = '';
    if (sub === 'main' || sub === 'shuo') {
      body = SHUO.map(s => '<div class="item"><div class="t">' + s[0] + '</div><p>' + XM.rich(s[1]) + '</p></div>').join('');
    } else if (sub === 'blog') {
      body = '<div class="item"><h3><a href="#/' + ID + '/blog/1">生日</a></h3><div class="t">2025-09-05 23:41　閱讀(214)</div></div><div class="item"><h3>初二上學期總結</h3><div class="t">2024-01-20 21:02　僅自己可見</div></div>';
    } else if (sub === 'blog/1') {
      body = '<div class="item blog"><h3>生日</h3><div class="t">2025-09-05 23:41</div>' + BLOG.map(p => '<p>' + XM.rich(p) + '</p>').join('') + '</div>';
    } else if (sub === 'photo') {
      body = '<div class="item"><div class="t">相冊：生日　2025-09-06 20:12</div><img src="assets/img/pingping-lantern.jpg" alt="生日燈" data-zoom></div>';
    } else if (sub === 'msg') {
      body = MSGS.map(m => '<div class="msg"><img src="assets/img/' + m[1] + '.jpg" alt=""><div><span class="n">' + esc(m[0]) + '</span><span class="t">' + m[2] + '</span><div class="body">' + esc(m[3]) + '</div></div></div>').join('') +
        ANON.map(m => '<div class="msg anon"><div class="anon-av"></div><div><span class="n">（無名）</span><span class="t">' + m[0] + '</span><div class="body">' + esc(XM.reverse(m[1])) + '</div></div></div>').join('');
    }
    main.innerHTML = '<div class="panel"><div class="head"><img src="assets/img/av-pingping.jpg" alt="頭像" data-zoom><div><h1>平平別叫我平平</h1><div class="info">男　15歲　白鷺渡　鵝聊號 ' + ID + '</div><div class="info">個性簽名：說了別叫我平平</div></div></div>' +
      '<nav class="tabs">' + tab('main', '主頁') + tab('blog', '日誌') + tab('shuo', '說說') + tab('photo', '相冊') + tab('msg', '留言板') + '</nav></div><div class="panel">' + body + '</div>';
    document.title = '平平別叫我平平的空間';
  }
  XM.route([[/^\/$/, home], [/^\/28150906$/, () => gate()], [/^\/28150906\/(.+)$/, s => gate(s)]], home);
})();
