(function () {
  const main = document.getElementById('main');
  const esc = XM.esc;
  let shownOut = null;
  const LOG = [
    ['8/25 22:45', '家屬（許秀芝）電話求助：侄女許禾，20歲，21:10左右出門，說去渡口放東西，未歸，電話不通。'],
    ['22:55', '家屬許建國組織村民沿河喊人。'],
    ['23:10', '[[曬穀場正對的河心]]傳來一聲回應（女聲，類似「哎」），隨後無聲。下游K9釣魚人也聽到。'],
    ['23:20', '隊員2人到場。'],
    ['23:35', '村民在[[渡口第七級台階]]上撿到手機，屏幕朝下，電量41%。'],
    ['23:50', '兩條船下水，搜索K5–K9段。水流較急，能見度差。'],
    ['8/26 01:50', '家屬許建國一人在渡口台階上呼喊，稱又聽到回應。在場隊員未聽到。'],
    ['02:10', '暫停水面搜索，岸上留人。'],
    ['05:00', '恢復搜索。無人機航拍K1–K12段。'],
    ['06:21', '航拍：K7段蘆葦邊有一盞紙燈，逆著水流停在原處，未隨水漂走（當時流速約0.6米/秒）。原因不明，已標記。'],
    ['06:40', '隊員划船靠近查看：紙燈底下拴著水府廟的燈籤，燈籤號後四位被水泡糊了。燈沒動，拍照留存。'],
    ['07:30', '繼續搜索中。']
  ];
  function home() {
    main.innerHTML = '<div class="box"><h2>求助登記查詢</h2><p>家屬可憑登記號查詢搜救進展。登記號由隊裡統一編號：<b>BLD-月日-姓名拼音</b>，月日按<b>農曆</b>（隊裡老規矩，老人家記農曆），後面跟求助對象的姓名拼音。例：農曆六月十四登記、求助對象王小軍，登記號為 BLD-0614-WANGXIAOJUN。</p><p><a href="#/query">去查詢 →</a></p></div>' +
      '<div class="box"><h2>隊伍動態</h2>' +
      [['2026-08-26', '白鷺渡渡口搜救進行中，請沿河村民提供線索'], ['2026-08-05', '暑期防溺水宣講走進白鷺渡小學'], ['2026-07-20', '汛期值守表已更新'], ['2025-09-07', '白鷺渡渡口溺水事件處置完畢（寧川融媒有報道）']].map(n => '<div class="news-item"><span>' + n[0] + '</span>' + esc(n[1]) + '</div>').join('') + '</div>' +
      '<div class="box"><h2>2026年數據</h2><div class="stats"><div><b>37</b>出勤次數</div><div><b>112</b>註冊隊員</div><div><b>9</b>水域搜救</div></div></div>';
  }
  function query() {
    main.innerHTML = '<div class="box"><h2>求助登記查詢</h2><p>請輸入登記號。登記號格式：BLD-農曆月日-姓名拼音，例如 BLD-0614-WANGXIAOJUN。</p><div class="query"><input id="no" placeholder="BLD-" aria-label="登記號"><button type="button" id="go">查詢</button></div><div class="msg" id="msg"></div></div>';
    const go = () => {
      const v = XM.norm(document.getElementById('no').value).replace(/^bld/, '');
      const msg = document.getElementById('msg');
      if (v === '0713xuhe') { XM.set('rescue:0713'); location.hash = '#/log/BLD-0713-XUHE'; return; }
      if (v === '0713') { msg.textContent = '登記號不全：月日後面還要加求助對象的姓名拼音。'; return; }
      if (/^0?825/.test(v)) { msg.textContent = '未找到。登記號按農曆月日編號，不是公曆。'; return; }
      msg.textContent = /^\d{4}[a-z]*$/.test(v) ? '未找到該登記號的求助記錄。' : '登記號格式不對，例：BLD-0614-WANGXIAOJUN';
    };
    document.getElementById('go').addEventListener('click', go);
    document.getElementById('no').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  }
  function log() {
    if (!XM.flag('rescue:0713')) { location.hash = '#/query'; return; }
    XM.set('rescueLogOpened');
    const out = XM.flag('lanternWithdrawn') || XM.flag('slipWrong');
    shownOut = out;
    const rows = out ? LOG.concat([['23:06', 'K7段蘆葦邊那盞紙燈滅了，接著順水漂走，沒再找到。值守隊員夜間補拍一張。']]) : LOG;
    main.innerHTML = '<div class="box"><h2>BLD-0713-XUHE　搜救記錄</h2><div class="meta"><div><span>求助對象：</span>許禾，女，20歲</div><div><span>地點：</span>白鷺渡渡口及下游河段</div><div><span>登記：</span>農曆七月十三（公曆8月25日）</div><div><span>狀態：</span>搜索中</div></div></div>' +
      '<div class="box"><h2>時間線</h2><table class="log">' + rows.map(r => '<tr><td class="t">' + esc(r[0]) + '</td><td>' + XM.rich(r[1]) + '</td></tr>').join('') + '</table>' +
      '<p style="color:#888;font-size:13px">備註：<b>該河段2025年中元曾發生溺亡事件，寧川融媒有報道</b>。家屬情緒激動，請隊員注意溝通。另：渡口老人反映，夜裡看水面「<b>倒影裡看見燈在岸上</b>」，記錄備查。</p></div>' +
      '<div class="box drone"><h2>航拍照片</h2><p>河段編號沿河里程石從K1到K12。輸入河段編號查看該段照片。</p><div class="query"><input id="seg" placeholder="例如 K3" aria-label="河段編號"><button type="button" id="see">查看</button></div><div id="pic"></div></div>';
    const see = () => {
      const v = XM.norm(document.getElementById('seg').value).replace(/^k/, '');
      const pic = document.getElementById('pic');
      const n = Number(v);
      if (!(n >= 1 && n <= 12)) { pic.innerHTML = '<p class="msg">沒有這個河段，河段從K1到K12。</p>'; return; }
      if (n === 7) {
        XM.set('droneSeen');
        pic.innerHTML = '<p>K7段，06:21，標記照片：</p><img src="assets/img/zh-Hant/drone-k7.jpg" alt="K7段航拍：蘆葦邊一盞紙燈" data-zoom>' +
          '<p>06:40，隊員划船近拍的燈籤：</p><img src="assets/img/zh-Hant/k7-tag.jpg" alt="紙燈底下拴著的燈籤" data-zoom>' +
          (out ? '<p>K7段，23:08，夜間補拍：</p><img src="assets/img/zh-Hant/drone-k7-night.jpg" alt="K7段夜間航拍：燈不見了" data-zoom>' : '');
        return;
      }
      pic.innerHTML = '<p>K' + n + '段共' + (8 + (n * 3) % 7) + '張照片，未見異常。</p>';
    };
    document.getElementById('see').addEventListener('click', see);
    document.getElementById('seg').addEventListener('keydown', e => { if (e.key === 'Enter') see(); });
  }
  function about() {
    main.innerHTML = '<div class="box"><h2>隊伍介紹</h2><p>寧川縣民間應急救援隊成立於2016年，是縣民政部門登記的公益組織，主要承擔水域搜救、山地搜救和防溺水宣講。現有註冊隊員112人，船艇3艘，無人機2架。</p><p>隊長：夏雨。白鷺渡聯絡點設在渡口小賣部。</p></div>';
  }
  function join() {
    main.innerHTML = '<div class="box"><h2>志願者招募</h2><p>年滿18週歲、身體健康、會游泳者優先。每月第二個週六集中訓練。報名請到聯絡點填表。</p></div>';
  }
  XM.onChange(() => { if (/^#\/log\//i.test(location.hash) && (XM.flag('lanternWithdrawn') || XM.flag('slipWrong')) !== shownOut) log(); });
  XM.route([[/^\/$/, home], [/^\/query$/, query], [/^\/log\/BLD-0713-XUHE$/i, log], [/^\/about$/, about], [/^\/join$/, join]], home);
})();
