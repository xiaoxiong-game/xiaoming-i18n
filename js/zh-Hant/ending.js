(function () {
  'use strict';
  const esc = XM.esc;
  const box = document.getElementById('end');
  const flags = XM.state.flags;

  const kind = XM.state.ending;
  const withdrawn = !!flags.lanternWithdrawn;
  const locked = !!flags.accountLocked;
  const writer = String(flags.slipWrong || '王有福');
  const cause = flags.beCause || 'bigname';

  const TE = [
    '第三聲落下，台階底下有人應了。應得很輕，尾音往上拖，是屋裡那種應法，跟她小時候在曬穀場上被喊回去吃飯一樣。',
    '外婆沒再喊。她在第七級上又站了一會兒，水漫過腳背，才對著手機說：「轉來了。天光了去下游接她，莫打電筒往水裡照。」視頻斷在夜裡十一點四十六分。',
    '大舅從十一點起就坐在上面幾級，看著那張寫著他名字的條子在台階上燒完，一直沒開口。二舅和小姨扶外婆回屋，拿了電筒往下游去。他沒跟，說再坐一會兒。',
    '那天夜裡舅媽沒睡。十二點半，她聽見河那邊有人喊「許建國」，喊了兩聲，沒人應。隔了一陣，換了個聲音喊「爸」。這回有人應了，是建國，應得很響。',
    '快三點的時候，窗戶底下有人吹了兩聲口哨。舅媽沒開燈，下去把院門開了。有人在堂屋換了鞋，進了平平的房間。她隔著門說：「鍋裡有飯。」天亮以後她去看，平平的床單是溼的，桌上她這些天疊的那摞紙燈，少了一盞。',
    '五點四十，二舅在 K7 下游的淺灘上找到許禾。她光著腳坐在卵石上，帆布鞋沒了，頭髮裡纏著蘆葦葉，凍得說不成整句，人是清醒的。她頭一句問奶奶喊了幾聲，第二句問平平呢。',
    '後來她講，她在水底下的台階上站了兩夜。平平一直在喊她，喊的是大名，喊一陣，又小聲求她：姐，你再應我一聲。奶奶的聲音一下來，他就不喊了。最後他說：「姐，你回去，我爸會來接我。」',
    '七點十二分，小姨在第七級台階上看到大舅的鞋。一雙黑布鞋並排擺著，鞋尖朝著水。左腳那隻裡塞著他的手機，屏幕停在廟裡網站的後台，一行紅字：賬號已停用。外婆沒讓別人碰，自己下去把鞋拎了上來。',
    '救援隊又找了七天，沒有找到他。舅媽不讓辦喪事，說人還沒找到。',
    '許禾燒了三天。第四天早上，外婆坐在床邊給她取了個新的小名，只喊了一遍，屋裡只有她們兩個。那天晚上她給你發消息：奶奶給我取了個新的小名。這次我們不寫在這裡。',
    '陳伯把網上放燈關了。廟裡網站上，放燈那一欄只剩一句話：明年起不收網上登記，到廟裡找陳守義，燈上寫什麼，當面寫。',
    '臘月修譜，外婆拄著棍子去了祠堂。宗親會的人說殤不入譜是老規矩，外婆說：「上了譜，屋裡年年喊得到他。」第二天，許禾改了宗譜電子版上的一處：許建國名下那行「一（殤，不錄）」，改成了「平（殤）」。',
    '第二年七月半，你回了白鷺渡。舅媽放了兩盞燈，一盞寫「許平」，一盞寫「許建國」。你和許禾那盞什麼字都沒寫，跟二〇一四年那回一樣，畫了一穗麥子、一條小魚。三盞燈從渡口放下去，漂過 K7，沒有停。'
  ];

  const NE = [
    '第三聲落下，台階底下有人應了。外婆在第七級上站著沒動，過了好一會兒才說：「喊是喊回來了。」後半句她沒說出來。視頻斷在夜裡十一點四十六分。',
    '五點四十，二舅在 K7 下游的淺灘上找到許禾。她光著腳，牙關打顫，一直說台階好涼。送到鎮衛生院，燒了三天。',
    withdrawn
      ? '燈是撤了，可廟裡的號還在大舅手上。十一點二十，他坐在渡口上面幾級，用手機在後台補登了一盞：許*，丙戌年六月初九，廟裡代登。七月十五晚上八點廟裡放燈，這一盞也放了下去，漂到 K7 就停住了，停在原來那盞停過的地方。'
      : '條子沒燒。那天早上，K7 蘆葦邊那盞紙燈還亮著。水那麼急，它就是不走，燈面上「許禾」兩個字一筆沒糊。救援隊有人要划船去撈，陳伯攔住了，說二〇〇三年那盞也是這樣卡在蘆葦裡，撈不得。後來水退了，它還立在那裡，燭火一直沒滅。',
    '大舅在渡口坐到天亮，平平沒有來。他回去睡了一整天，醒來頭一句問的是，燈還在不在。',
    '二十八號夜裡，許禾在衛生院給你發消息：夜裡還是有人在河那邊喊我。過了一分鐘又是一條：奶奶說明年七月我不能回來了。',
    '她出院第二天就回了學校，比開學早了十天。外婆送她到村口等車，說明年七月莫轉來，後年也莫轉來，哪天燈沒了再講。',
    '第二年七月半，你陪外婆坐在渡口。子時一到，河心有人喊「許禾」，喊一聲，停一會兒，一直喊到子時過完。外婆攥著你的手，一聲也沒讓你應。大舅坐在上面幾級，也在等，他等的是另一個人。',
    '水府的名冊上，二〇二五年那一行還是「平平　已渡　想回岸」，二〇二六年那一行還是「許禾　渡上」。'
  ];
  const NE_NOTE = withdrawn
    ? '條子燒對了，可廟裡的號沒鎖。許禾在信裡寫過：光撤燈不夠。'
    : '條子沒燒，燈還在水上。看燈人就是在燈上寫禾禾名字的那個，條子上要寫他的大名。' + (locked ? '' : '撤了燈，還得找陳伯把廟裡的號鎖上。');

  const BE_OPEN = {
    slip: '河面上那陣風過去，台階上的手電滅了。黑地裡，河心有人輕輕笑了一聲，是個男伢子。',
    written: '外婆沒有再出聲。過了一會兒，河心有人輕輕笑了一聲，是個男伢子。',
    typed: '外婆沒有再出聲。過了一會兒，河心有人輕輕笑了一聲，是個男伢子。',
    late: '子時三刻過了，外婆還在喊。河心有人輕輕笑了一聲，是個男伢子。'
  };
  const BE = [
    BE_OPEN[cause] || '河心那一聲「哎」之後，水上沒了動靜。過了一會兒，河心有人輕輕笑了一聲，是個男伢子。',
    '外婆在渡口的台階上坐了一整夜，誰拉都不走。小姨陪她坐到天亮，手電一直沒敢往水裡照。',
    '六點剛過，大舅從渡口回家，看見院門口一串溼腳印，一直走到平平的房門口。他在門檻上坐下來，往群裡發了一句：平平回來了。小姨回他：建國哥你莫嚇人。六點半，小姨又發了一句：禾禾還是沒找到。',
    '八點二十，你收到許禾發來的一條消息。她的手機壓在外婆枕頭底下，早就沒電了。消息是倒著的：字名我喊別天幾這，溪。',
    '救援隊找了七天。第七天下午，搜救記錄上的狀態改成了「搜索終止」。二舅不肯走，借了一條船，在 K7 和 K9 之間來回划了一個多月。外婆每天傍晚去渡口坐一會兒，不喊，也不許別人喊。',
    '宗譜電子版是許禾一個人敲進去的，網站也是她搭的。她那一欄的卒年，到現在還空著。',
    '第二年七月半，大舅一個人去了渡口，沒有再回來。寧川融媒第二天發了兩行快訊：白鷺渡村一名六十歲男子中元夜在渡口落水，經搜尋已無生命體徵。跟二〇〇三年那回一樣，看燈人第二年自己下了水。',
    '水府的名冊上，二〇二五年那一行改成了「平平　回岸」，下面添了兩行：二〇二六，許禾，已渡；二〇二七，許建國，已渡（看燈人）。'
  ];
  const BE_CAUSE = {
    slip: '你讓小姨把她的小名寫上了條子，燒給了水。寫下來的名字，水認得。',
    written: '你在手機上打過她的小名。寫下來的名字，水認得。',
    typed: '你把她的小名打成了字。寫下來的名字，水認得。',
    late: '你拼了太久，子時三刻過了。',
    bigname: '水在叫她大名的時候，你也喊了她的大名。她應了。',
    silent: '水在叫她的時候，屋裡沒有人跟著喊。她應了。'
  };

  const n = XM.norm(writer);
  const who = /秋[云雲]/.test(n) ? 'qiuyun' : /有福/.test(n) ? 'youfu' : /守[义義]/.test(n) ? 'shouyi' : 'other';
  const KONG = [
    '撤燈條上，看燈人寫的是「' + writer + '」。外婆在渡口把條子點著了。過了一會兒，救援隊打來電話，K7 那盞燈滅了，順水漂走。你以為這件事辦完了。',
    '外婆接著喊她的小名，你在視頻裡跟。喊到第二聲，河心先有人喊「許禾」，是個男伢子，又急又近。台階底下應了一聲「哎」，是禾禾，跟她在屋裡應人一模一樣。外婆的第三聲沒喊出來。',
    '外婆後來講，寫名字的才是看燈人。條子上寫的那個人沒寫過禾禾的名字，契落不到那人身上，就落回了禾禾身上。',
    {
      qiuyun: '舅媽第二天聽說條子上寫的是她，在門檻上坐了一上午，誰叫都不起來。',
      youfu: '王有福第二天聽說條子上寫的是他。他把理事會的鑰匙放在供桌上，後來再沒進過廟門。',
      shouyi: '陳伯第二天聽說條子上寫的是他。他把廟裡的賬號交給了村裡，說這個號他管不了了。',
      other: '條子上那個名字，外婆後來再沒提過。'
    }[who],
    '六點剛過，大舅在群裡發了一句：平平回來了。小姨回他：建國哥你莫嚇人。六點半，小姨又發了一句：禾禾還是沒找到。',
    '救援隊找了七天，搜救記錄上的狀態改成了「搜索終止」。第二年七月半，大舅一個人去了渡口，沒有再回來。',
    '水府的名冊上，二〇二五年那一行改成了「平平　回岸」，二〇二六年那一行是「許禾　已渡」。看燈人那一格，一直空著。'
  ];

  const ENDINGS = {
    te: { title: '看燈人', tag: '真結局', body: TE },
    ne: { title: '燈還在', tag: '普通結局', body: NE, note: NE_NOTE },
    be: { title: '應聲', tag: '壞結局', body: BE, note: BE_CAUSE[cause] || '' },
    kong: { title: '落空', tag: '壞結局', body: KONG, note: '撤燈條上寫錯了人。寫名字的是看燈人，契只認他。' }
  };
  const e = ENDINGS[kind];
  if (!e) { location.replace('phone.html'); return; }

  const replay = '<button type="button" class="main" data-go="phone.html#/call">回到和外婆的視頻，再選一次</button>';
  const phone = '<a href="phone.html#/chats">看看手機</a>';
  const again = '<button type="button" id="again">清除進度，從頭再來</button>';
  let links = replay + phone + again;
  if (kind === 'te') {
    links = '<a class="main" href="phone.html#/chat/xuhe">回到第一頁，再看一次那條語音</a>' + replay.replace(' class="main"', '') +
      '<a href="miao.html#/fangdeng/ihsgnog" target="_blank" rel="noopener">去水底下看看</a>' + again;
  } else if (kind === 'ne' && !locked) {
    links = '<button type="button" class="main" data-go="phone.html#/' + (flags.chenAdded ? 'chat/chenbo' : 'add') + '">去找陳伯</button>' + replay.replace(' class="main"', '') + phone + again;
  }
  const tease = kind !== 'te' ? '' :
    '<div class="tease"><p class="line">這個夏天的事講完了，<br>但許禾的故事還在繼續。</p>' +
    '<a href="https://miyeji.cn/games/zhong-kan-liu-lin-yu-ye-jiu-an" target="_blank" rel="noopener">看看許禾後來怎麼樣了 →</a></div>' +
    '<section class="author">' +
    '<a class="home-banner" href="https://xiaoxiong-game.github.io/portfolio/full.html" target="_blank" rel="noopener"><span class="hb-in"><b>小熊餅乾的作品集</b><span class="hb-t">許禾她們不查案的時候，就愛在這兒吃冰粉。</span><i>去逛逛 ↗</i></span></a>' +
    '<div class="duo">' +
    '<a class="mini" href="https://miyeji.cn/games/dong-ye-liu-xing" target="_blank" rel="noopener"><img src="assets/img/liuxing-thumb.jpg" alt=""><span class="t"><b>《冬夜流星》</b><span class="q">「有些話，他一直沒說出口。」</span>小熊餅乾的新作<br><span class="go">去玩 ↗</span></span></a>' +
    '<div class="mini"><img class="qr" src="assets/img/author-xhs-qr3.png" alt="小熊餅乾的小紅書二維碼"><span class="t"><b>關注小熊餅乾 不迷路</b>上線新作第一時間開玩<br>小紅書號 <span class="id">5290696522</span><button type="button" class="copy" data-copy="5290696522">複製</button></span></div>' +
    '</div></section>';

  document.title = '河燈秘事 · ' + e.title;
  box.innerHTML =
    '<div class="tag">《河燈秘事》　' + esc(e.tag) + '</div><h1>' + esc(e.title) + '</h1>' +
    e.body.map(p => '<p>' + esc(p) + '</p>').join('') +
    (e.note ? '<p class="note">（' + esc(e.note) + '）</p>' : '') +
    '<div class="links">' + links + '</div>' + tease;
  box.classList.add('in');

  box.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
    XM.clearEnding();
    location.href = b.dataset.go;
  }));
  document.getElementById('again').addEventListener('click', () => {
    XM.reset();
    location.href = 'index.html';
  });
  box.querySelectorAll('[data-copy]').forEach(cp => { let tm = 0; cp.addEventListener('click', async () => {
    const id = cp.dataset.copy; let ok = false;
    try { await navigator.clipboard.writeText(id); ok = true; } catch (err) { const t = document.createElement('textarea'); t.value = id; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } t.remove(); }
    cp.textContent = ok ? '已複製' : '長按號碼複製'; clearTimeout(tm); tm = setTimeout(() => { cp.textContent = '複製'; }, 2400);
  }); });
})();
