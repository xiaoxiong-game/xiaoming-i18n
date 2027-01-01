(function () {
  'use strict';
  const esc = XM.esc;
  const R = XM.reverse;
  const main = document.getElementById('main');
  const side = document.getElementById('side');
  const TODAY = '2026-08-26';

  const NOTICES = [
    ['2026-08-24', '七月裡請莫在河邊、渡口喊別人的大名。屋裡有事，到廟裡來。'],
    ['2026-08-23', '今年網上放燈登記已截止，沒登上的到廟裡補登。'],
    ['2026-08-17', '管事陳守義已出院，在家休養幾天。中元這幾晚放燈，由理事會幫著辦。'],
    ['2026-08-11', '管事陳守義8月12日至16日住院。這幾天網上放燈的[[後台賬號交給一位理事代管]]，老人家要登燈的照常來廟裡。'],
    ['2026-08-01', '今年中元放燈可以網上登記了，放燈日期可選農曆七月十一到十五。'],
    ['2026-07-28', '本站由臨江大學許禾同學放暑假義務搭建，族譜電子版也在整理。謝謝禾禾。']
  ];
  const GONGDE = [['許氏宗親會', 5000], ['王有福', 2000], ['李長根', 1200], ['陳**', 600], ['渡口小賣部', 300], ['周桂香', 200], ['佚名', 100]];
  const SHICHEN = [['子', '23:00–00:59'], ['醜', '01:00–02:59'], ['寅', '03:00–04:59'], ['卯', '05:00–06:59'], ['辰', '07:00–08:59'], ['巳', '09:00–10:59'], ['午', '11:00–12:59'], ['未', '13:00–14:59'], ['申', '15:00–16:59'], ['酉', '17:00–18:59'], ['戌', '19:00–20:59'], ['亥', '21:00–22:59']];
  const LAMPS = [
    ['2026-0711-01', '陳*', '甲戌年三月十二', '陳**', '2026-08-03'],
    ['2026-0711-02', '陳氏歷代', '—', '陳**', '2026-08-03'],
    ['2026-0711-05', '周*', '壬午年臘月初八', '周**', '2026-08-04'],
    ['2026-0712-03', '王*', '戊子年正月廿二', '王**', '2026-08-05'],
    ['2026-0712-11', '許氏歷代', '—', '廟裡代登', '2026-08-06'],
    ['2026-0712-14', '李*', '辛未年九月初三', '李**', '2026-08-06'],
    ['2026-0713-01', '周*', '乙丑年五月十七', '廟裡代登', '2026-08-07'],
    ['2026-0713-03', '許*', '庚寅年七月廿八', '李**', '2026-08-09'],
    ['2026-0713-07', '許*', '丙戌年六月初九', '廟裡代登', '2026-08-22'],
    ['2026-0714-02', '黃*', '己亥年冬月初一', '黃**', '2026-08-10'],
    ['2026-0714-06', '胡*', '癸酉年八月十五', '胡**', '2026-08-11'],
    ['2026-0714-09', '董*', '丁卯年二月初二', '李**', '2026-08-12'],
    ['2026-0715-01', '李氏歷代', '—', '李**', '2026-08-12'],
    ['2026-0715-04', '王*', '乙巳年四月初六', '李**', '2026-08-14'],
    ['2026-0715-08', '陳*', '庚子年六月十九', '廟裡代登', '2026-08-18'],
    ['2026-0715-12', '許*', '甲申年十月初十', '廟裡代登', '2026-08-19'],
    ['2026-0715-15', '方*', '丙子年三月廿四', '方**', '2026-08-20'],
    ['2026-0715-21', '金*', '甲子年臘月十六', '金**', '2026-08-21'],
    ['2026-0715-22', '周氏歷代', '—', '周**', '2026-08-23']
  ];
  const ARTICLES = [
    { id: 'quming', title: '白鷺渡取名舊俗', date: '2026-07-26', sig: '整理：許禾　口述：周桂香、陳守義',
      body: ['白鷺渡人家添了伢子，先有小名，後有大名。大名按族譜字輩取，上譜，上戶口。小名由外婆或奶奶取，只在屋裡叫。',
        '[[小名多取旱地上長的東西，麥、粟、豆、薯都有]]。老人講，渡口人家離水近，取個旱地的名字，水裡認不得。',
        '[[小名不落筆]]。不上譜，不寫在紙上，也不寫在燈上。奶奶的說法是，寫下來就叫得到了。',
        '伢子嚇著了，或者落水救上來不醒，屋裡人夜裡到渡口喊魂，喊的是小名。[[一個人在前頭喊，屋裡人在後頭跟一聲]]。',
        '[[七月裡在河邊，有人叫你大名，莫應]]。'] },
    { id: 'fangdeng', title: '中元放燈', date: '2026-07-30', sig: '口述：陳守義',
      body: ['七月半放河燈是白鷺渡的老規矩。燈是給過世的親人放的，燈上寫他的大名和生辰，廟裡統一點燈，從渡口放下去。',
        '以前各家自己扎燈，這些年多數到廟裡登記，廟裡統一做。今年起可以在網上登記。',
        '燈上只寫過世的人。拿活人的名字寫燈，老輩講是給水裡找替身，作孽的事，廟裡不收。',
        '燈放下水，就撤不回來了。真要撤，老輩的辦法是到渡口燒一張條子，寫清是哪一盞、看燈人是哪個。'] },
    { id: 'taijie', title: '渡口的七級台階', date: '2026-08-02', sig: '整理：許禾',
      body: ['渡口的石台階[[一共七級]]，清朝修渡口時鋪的。漲水時下面幾級淹著，枯水時七級都露出來。',
        '[[第七級最低]]，長年泡在水裡，石頭鬆過好幾回。老人講[[那一級是水裡的人上岸的地方]]，夜裡不讓伢子坐。',
        '2025年縣裡來人看過，說要重修，還沒動工。'] },
    { id: 'hanhun', title: '喊魂（未完）', date: '2026-08-08', sig: '整理：許禾',
      body: ['這篇奶奶不讓我寫細，只記兩句。', '[[喊魂要等子時]]。[[喊的人在前頭，跟的人在後頭]]，前頭喊一聲，後頭跟一聲。', '別的她說用不著記，用得著的時候她在。'] }
  ];

  function shell(water) { document.body.classList.toggle('water', !!water); }
  function navOn(key) {
    document.querySelectorAll('.mz-nav a').forEach(a => a.classList.toggle('on', a.dataset.k === key));
  }
  function sideHtml() {
    const l = XM.lunar(TODAY);
    side.innerHTML = '<section class="card alm"><h3>黃曆</h3><div class="alm-day"><b>' + l.day + '</b><span>' + l.month + '</span></div>' +
      '<p style="margin:2px 0;font-size:14px">2026年8月26日　星期三<br>' + l.ganzhi + '年　' + l.month + l.day + '</p>' +
      '<p class="yi"><b>宜</b>祭祀　祈福　掃舍</p><p class="ji"><b>忌</b>出行　近水　嫁娶</p>' +
      '<div class="alm-q"><label>查日子<input type="date" id="qd" min="1999-02-16" max="2031-12-31" value="' + TODAY + '"></label><div id="qr"></div></div>' +
      '<details><summary>十二時辰</summary><table class="sc">' + SHICHEN.map(s => '<tr><td>' + (s[0] === '子' ? '<b>子時</b>' : s[0] + '時') + '</td><td>' + (s[0] === '子' ? '<b>' + s[1] + '</b>' : s[1]) + '</td></tr>').join('') + '</table><p class="note">一個時辰八刻，一刻十五分鐘。</p></details></section>' +
      '<section class="card"><h3>功德榜</h3>' + GONGDE.map(g => '<div class="notice"><span style="width:90px">' + esc(g[0]) + '</span>' + g[1] + '元</div>').join('') + '</section>';
    const qd = document.getElementById('qd');
    const show = () => {
      const r = qd.value && XM.lunar(qd.value);
      document.getElementById('qr').textContent = r ? '農曆 ' + r.text : '查不到這一天';
    };
    qd.addEventListener('change', show);
    show();
  }
  function page(key, html, title) {
    shell(false);
    navOn(key);
    main.innerHTML = html;
    sideHtml();
    document.title = (title ? title + ' - ' : '') + '白鷺渡水府廟';
  }

  function home() {
    page('home', '<div class="card"><h2>公告</h2>' + NOTICES.map(n => '<div class="notice"><span>' + n[0] + '</span><div>' + XM.rich(n[1]) + '</div></div>').join('') + '</div>' +
      '<div class="card"><h2>中元放燈</h2><p>今年農曆七月十一到十五（公曆8月23日到27日）每晚八點放燈。燈號、燈籤號的規矩見<a href="#/fangdeng">放燈須知</a>，登記的燈在<a href="#/fangdeng/gongshi">公示</a>裡查。</p></div>' +
      '<div class="card"><h2>水府廟</h2><p>水府廟在白鷺渡渡口上首，供水府老爺。廟是清乾隆年間修的，1998年發大水沖壞過一回，2002年村裡集資重修。廟裡管事的事務由理事會商量著辦。</p></div>');
  }
  function xuzhi() {
    page('fangdeng', '<div class="card"><h2>放燈須知</h2><dl class="faq">' +
      '<dt>什麼時候放？</dt><dd>農曆七月十一到十五，每晚八點從渡口放。登記時自己選哪一晚。</dd>' +
      '<dt>燈上寫誰？</dt><dd>過世的親人。一盞燈寫一位，寫大名和生辰；也可以寫「某氏歷代」。小名不寫。</dd>' +
      '<dt>燈號怎麼編？</dt><dd>年份-放燈日期（農曆月日）-當晚序號。比如七月十四那晚的第3盞，燈號是 2026-0714-03。</dd>' +
      '<dt>燈籤號是什麼？</dt><dd>燈籤號在登記成功的短信裡，也印在燈籤上，燈籤拴在燈底下。最後四位是登記時分（北京時間）。</dd>' +
      '<dt>登了能撤嗎？</dt><dd>還沒放的燈，找管事撤。已經放下水的，網上撤不了。</dd>' +
      '<dt>要多少錢？</dt><dd>隨喜，最少20元，用在做燈和渡口的路燈上。</dd></dl></div>' +
      '<div class="card"><h2>網上登記</h2><p>今年網上登記已於8月23日截止。沒登上的到廟裡找管事補登。</p></div>', '放燈須知');
  }
  function gongshi() {
    page('gongshi', '<div class="card"><h2>2026年中元放燈公示</h2><p style="font-size:13px;color:#9a8a70">燈主、代放人姓名部分隱去。「廟裡代登」是用廟裡後台登的，多是老人家來廟裡請人代登。有異議請聯繫管事。</p><table class="gs"><thead><tr><th>燈號</th><th>燈主</th><th>生辰</th><th>代放人</th><th>登記日期</th></tr></thead><tbody>' +
      LAMPS.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') +
      '</tbody></table><div class="faint">' + XM.rich(R('[[水裡也貼了一張。]]')) + '</div><div class="reflect" aria-hidden="true">' + esc(R('gongshi')) + '</div></div>', '放燈公示');
  }
  function minsu(q) {
    const kw = (q || '').trim();
    const k = XM.norm(kw);
    const list = k ? ARTICLES.filter(a => XM.norm(XM.plain(a.title + a.body.join(''))).includes(k)) : ARTICLES;
    page('minsu', '<div class="card"><h2>白鷺渡民俗</h2><form class="search" id="ms"><input id="mq" placeholder="搜索" value="' + esc(kw) + '" aria-label="搜索民俗"><button class="btn" type="submit">搜索</button></form>' +
      '<div class="art-list">' + (list.length ? list.map(a => '<a href="#/minsu/' + a.id + '">' + esc(a.title) + '<small>' + a.date + '</small></a>').join('') : '<p>沒有找到。</p>') + '</div>' +
      '<p class="note">民俗欄目由許禾整理，老人家記得的事歡迎來廟裡講。</p></div>', '民俗');
    document.getElementById('ms').addEventListener('submit', e => { e.preventDefault(); location.hash = '#/minsu/s/' + encodeURIComponent(document.getElementById('mq').value.trim()); });
  }
  function article(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return minsu();
    if (id === 'quming') XM.set('ruleArticleRead');
    page('minsu', '<div class="card article"><h2>' + esc(a.title) + '</h2>' + a.body.map(p => '<p>' + XM.rich(p) + '</p>').join('') + '<p class="sig">' + esc(a.sig) + '　' + a.date + '</p><p><a href="#/minsu">← 返回民俗</a></p></div>', a.title);
  }
  function about() {
    page('about', '<div class="card"><h2>理事會</h2><p>管事：陳守義</p><p>理事：許建國　王有福　李長根</p><p>廟裡的事由理事會商量著辦，大事請村裡老人一起議。</p></div>' +
      '<div class="card"><h2>聯繫</h2><p>管事陳守義，有事到廟裡找他。</p><p>地址：白鷺渡渡口上首，過小賣部往上走五十米。</p></div>' +
      '<div class="card"><h2>本站</h2><p>本站由臨江大學許禾同學義務搭建，族譜電子版見<a href="zupu.html#/" target="_blank" rel="noopener">白鷺渡許氏宗譜</a>。</p></div>', '關於');
  }

  const NUM = '一二三四五六七';
  const LEVELS = ['innerOpened', 'xuheFound', 'dushangKnown', 'pingpingFound', 'pingpingHeard', 'contractRead', 'withdrawAllowed'];
  const depthDone = () => Number(XM.state.flags.waterDepth) || 0;
  const passed = i => depthDone() > i;
  const lines = arr => arr.map(t => '<p>' + XM.rich(R(t)) + '</p>').join('');
  const said = (prompt, ans) => '<p>' + esc(R(prompt)) + '</p><p><span class="said">' + esc(ans) + '</span></p>';
  function water(html, title) {
    shell(true);
    main.innerHTML = '<div class="wt">' + html + '</div>';
    side.innerHTML = '';
    document.title = R(title || '廟府水');
  }
  function ask(prompt, onAnswer) {
    return {
      html: '<p>' + esc(R(prompt)) + '</p><form id="wf" autocomplete="off"><input id="wi" aria-label="回答"><button type="submit">' + esc(R('應')) + '</button></form><div class="reply" id="wr"></div>',
      bind() {
        document.getElementById('wf').addEventListener('submit', e => {
          e.preventDefault();
          const out = onAnswer(XM.norm(document.getElementById('wi').value));
          if (out) document.getElementById('wr').innerHTML = lines(out);
        });
      }
    };
  }
  function advance(flag) {
    XM.set(flag);
    if (depthDone() <= depth) XM.set('waterDepth', depth + 1);
    drawLevel('solved');
  }
  function roll() {
    const keeper = XM.flag('lanternWithdrawn') ? '看燈人：許建國' : '[[看燈人：＊＊＊]]';
    const rows = [['2003', '李桂蘭　已渡'], ['2004', '王氏　已渡（看燈人）'], ['2015', '（這一年水裡沒有名字）'], ['2025', '[[平平　已渡　想回岸]]'],
      ['2026', '許禾　渡上　' + keeper + (XM.flag('nameWritten') ? '　小名已錄' : '')]];
    return '<div class="roll">' + rows.map(r => '<div class="yr">' + esc(R(r[0])) + '</div><div class="nm">' + XM.rich(R(r[1])) + '</div>').join('') + '</div>';
  }
  const CONTRACT_STORY = ['這張契立過兩回。頭一回燈還沒下水，她自己把燈撤了，留了一句：燈主還活著。', '隔了兩天，燈又點上了。',
    '七月十三夜裡八點，廟裡放燈。那晚有兩盞燈姓許，一盞寫許平，一盞寫許禾。', '寫許平的那盞順著水走了。寫許禾的那盞漂到曬穀場對面，停在蘆葦邊上，水推不動。',
    '九點多，她一個人到了渡口。河那邊有人喊她大名，她應了一聲，手機掉在第七級上。', '十一點，岸上的人沿河喊她大名。河心又應了一聲。',
    '契紙底下留著三個押，應一聲按一個，已經按了兩個。'];
  const ECHO_FWD = ['許禾——', '許禾——', '許禾——', '哎。', '（後面一句聽不清，像是倒著說的）'];
  const ECHO_BACK = ['（倒過來以後）', '[[姐，你再應我一聲，我就回得來了。]]'];
  const DOOR = ['水裡也貼了一張。', '上一回，也有一盞燈卡在蘆葦裡，水推不走。'];
  function doorAnswer(v) {
    if (v === LANG.fold('蘭桂李')) { advance('innerOpened'); return null; }
    if (v === LANG.fold('李桂蘭')) return ['水底下看人，是反的。'];
    if (/王/.test(v)) return ['那是看燈人。問的是燈上寫的名字。'];
    if (/禾/.test(v)) return ['她那盞還卡著。問的是上一盞。'];
    if (/\d/.test(v)) return ['問的是燈上寫的名字。'];
    return ['不是這盞。'];
  }
  const PINGPING_ASK = ['我想回家。', '水裡待久了，好些事記不清了。', '晚上回去晚了，我跟媽有個記號，她一聽就曉得是我。'];
  const PINGPING = ['對。媽聽到就下來開門，燈都不開。', '[[我的小名寫在燈上，屋裡喊不回我了。]]', '岸上有人又給我點了一盞燈，拿姐換我。', '燈撤過一回，又點上了。', '[[契跟著現在亮著的這盞，七月初十凌晨立的。]]', '還差一聲。姐已經應了兩聲。'];
  function signAnswer(v) {
    if (v.includes(LANG.fold('哨口'))) { advance('pingpingHeard'); return null; }
    if (v.includes(LANG.fold('口哨'))) return ['水底下看人，是反的。'];
    if (/[门門]敲|敲[门門]/.test(v)) return ['敲門要吵醒爸的。'];
    if (/[妈媽]喊|喊[妈媽]/.test(v)) return ['半夜喊，爸會醒。'];
    if (/[灯燈][开開]|[开開][灯燈]/.test(v)) return ['媽不開燈的。'];
    return ['不是這個。'];
  }
  const withdrawn = () => (XM.flag('lanternWithdrawn') ? lines(['燈已撤。契轉看燈人。']) : '');
  const STEPS = [
    {
      name: '門',
      asked: () => lines(DOOR) + said('燈上寫的是誰？', '蘭桂李'),
      done: () => lines(['門已開。', '渡口七級台階，水底下也有七級。']),
      open: () => {
        const q = ask('燈上寫的是誰？', doorAnswer);
        return { html: lines(DOOR) + q.html, bind: q.bind };
      }
    },
    {
      name: '名冊',
      asked: () => roll() + said('你找誰？', '禾許'),
      done: () => lines(['許禾，渡上。還沒渡過去。', '[[渡上的人，要報生辰來認。]]']),
      open: () => {
        const q = ask('你找誰？', v => {
          if (v === LANG.fold('禾許')) { advance('xuheFound'); return null; }
          if (v === LANG.fold('許禾')) return ['水底下看人，是反的。'];
          if (['平平', '許平', '平許'].map(LANG.fold).includes(v)) return ['他在更下面。'];
          return ['名冊上沒有這個名字。'];
        });
        return { html: roll() + q.html, bind: q.bind };
      }
    },
    {
      name: '渡上',
      asked: () => said('生辰報上來。', '九初月六年戌丙'),
      done: () => lines(['許禾，丙戌年六月初九辰時生。', '站在[[第七級台階]]下面，已經應了兩聲。', '[[子時三刻]]以前，還喊得回來。', '[[河心有人在叫她。]]']),
      open: () => ask('生辰報上來。', v => {
        if (v === LANG.fold('九初月六年戌丙') || v === LANG.fold('時辰九初月六年戌丙')) { advance('dushangKnown'); return null; }
        if (v === LANG.fold('丙戌年六月初九') || v === LANG.fold('丙戌年六月初九辰時')) return ['水底下看人，是反的。'];
        return ['渡上沒有這個生辰。'];
      })
    },
    {
      name: '回聲',
      asked: () => lines(['8月25日 23:10　曬穀場正對的河心']) + lines(ECHO_BACK) + said('叫她「姐」的是誰？', '平平'),
      done: () => lines(['叫她「姐」的，是平平。']),
      open: () => ({
        html: lines(['8月25日 23:10　曬穀場正對的河心']) + '<button type="button" class="play" id="pf" aria-label="正著聽">▶</button><button type="button" class="play" id="pr" aria-label="倒著聽">◀</button><div class="sub" id="sub"></div><div id="echoq"></div>',
        bind() {
          const sub = document.getElementById('sub');
          document.getElementById('pf').addEventListener('click', () => { sub.innerHTML = lines(ECHO_FWD); });
          document.getElementById('pr').addEventListener('click', () => {
            sub.innerHTML = lines(ECHO_BACK);
            const box = document.getElementById('echoq');
            if (box.innerHTML) return;
            const q = ask('叫她「姐」的是誰？', v => {
              if (v === LANG.fold('平平')) { advance('pingpingFound'); return null; }
              if (v === LANG.fold('許平') || v === LANG.fold('平許')) return ['水裡叫他平平。燈上寫的就是這個名字。'];
              return ['不是他。'];
            });
            box.innerHTML = q.html;
            q.bind();
          });
        }
      })
    },
    {
      name: '平平',
      asked: () => lines(PINGPING_ASK) + said('是什麼記號？', '哨口'),
      done: () => lines(PINGPING),
      open: () => {
        const q = ask('是什麼記號？', signAnswer);
        return { html: lines(PINGPING_ASK) + q.html, bind: q.bind };
      }
    },
    {
      name: '燈契',
      auto: true,
      done: () => lines(['七月初十寅時，以許禾之名，替平平回岸。', XM.flag('lanternWithdrawn') ? '看燈人：許建國。' : '看燈人：＊＊＊。', '燈不滅，契不解。']) + withdrawn() +
        lines(CONTRACT_STORY.concat(XM.flag('lanternWithdrawn') ? [] : ['看燈人那一欄，水裡不念，要岸上的人自己寫。'], ['還有一級。']))
    },
    {
      name: '台階底下',
      auto: true,
      done: () => lines(['她就在下面。', '水太涼，岸上說什麼她都聽不見，只認得屋裡叫她的那個名字。', '[[子時，讓屋裡人在岸上喊。喊大名，她就應了水。]]',
        '燈放下水了，岸上撤不脫，要在渡口燒條子。條子上寫清是哪一盞，看燈人是哪個。', '寫準了，契落到他身上；寫錯了，契落空，當夜落回她身上。',
        '台階底下，禾禾的聲音傳上來，很輕。她只夠時間留下一句話：', '[[「溪，我給你留了話，鎖在我的小站上。鑰匙是我們第一次一起放燈那年，照奶奶那樣講。」]]']) + withdrawn()
    }
  ];
  let depth = 0, moving = false;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function stairs() {
    depth = 0;
    moving = false;
    water('<h2 class="wh">' + esc(R('水府')) + '</h2><div id="lv" class="lv"></div>' + scenery(), '水府');
    drawLevel('in');
  }
  function drawLevel(mode) {
    const box = document.getElementById('lv');
    if (!box) return;
    const i = depth, s = STEPS[i];
    if (s.auto && !passed(i)) { XM.set(LEVELS[i]); XM.set('waterDepth', i + 1); }
    const open = passed(i) ? null : s.open();
    const btn = (id, t) => '<button type="button" id="' + id + '">' + esc(R(t)) + '</button>';
    box.className = 'lv' + (mode ? ' ' + mode : '');
    box.dataset.level = i + 1;
    box.innerHTML = '<div class="sh">' + esc(R('第' + NUM[i] + '級　' + s.name)) + '</div>' + (open ? open.html : (s.asked ? s.asked() : '') + '<div class="got">' + s.done() + '</div>') +
      '<p class="wnav">' + (!open && i < STEPS.length - 1 ? btn('down', '往下走一級') : '') + (i ? btn('up', '回上一級') : '') + '<a id="shore" href="#/">' + esc(R('回岸上')) + '</a></p>';
    document.body.style.setProperty('--d', i);
    if (open) open.bind();
    const down = document.getElementById('down'), up = document.getElementById('up');
    if (down) down.addEventListener('click', () => goTo(i + 1));
    if (up) up.addEventListener('click', () => goTo(i - 1));
  }
  function goTo(i) {
    const box = document.getElementById('lv');
    if (moving || !box) return;
    moving = true;
    box.className = 'lv out';
    setTimeout(() => { moving = false; depth = i; drawLevel('in'); window.scrollTo(0, 0); }, still() ? 0 : 320);
  }
  function scenery() {
    return XMRiver.waves() + (XM.flag('lanternWithdrawn') || XM.flag('slipWrong') ? '' : XMRiver.lamp());
  }

  XM.route([
    [/^\/$/, home],
    [/^\/fangdeng$/, xuzhi],
    [/^\/fangdeng\/gongshi$/, gongshi],
    [/^\/minsu$/, () => minsu()],
    [/^\/minsu\/s\/(.*)$/, minsu],
    [/^\/minsu\/(\w+)$/, article],
    [/^\/about$/, about],
    [/^\/?fangdeng\/ihsgnog[\/#]*$/, stairs]
  ], home);
})();
