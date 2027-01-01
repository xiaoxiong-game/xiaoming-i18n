(function () {
  'use strict';
  const D = window.XM_PHONE;
  const esc = XM.esc;
  const app = document.getElementById('app');
  const statusBar = document.getElementById('status');
  const TODAY = '2026-08-26';

  function ending() { return XM.state.ending; }
  function callUnlocked() { return XM.flag('contractRead') && XM.flag('chenAdded'); }
  function visible(m) {
    if (!m.when) return true;
    return m.when.split('&').every(term => {
      if (term.startsWith('ending:')) return term.slice(7).split('|').includes(ending());
      if (term.startsWith('!')) return !XM.flag(term.slice(1));
      return term.split('|').some(f => XM.flag(f));
    });
  }
  function chenLog() { return XM.state.flags.chenLog || []; }
  function threadById(id) { return D.threads.find(t => t.id === id); }
  function messagesOf(thread) {
    let list = thread.messages.filter(visible);
    if (thread.id === 'chenbo') list = chenLog();
    return list.slice().sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  }
  function threadVisible(t) { return !t.hidden || (t.id === 'chenbo' && XM.flag('chenAdded')); }
  function unread(t) {
    const seen = XM.state.flags['seen:' + t.id] || 0;
    return Math.max(0, messagesOf(t).filter(m => m.from !== 'me' && m.type !== 'recall').length - seen);
  }
  function markSeen(t) { XM.set('seen:' + t.id, messagesOf(t).filter(m => m.from !== 'me' && m.type !== 'recall').length); }
  function totalUnread() { return D.threads.filter(threadVisible).reduce((n, t) => n + unread(t), 0); }
  function person(id) { return D.people[id] || { name: id, avatar: 'assets/img/u-li.jpg' }; }

  function fmtStamp(at) {
    const [d, t] = at.split(' ');
    if (d === TODAY) return t;
    if (d === '2026-08-25') return '昨天 ' + t;
    const [y, mo, da] = d.split('-').map(Number);
    if (y === 2026) return mo + '月' + da + '日 ' + t;
    return y + '年' + mo + '月' + da + '日 ' + t;
  }
  function fmtList(at) {
    const [d, t] = at.split(' ');
    if (d === TODAY) return t;
    if (d === '2026-08-25') return '昨天';
    const [y, mo, da] = d.split('-').map(Number);
    return (y === 2026 ? '' : String(y).slice(2) + '/') + mo + '/' + da;
  }
  function lastText(m) {
    if (!m) return '';
    if (m.type === 'img') return '[圖片]';
    if (m.type === 'voice') return '[語音]';
    if (m.type === 'link') return '[鏈接] ' + m.title;
    if (m.type === 'recall') return person(m.from).name + '撤回了一條消息';
    return XM.plain(m.text);
  }

  function setStatus(dark) {
    statusBar.className = 'status' + (dark ? ' dark' : '');
    statusBar.innerHTML = '<span>' + XM.clock() + '</span><span class="bat">5G <i></i> 23%</span>';
  }
  function bar(title, back, act) {
    return '<div class="bar">' + (back ? '<a class="back" href="' + back + '" aria-label="返回">‹</a>' : '') + esc(title) + (act || '') + '</div>';
  }
  function tabs(on) {
    const n = totalUnread();
    const item = (href, key, icon, label) => '<a href="' + href + '" class="' + (on === key ? 'on' : '') + '"><span class="ti">' + icon + '</span>' + label + (key === 'chats' && n ? '<span class="badge">' + n + '</span>' : '') + '</a>';
    return '<nav class="tabs">' + item('#/chats', 'chats', '💬', '微聊') + item('#/contacts', 'contacts', '👥', '通訊錄') + item('#/discover', 'discover', '🧭', '發現') + item('#/me', 'me', '👤', '我') + '</nav>';
  }
  function view(html, dark) {
    setStatus(dark);
    app.innerHTML = html;
    ring();
  }

  function home() {
    const n = totalUnread();
    const callReady = callUnlocked() && !ending();
    const missed = XM.flag('callRinging') && !XM.flag('callStarted');
    const unreadNotice = n ? '<a class="notice" href="#/chats"><img src="assets/img/av-family.jpg" alt=""><div><b>微聊</b><span>' + n + ' 條新消息</span></div></a>' : '';
    const againNotice = ending() && ending() !== 'te' ? '<a class="notice" href="#/recall"><img src="assets/img/av-waipo.jpg" alt=""><div><b>外婆</b><span>視頻已掛斷。點這裡回到那通視頻，再選一次</span></div></a>' : '';
    const notice = callReady
      ? '<a class="notice" href="#/call"><img src="assets/img/av-waipo.jpg" alt=""><div><b>外婆</b><span>' + (missed ? '視頻通話邀請，未接。點這裡回撥' : '十一點視頻，莫睡。點這裡接') + '</span></div></a>'
      : unreadNotice + againNotice;
    view('<div class="screen home"><div class="wall-date">8月26日 星期三　七月十四</div><div class="wall-time">' + XM.clock() + '</div>' + notice +
      '<div class="apps">' +
      '<a class="app" href="#/chats"><div class="ico" style="background:#07c160">💬</div>微聊' + (n ? '<span class="badge">' + n + '</span>' : '') + '</a>' +
      '<a class="app" href="#/album"><div class="ico" style="background:linear-gradient(135deg,#ffcf5c,#ff7a59)">🖼️</div>相冊</a>' +
      '<a class="app" href="' + (ending() ? '#/recall' : callReady ? '#/call' : '#/nocall') + '"><div class="ico" style="background:#34c759">📞</div>電話</a>' +
      '<a class="app" href="#/reset"><div class="ico" style="background:#8e8e93">↺</div>重新開始</a>' +
      '</div><div class="dock">' +
      '<a class="app" href="#/chats"><div class="ico" style="background:#07c160">💬</div></a>' +
      '<a class="app" href="#/album"><div class="ico" style="background:linear-gradient(135deg,#ffcf5c,#ff7a59)">🖼️</div></a>' +
      '<a class="app" href="#/me"><div class="ico" style="background:#8e8e93">⚙️</div></a>' +
      '</div></div>', true);
  }

  function chats() {
    const rows = D.threads.filter(threadVisible).map(t => {
      const list = messagesOf(t);
      const last = list[list.length - 1];
      const u = unread(t);
      const av = t.group ? 'assets/img/av-family.jpg' : person(t.people.find(p => p !== 'me')).avatar;
      return { t, last, html: '<a class="row" href="#/chat/' + t.id + '"><img class="av" src="' + av + '" alt="">' + (u ? '<span class="dot">' + u + '</span>' : '') +
        '<div class="mid"><div class="name">' + esc(t.title) + '</div><div class="last">' + esc((t.group && last && last.from !== 'me' && last.type !== 'recall' ? person(last.from).name + '：' : '') + lastText(last)) + '</div></div>' +
        '<div class="time">' + (last ? fmtList(last.at) : '') + '</div></a>' };
    }).sort((a, b) => ((b.last || {}).at || '').localeCompare((a.last || {}).at || ''));
    view(bar('微聊', '#/', '<a class="act" href="#/add" aria-label="添加朋友">＋</a>') + '<div class="scroll"><div class="list">' + rows.map(r => r.html).join('') + '</div></div>' + tabs('chats'));
  }

  function bubbleHtml(m) {
    if (m.type === 'img') return '<div class="bubble img"><img src="' + m.src + '" alt="' + esc(m.caption || '圖片') + '" data-zoom></div>';
    if (m.type === 'link') return '<a class="bubble link" href="' + m.href + '" target="_blank" rel="noopener"><b>' + esc(m.title) + '</b><span>' + esc(m.desc) + '</span><small>' + esc(m.site || '網頁') + '</small></a>';
    if (m.type === 'voice') {
      const said = ending() === 'te' && m.teText ? m.teText : m.text;
      return '<div class="bubble voice" style="min-width:' + (110 + m.seconds * 8) + 'px"><span>🔊</span><span class="sec">' + m.seconds + '″</span></div>' +
        '<div class="voice-text">' + XM.rich(said) + (m.dialect ? '<small>方言 · 識別可能不準，聽不出的字按讀音顯示</small>' : '') + '</div>';
    }
    return '<div class="bubble">' + XM.rich(m.text).replace(/\n/g, '<br>') + '</div>';
  }

  function thread(id) {
    const t = threadById(id);
    if (!t || !threadVisible(t)) return chats();
    const list = messagesOf(t);
    let prev = null;
    const body = list.map(m => {
      let out = '';
      if (!prev || m.at.slice(0, 15) !== prev.at.slice(0, 15) && (Date.parse(m.at.replace(' ', 'T')) - Date.parse(prev.at.replace(' ', 'T')) > 300000)) out += '<div class="stamp">' + fmtStamp(m.at) + '</div>';
      prev = m;
      if (m.type === 'recall') return out + '<div class="sys">「' + esc(person(m.from).name) + '」撤回了一條消息</div>';
      const p = person(m.from);
      return out + '<div class="msg' + (m.from === 'me' ? ' me' : '') + '"><img class="av" src="' + p.avatar + '" alt=""><div class="body">' + (t.group ? '<div class="who">' + esc(p.name) + '</div>' : '') + bubbleHtml(m) + '</div></div>';
    }).join('');
    const act = t.group ? '<a class="act" href="#/info/' + t.id + '" aria-label="群信息">···</a>' : '';
    let bottom = '<div class="composer"><input placeholder="" aria-label="輸入消息"><button type="button">發送</button></div>';
    if (id === 'chenbo') bottom = chenChips();
    view(bar(t.title, '#/chats', act) + '<div class="scroll" id="scroller"><div class="thread">' + body + '</div></div>' + bottom);
    markSeen(t);
    const sc = document.getElementById('scroller');
    const stick = () => { sc.scrollTop = sc.scrollHeight; };
    stick();
    sc.querySelectorAll('img').forEach(img => { if (!img.complete) img.addEventListener('load', stick, { once: true }); });
    if (id !== 'chenbo') wireComposer(t);
  }

  function wireComposer(t) {
    const input = app.querySelector('.composer input');
    const btn = app.querySelector('.composer button');
    if (!input) return;
    const send = () => {
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      if (t.id === 'xuhe') XM.toast('消息已發出，但對方一直沒有回覆');
      else if (t.id === 'uncle') XM.toast('大舅沒有回');
      else XM.toast('已發送');
      if (/阿\s*[麦麥默莫墨脉脈陌]|[麦麥]/.test(LANG.fold(text))) XM.set('nameWritten');
    };
    btn.addEventListener('click', send);
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) send(); });
  }

  const CHEN = [
    [
      ['陳伯，廟裡放燈的後台，有人拿去給禾禾登了一盞燈', 1, ['給禾禾登燈？活人的名字寫燈，廟裡不收的。', '這些天我在屋裡養病，放燈的事都是理事會幫著辦，我冇過手。', '你講，什麼時候登的？']],
      ['陳伯，禾禾她會不會已經……', 0, ['莫講這種話。有事說事。']],
      ['沒事，陳伯早點休息', 0, ['嗯。']]
    ],
    [
      ['七月初一凌晨兩點十七，七月初十凌晨三點零五，兩次都是「廟裡代登」', 2, ['……', '七月初一那幾天，我在縣醫院躺著，後台的號是交給建國的。', '出院以後在屋裡養病，號一直冇收回來。',
        '活人的名字寫燈，我要是早曉得……', '號我現在改了，網上放燈也關了，他登不回去了。', '燈放下水了，網上撤不了。要撤，只有在渡口燒條子，你外婆曉得。', '你外婆在等你的視頻，快去回她。']],
      ['七月十三晚上八點，跟別的燈一起放下去的', 1, ['那是放燈的時候。我問的是登的時候。']],
      ['八月二十號晚上九點四十六', 1, ['那是撤燈的時候，禾禾自己撤的吧？我問的是登的時候。']]
    ]
  ];
  function chenStep() { return XM.flag('accountLocked') ? 2 : Math.min(XM.state.flags.chenStep || 0, 1); }
  function chenChips() {
    const step = chenStep();
    if (step >= 2) return '<div class="chips"><span class="hint">陳伯：快去回你外婆的視頻。</span></div>';
    const opts = CHEN[step].map((c, i) => '<button type="button" data-chen="' + i + '">' + esc(c[0]) + '</button>').join('');
    return '<div class="chips"><span class="hint">選一句發給陳伯</span>' + opts + '</div>';
  }
  function chenSay(i) {
    const step = chenStep();
    if (step >= 2) return;
    const [line, next, replies] = CHEN[step][i];
    const now = '2026-08-26 ' + XM.clock();
    XM.set('chenLog', chenLog().concat([{ at: now, from: 'me', text: line }], replies.map(text => ({ at: now, from: 'chenbo', text }))));
    XM.set('chenStep', next);
    if (next === 2) XM.set('accountLocked');
    thread('chenbo');
  }

  function contacts() {
    const ids = ['waipo', 'mom', 'xiaoyi', 'uncle', 'erjiu', 'jiumu', 'xuhe'];
    if (XM.flag('chenAdded')) ids.push('chenbo');
    const label = { waipo: '外婆', mom: '媽', xiaoyi: '小姨', uncle: '大舅', erjiu: '二舅', jiumu: '舅媽', xuhe: '禾禾', chenbo: '陳伯' };
    const rows = ids.map(id => '<a class="row" href="' + (D.threads.find(t => t.id === id) ? '#/chat/' + id : '#/profile/' + id) + '"><img class="av" src="' + person(id).avatar + '" alt=""><div class="mid"><div class="name">' + label[id] + '</div></div></a>').join('');
    view(bar('通訊錄', '#/', '<a class="act" href="#/add" aria-label="添加朋友">＋</a>') + '<div class="scroll"><div class="list"><a class="row" href="#/add"><div class="ico" style="width:46px;height:46px;border-radius:6px;background:#fa9d3b;display:flex;align-items:center;justify-content:center;color:#fff;font-size:22px">＋</div><div class="mid"><div class="name">添加朋友</div></div></a>' + rows + '</div></div>' + tabs('contacts'));
  }
  function profile(id) {
    const p = person(id);
    view(bar('詳細資料', '#/contacts') + '<div class="scroll"><div class="card"><img src="' + p.avatar + '" alt=""><div><b>' + esc(p.name) + '</b><div class="sub">' + (id === 'waipo' ? '這個號是禾禾幫外婆弄的，外婆不會打字，只會發語音' : '') + '</div></div></div></div>');
  }
  function addFriend() {
    view(bar('添加朋友', '#/contacts') + '<div class="scroll"><div class="form-page"><input id="wid" placeholder="微聊號 / 手機號" autocomplete="off"><button type="button" id="find">搜索</button><div id="res"></div></div></div>');
    const res = document.getElementById('res');
    const find = () => {
      const v = XM.norm(document.getElementById('wid').value);
      if (!v) return;
      if (v !== 'shuifuchen') { res.innerHTML = '<div class="note">該用戶不存在</div>'; return; }
      const p = D.chenbo.profile;
      if (XM.flag('chenAdded')) { location.hash = '#/chat/chenbo'; return; }
      const rejected = XM.flag('chenRejected');
      res.innerHTML = '<div class="card" style="margin-top:12px"><img src="assets/img/av-chenbo.jpg" alt=""><div><b>' + esc(p.name) + '</b><div class="sub">地區：' + esc(p.region) + '</div><div class="sub">個性簽名：' + esc(p.sign) + '</div></div></div>' +
        (rejected ? '<div class="warn">陳守義沒有通過你的申請，留言：你是哪家的？</div>' : '') +
        '<div class="note">發送添加朋友申請</div><textarea id="verify" rows="3">我是程溪</textarea><button type="button" id="apply">發送</button>';
      document.getElementById('apply').addEventListener('click', () => {
        const text = XM.norm(document.getElementById('verify').value);
        const via = text.includes(LANG.fold('秀英')) ? '' : text.includes(LANG.fold('德昌')) ? '德昌哥的外孫女？那' : text.includes(LANG.fold('桂香')) ? '桂香嫂子的外孫女？那' : null;
        if (via !== null) {
          XM.set('chenAdded');
          XM.set('chenLog', [{ at: '2026-08-26 ' + XM.clock(), from: 'chenbo', text: (via ? via + '你是秀英家的溪伢子。' : '你是秀英家的溪伢子？') + '禾禾的事我曉得。你找我做啥子' }]);
          XM.toast('陳守義通過了你的朋友驗證請求');
          location.hash = '#/chat/chenbo';
          setTimeout(ringIfReady, 1500);
        } else {
          XM.set('chenRejected');
          find();
        }
      });
    };
    document.getElementById('find').addEventListener('click', find);
    document.getElementById('wid').addEventListener('keydown', e => { if (e.key === 'Enter') find(); });
  }
  function groupInfo(id) {
    const t = threadById(id);
    const people = { '外婆': 'waipo', '許建國': 'uncle', '李秋雲': 'jiumu', '許建軍': 'erjiu', '許秀英': 'mom', '許秀芝': 'xiaoyi', '程溪': 'me', '禾禾': 'xuhe' };
    const cells = t.members.map(n => n === '許平'
      ? '<div><img class="gone" src="assets/img/av-pingping.jpg" alt="">許平</div>'
      : '<div><img src="' + person(people[n]).avatar + '" alt="">' + esc(n) + '</div>').join('');
    view(bar('聊天信息(' + t.members.length + ')', '#/chat/' + id) + '<div class="scroll"><div class="group-members">' + cells + '</div><div class="note" style="padding:10px 14px">群公告：都是一家人，有事群裡說。</div></div>');
  }

  function discover() {
    view(bar('發現', '#/') + '<div class="scroll"><div class="list"><a class="row" href="#/moments"><span style="font-size:22px">🌐</span><div class="mid"><div class="name">朋友圈</div></div></a></div></div>' + tabs('discover'));
  }
  function moments() {
    const items = D.moments.filter(visible).map(m => {
      const p = person(m.who);
      const likes = m.likes || m.comments ? '<div class="likes">' + (m.likes ? '♡ ' + m.likes.map(esc).join('，') : '') + (m.comments ? m.comments.map(c => '<p><b>' + esc(c[0]) + '</b>：' + esc(c[1]) + '</p>').join('') : '') + '</div>' : '';
      return '<div class="moment"><img class="av" src="' + p.avatar + '" alt=""><div style="flex:1"><div class="name">' + esc(p.name) + '</div><div class="text">' + XM.rich(m.text) + '</div>' +
        (m.img ? '<img class="pic" src="' + m.img + '" alt="' + esc(p.name) + '的照片" data-zoom>' : '') + '<div class="meta">' + fmtStamp(m.at) + '</div>' + likes + '</div></div>';
    }).join('');
    view(bar('朋友圈', '#/discover') + '<div class="scroll"><div class="moments-cover"><div class="me">程溪<img src="assets/img/av-chengxi.jpg" alt=""></div></div><div style="height:40px;background:#fff"></div>' + items + '</div>');
  }
  function album() {
    const cells = D.album.map((p, i) => '<a href="#/album/' + i + '" style="background-image:url(' + p.src + ')" aria-label="照片 ' + (i + 1) + '"></a>').join('');
    view(bar('相冊', '#/') + '<div class="scroll"><div class="album-grid">' + cells + '</div><div class="note" style="padding:10px 14px">共 ' + D.album.length + ' 張照片</div></div>');
  }
  function photo(i) {
    const p = D.album[Number(i)];
    if (!p) return album();
    view(bar('', '#/album') + '<div class="photo-view"><img src="' + p.src + '" alt="照片" data-zoom><div class="photo-info"><b>' + esc(p.at.replace(' ', '　')) + '</b><br>' + esc(p.place) + (p.note ? '<br>' + XM.rich(p.note) : '') + '</div></div>', true);
  }
  function me() {
    view(bar('我', '#/') + '<div class="scroll"><div class="card"><img src="assets/img/av-chengxi.jpg" alt=""><div><b>程溪</b><div class="sub">微聊號：' + D.me.wid + '</div></div></div>' +
      '<div class="list"><a class="row" href="#/album"><span style="font-size:22px">🖼️</span><div class="mid"><div class="name">相冊</div></div></a>' +
      '<a class="row" href="#/reset"><span style="font-size:22px">⚙️</span><div class="mid"><div class="name">設置</div><div class="last">清除這台手機上的遊戲進度</div></div></a></div></div>' + tabs('me'));
  }
  function resetPage() {
    view(bar('設置', '#/me') + '<div class="scroll"><div class="form-page"><div class="note">清除後，所有網站上解開的內容和結局都會重置，可以從頭玩。</div><button type="button" id="doreset" style="background:#e5484d">清除遊戲進度</button></div></div>');
    document.getElementById('doreset').addEventListener('click', () => { XM.reset(); XM.toast('已清除'); location.hash = '#/'; });
  }

  const SYLLABLES = ['a1', 'mo1', 'mo2', 'mo3', 'mo5', 'ma1', 'ma3', 'zuan3', 'lai2', 'o6', 'wo2', 'sui3', 'den1', 'min2', 'hy3'];
  const INITIALS = ['∅', 'm', 'z', 'l', 'w', 's', 'd', 'h'];
  const FINALS = ['a', 'o', 'uan', 'ai', 'y', 'ui', 'en', 'in'];
  const TONES = { 1: [5, 5], 2: [3, 5], 3: [2, 1, 4], 5: [5, 1], 6: [2, 2] };
  function toneSvg(t) {
    const pts = TONES[t];
    const step = 28 / (pts.length - 1);
    const path = pts.map((v, i) => (i ? 'L' : 'M') + (1 + i * step) + ' ' + (17 - (v - 1) * 4)).join(' ');
    return '<svg viewBox="0 0 30 18" aria-label="第' + t + '調"><line x1="29" y1="1" x2="29" y2="17" stroke="#888" stroke-width="1"/><path d="' + path + '" stroke="#e8e8e8" stroke-width="2" fill="none"/></svg>';
  }
  const call = { step: 'hello', log: [], wrongName: 0, round: 0, tag: null, writer: null, padMode: 'say', pad: { i: null, f: null, t: null, seq: [] } };
  function say(cls, text) { call.log.push([cls, text]); }
  function finish(kind, cause) {
    if (cause) XM.set('beCause', cause);
    XM.setEnding(kind);
    setTimeout(() => { location.href = 'ending.html'; }, 1600);
  }
  function callPage() {
    if (!callUnlocked()) {
      view(bar('電話', '#/') + '<div class="scroll"><div class="form-page"><div class="note">沒有來電。</div></div></div>');
      return;
    }
    if (ending()) { location.replace('#/recall'); return; }
    XM.set('callStarted');
    if (!call.log.length) {
      XM.set('lanternWithdrawn', false);
      XM.set('slipWrong', false);
      say('ev', '外婆 邀請你視頻通話 · 已接通 · 23:00');
      say('ev', '畫面很暗，只看得見渡口的台階，台階上放著一支手電');
      say('yi', '小姨：溪，外婆在台階上了。她講話你聽不懂就問我');
      say('gp', '外婆：溪伢子，你在冇？');
    }
    renderCall();
  }
  function recallPage() {
    if (!ending()) { location.replace('#/' + (callUnlocked() ? 'call' : 'nocall')); return; }
    view(bar('電話', '#/') + '<div class="scroll"><div class="list"><div class="row"><img class="av" src="assets/img/av-waipo.jpg" alt=""><div class="mid"><div class="name">外婆</div><div class="last">視頻通話 · 23:00</div></div></div></div>' +
      '<div class="form-page"><div class="note">視頻已經掛斷。回到那通視頻可以重新選，查到的東西都還在。</div>' +
      '<button type="button" id="replay">回到和外婆的視頻，再選一次</button><button type="button" id="seeEnding" style="background:#8e8e93">再看一遍結局</button></div></div>');
    document.getElementById('replay').addEventListener('click', () => {
      Object.assign(call, { step: 'hello', log: [], wrongName: 0, round: 0, tag: null, writer: null, padMode: 'say', pad: { i: null, f: null, t: null, seq: [] } });
      XM.clearEnding();
      location.replace('#/call');
    });
    document.getElementById('seeEnding').addEventListener('click', () => { location.href = 'ending.html'; });
  }
  LANG.hold = () => /^#\/call/.test(location.hash) && call.log.length > 0;
  let drawnStep = null, drawnLines = 0;
  function renderCall() {
    const old = app.querySelector('.call');
    const keep = old && drawnStep === call.step ? old.scrollTop : null;
    const said = call.log.length > drawnLines;
    const log = call.log.map(([c, t]) => '<p class="' + c + '">' + esc(t) + '</p>').join('');
    view('<div class="call"><div class="call-view"><span class="label">外婆 · 白鷺渡渡口</span><div class="steps"></div><div class="lamp"></div><div class="self"></div></div><div class="call-log" id="calllog">' + log + '</div><div class="call-ctl" id="ctl">' + controls() + '</div></div>', true);
    const cl = document.getElementById('calllog');
    cl.scrollTop = cl.scrollHeight;
    const box = app.querySelector('.call');
    if (keep !== null) { box.scrollTop = keep; if (said) showNewest(box); }
    else showControls(box);
    drawnStep = call.step;
    drawnLines = call.log.length;
    wireCall();
  }
  function showControls(box) {
    const ctl = document.getElementById('ctl');
    if (!box || !ctl || box.scrollHeight <= box.clientHeight) return;
    const b = box.getBoundingClientRect(), c = ctl.getBoundingClientRect();
    if (c.bottom <= b.bottom + 1) return;
    box.scrollTop += c.height > box.clientHeight ? c.top - b.top : c.bottom - b.bottom;
  }
  function showNewest(box) {
    const cl = document.getElementById('calllog'), last = cl && cl.lastElementChild;
    if (!last) return;
    const b = box.getBoundingClientRect(), l = cl.getBoundingClientRect(), r = last.getBoundingClientRect();
    const seen = Math.min(r.bottom, b.bottom, l.bottom) - Math.max(r.top, b.top, l.top);
    if (seen >= Math.min(16, r.height) || l.top >= b.top) return;
    box.scrollTop -= b.top - l.top;
  }
  function opt(label, act) { return '<button type="button" data-act="' + act + '">' + esc(label) + '</button>'; }
  function slipHtml() {
    const blank = '＿＿＿＿＿＿';
    return '<div class="slip"><b>撤燈條</b><span>燈籤號　' + (call.tag ? 'SFM' + esc(call.tag) : blank) + '</span><span>看燈人　' + (call.writer ? esc(call.writer.name) : blank) + '</span></div>';
  }
  function controls() {
    switch (call.step) {
      case 'hello': return '<button type="button" class="primary" data-act="hello">在，外婆</button>';
      case 'zishi': return opt('到了，現在十一點', 'zishi-ok') + opt('還冇，子時要等到半夜十二點', 'zishi-no') + opt('子時已經過了', 'zishi-past');
      case 'tag': return slipHtml() + '<div class="row2"><input id="tagNo" autocomplete="off" placeholder="燈籤號" aria-label="燈籤號"><button type="button" class="primary" data-act="tag">講給小姨</button></div>';
      case 'writer': return slipHtml() + opt('寫名字', 'writer-name') + opt('我不曉得', 'writer-none');
      case 'writerName': return slipHtml() + '<div class="row2"><input id="writerName" autocomplete="off" placeholder="看燈人" aria-label="看燈人"><button type="button" class="primary" data-act="writer">講給小姨</button></div>';
      case 'stair': return '<div class="row2"><input id="stairNo" inputmode="numeric" placeholder="第幾級" aria-label="第幾級台階"><button type="button" class="primary" data-act="stair">告訴外婆</button></div>';
      case 'name': return opt('開口念', 'openpad') + opt('打字發過去', 'typepad');
      case 'pad': return padHtml();
      case 'card': return '<div class="cards3">' + cardBtn('wheat', '地裡長的') + cardBtn('ink', '寫字用的') + cardBtn('pulse', '號脈用的') + '</div>';
      case 'proto': return opt('外婆喊完，我跟一聲', 'proto-ok') + opt('我們一起喊', 'proto-bad') + opt('我先喊，外婆跟', 'proto-bad');
      case 'calls': return '<button type="button" class="primary" data-act="follow">跟一聲（' + (call.round + 1) + '/3）</button>';
      case 'water': return opt('喊「許禾！」', 'water-big') + opt('跟著外婆喊她小名', 'water-small') + opt('屏住，不出聲', 'water-silent');
      default: return '';
    }
  }
  function cardBtn(kind, label) {
    const art = {
      wheat: '<svg viewBox="0 0 64 64"><path d="M32 60 L32 18" stroke="#c9a14a" stroke-width="3"/>' + [0, 1, 2, 3, 4].map(k => '<ellipse cx="' + (26) + '" cy="' + (22 + k * 7) + '" rx="6" ry="3" fill="#d9b25a" transform="rotate(-30 26 ' + (22 + k * 7) + ')"/><ellipse cx="38" cy="' + (22 + k * 7) + '" rx="6" ry="3" fill="#d9b25a" transform="rotate(30 38 ' + (22 + k * 7) + ')"/>').join('') + '<path d="M32 18 L32 4" stroke="#b08a3a" stroke-width="1.5"/></svg>',
      ink: '<svg viewBox="0 0 64 64"><rect x="20" y="10" width="24" height="46" rx="3" fill="#1d1d1f" stroke="#666"/><rect x="25" y="20" width="14" height="22" fill="none" stroke="#c9a14a"/><text x="32" y="35" fill="#c9a14a" font-size="9" text-anchor="middle">墨</text></svg>',
      pulse: '<svg viewBox="0 0 64 64"><rect x="8" y="24" width="48" height="22" rx="11" fill="#7a3b2e"/><path d="M12 35 h10 l4 -8 l6 16 l4 -8 h16" stroke="#f0d9a8" stroke-width="2" fill="none"/></svg>'
    }[kind];
    return '<button type="button" data-act="card-' + kind + '">' + art + '<span>' + esc(label) + '</span></button>';
  }
  function padHtml() {
    const p = call.pad;
    const keys = (list, kind) => list.map(k => '<button type="button" class="' + (p[kind] === k ? 'on' : '') + '" data-pad="' + kind + ':' + k + '">' + (kind === 't' ? toneSvg(k) : esc(k)) + '</button>').join('');
    const current = (p.i ? (p.i === '∅' ? '' : p.i) : '?') + (p.f || '?') + (p.t || '?');
    return '<div class="pad"><div class="lbl">聲母</div><div class="keys">' + keys(INITIALS, 'i') + '</div><div class="lbl">韻母</div><div class="keys">' + keys(FINALS, 'f') + '</div><div class="lbl">聲調（調形）</div><div class="keys">' + keys(['1', '2', '3', '5', '6'], 't') + '</div>' +
      '<div class="seq">當前：<span>' + esc(current) + '</span>　已拼：' + (p.seq.length ? p.seq.map(s => '<span>' + esc(s) + '</span>').join('') : '<em style="color:#777">還沒有</em>') + '</div>' +
      '<div class="row2"><button type="button" data-act="pad-add">加上這個音</button><button type="button" data-act="pad-clear">清空</button><button type="button" data-act="pad-back">返回</button></div>' +
      '<button type="button" class="primary" data-act="pad-send">' + (call.padMode === 'type' ? '打字發出去' : '念給外婆聽') + '</button></div>';
  }
  const TAG_LIT = '20260713070305';
  const TAG_OLD = '20260713070217';
  const SMALL_NAME = /阿\s*[麦麥默莫墨脉脈陌]|[麦麥]/;
  const TITLES = ['大舅', '舅舅', '二舅', '大伯', '伯父', '伯伯', '舅媽', '伯母', '外婆', '奶奶', '小姨', '理事', '管事', '陳伯', '有福叔', '秋雲嫂子', '我', '他', '她', '不知道', '不曉得'].map(LANG.fold);
  const WRITERS = LANG.keys({ '許建國': 'jianguo', '建國': 'jianguo', '李秋雲': 'qiuyun', '秋雲': 'qiuyun', '王有福': 'youfu', '有福': 'youfu', '陳守義': 'shouyi', '守義': 'shouyi', '許禾': 'xuhe', '禾禾': 'xuhe' });
  const WRITER_LINES = {
    jianguo: [['yi', '小姨：……建國哥？溪，你莫亂講。'], ['ev', '外婆半天沒出聲。'], ['gp', '外婆：寫。']],
    qiuyun: [['yi', '小姨：秋雲嫂子？'], ['gp', '外婆：寫。']],
    youfu: [['yi', '小姨：有福叔？'], ['gp', '外婆：寫。']],
    shouyi: [['yi', '小姨：陳伯？他那幾天在醫院啊。'], ['gp', '外婆：你講寫就寫。']],
    xuhe: [['yi', '小姨：禾禾自己？'], ['gp', '外婆：寫。']],
    other: [['yi', '小姨：寫上了。']]
  };
  function askStair() { say('gp', '外婆：她站在第幾級？我往下走'); call.step = 'stair'; }
  function tagStep() {
    const raw = ((document.getElementById('tagNo') || {}).value || '').trim();
    const v = XM.norm(raw).replace(/^sfm/, '');
    if (!v) return;
    say('me', raw);
    const head = TAG_LIT.slice(0, 10);
    if (v === TAG_LIT) {
      call.tag = v;
      say('yi', '小姨：SFM' + v + '，寫上了。');
      say('gp', '外婆：看燈人是哪個？就是在燈上寫禾禾名字的那個。名字寫上，契才有人接；寫錯了，契冇人接，就落回禾禾身上。');
      call.step = 'writer';
    } else if (v === head) say('yi', '小姨：後頭還有四個數，泡糊了的那幾個，你曉得是幾？');
    else if (v === TAG_OLD) say('gp', '外婆：這是撤掉的那盞。水裡認的是現在亮著那盞。');
    else if (/^\d{14}$/.test(v) && v.startsWith(head)) say('gp', '外婆：這個號，水裡冇這盞燈。後頭四個是登記的鐘點，你再對一對。');
    else if (/^\d{14}$/.test(v)) say('yi', '小姨：前頭對不上。燈籤上看得清的是 SFM2026071307。');
    else say('yi', '小姨：就是燈籤上那一串，字母帶數字的。');
  }
  function writerStep(a) {
    if (a === 'writer-name') { call.step = 'writerName'; return; }
    say('me', '我不曉得');
    say('gp', '外婆：不曉得就莫亂寫。條子不燒了，先喊人。');
    askStair();
  }
  function writerNameStep() {
    const raw = ((document.getElementById('writerName') || {}).value || '').trim();
    const v = XM.norm(raw);
    if (!v) return;
    say('me', raw);
    if (SMALL_NAME.test(LANG.fold(raw))) {
      XM.set('nameWritten');
      say('gp', '外婆：你寫下來了？');
      say('ev', '河面上起了一陣風。台階上的手電滅了');
      call.step = 'over';
      finish('be', 'slip');
      return;
    }
    if (TITLES.includes(v) || !/^[\u4e00-\u9fff]{2,4}$/.test(v)) { say('yi', '小姨：條子上要寫大名。'); return; }
    const who = WRITERS[v] || 'other';
    call.writer = { who, name: raw };
    WRITER_LINES[who].forEach(([c, t]) => say(c, t));
    burn();
  }
  function burn() {
    const right = call.writer.who === 'jianguo';
    say('ev', '外婆在渡口把條子點著了。');
    say('ev', right ? '火苗直直往上走，條子燒得乾乾淨淨。' : '火苗往水那邊歪了一下，條子燒完了。');
    say('ev', '過了一會兒，小姨的手機響了，是救援隊：K7那盞燈滅了，順水漂走了。');
    if (right) {
      say('yi', '小姨：建國哥在上面幾級坐著，一句話冇講。');
      XM.set('lanternWithdrawn');
    } else XM.set('slipWrong', call.writer.name);
    askStair();
  }

  function act(a) {
    const s = call.step;
    if (s === 'hello') { say('me', '在，外婆'); say('gp', '外婆：子時到了冇？'); call.step = 'zishi'; }
    else if (s === 'zishi') {
      if (a === 'zishi-ok') {
        say('me', '到了，現在十一點');
        say('gp', '外婆：水上那盞燈放下去了，網上撤不脫。老規矩，燒條子撤。');
        say('gp', '外婆：燈籤上那個號，你講給秀芝。');
        say('yi', '小姨：就是燈籤號。救援隊拍的那張燈籤上有，後頭四個泡糊了。');
        call.step = 'tag';
      } else { say('me', a === 'zishi-no' ? '還冇，要等到十二點' : '子時已經過了'); say('yi', '小姨：黃曆上寫著子時是夜裡十一點到一點，現在就是'); say('gp', '外婆：子時到了冇？'); }
    } else if (s === 'tag') tagStep();
    else if (s === 'writer') writerStep(a);
    else if (s === 'writerName') writerNameStep();
    else if (s === 'stair') {
      const v = XM.norm((document.getElementById('stairNo') || {}).value);
      if (!v) return;
      say('me', '第' + v + '級');
      if (v === '7' || v === LANG.fold('七')) {
        say('ev', '外婆扶著欄杆往下走，一級、兩級……停在第七級');
        if (XM.flag('lanternWithdrawn') && !XM.flag('accountLocked')) say('yi', '小姨：建國哥站起來了，一直低著頭弄手機。');
        say('gp', '外婆：她屋裡叫的那個，你聽過的。講給我聽');
        call.step = 'name';
      } else say('gp', '外婆：那級我看過了，沒有');
    } else if (s === 'name') {
      if (a === 'openpad' || a === 'typepad') { call.padMode = a === 'typepad' ? 'type' : 'say'; call.step = 'pad'; }
    } else if (s === 'pad') {
      const p = call.pad;
      if (a === 'pad-add') {
        if (!p.i || !p.f || !p.t) { XM.toast('聲母、韻母、聲調都要選'); return; }
        const syl = (p.i === '∅' ? '' : p.i) + p.f + p.t;
        if (!SYLLABLES.includes(syl)) { XM.toast('白鷺渡話裡沒有這個音'); return; }
        p.seq.push(syl); p.i = p.f = p.t = null;
      } else if (a === 'pad-clear') { p.seq = []; }
      else if (a === 'pad-back') { p.seq = []; p.i = p.f = p.t = null; call.step = 'name'; }
      else if (a === 'pad-send') {
        if (!p.seq.length) return;
        const core = p.seq.filter(x => !['zuan3', 'lai2', 'o6'].includes(x)).join(' ');
        const isName = core === 'a1 mo5' || core === 'mo5';
        if (call.padMode === 'type') {
          say('me', '（打字）' + p.seq.join(' '));
          if (isName) {
            XM.set('nameWritten');
            say('yi', '小姨：溪，你怎麼打成字了……');
            say('gp', '外婆：你寫下來了？');
            say('ev', '外婆沒有再出聲。');
            call.step = 'over';
            finish('be', 'typed');
          } else {
            say('yi', '小姨：外婆不認得字。要講，就講出來。');
            p.seq = [];
            call.step = 'name';
          }
          renderCall();
          return;
        }
        say('me', '（說）' + p.seq.join(' '));
        if (isName) {
          if (XM.flag('nameWritten')) {
            say('gp', '外婆：這個名……你寫下來過');
            say('ev', '外婆沒有再出聲。河上有人笑了一下');
            call.step = 'over';
            finish('be', 'written');
          } else {
            say('gp', '外婆：mo……是地裡長的那個，還是寫字那個，還是號脈那個？');
            call.step = 'card';
          }
        } else {
          call.wrongName += 1;
          say('gp', call.wrongName >= 4 ? '外婆：子時三刻要到了……' : '外婆：不是這個音');
          if (call.wrongName >= 5) { call.step = 'over'; say('ev', '子時三刻過了'); finish('be', 'late'); }
          p.seq = [];
        }
      }
    } else if (s === 'card') {
      if (a === 'card-wheat') { say('me', '地裡長的那個'); say('gp', '外婆：對，就是她。我喊一聲，你跟一聲'); call.step = 'proto'; }
      else say('gp', '外婆：不是。你再想想，那伢子的名是保命的');
    } else if (s === 'proto') {
      if (a === 'proto-ok') { say('me', '外婆喊完，我跟一聲'); call.step = 'calls'; call.round = 0; say('ev', '外婆清了清嗓子'); }
      else say('gp', '外婆：老規矩，屋裡人跟在後頭');
    } else if (s === 'calls') {
      say('gp', '外婆：阿mo——轉來哦——');
      say('me', '（跟）阿mo——');
      call.round += 1;
      if (call.round === 2) {
        say('water', '河心有人在喊：「許禾——」。聲音很年輕，是個男伢子');
        if (XM.flag('slipWrong')) {
          say('ev', '你還沒來得及開口，台階底下先應了一聲：「哎——」是禾禾');
          call.step = 'over';
          finish('kong');
        } else {
          say('yi', '小姨：溪！河裡在喊她大名！');
          call.step = 'water';
        }
      } else if (call.round >= 3) {
        say('ev', '第三聲落下，台階底下有人應了。拖著尾音，是屋裡那種應法');
        call.step = 'over';
        finish(XM.flag('lanternWithdrawn') && XM.flag('accountLocked') ? 'te' : 'ne');
      }
    } else if (s === 'water') {
      if (a === 'water-small') { say('me', '（跟著外婆）阿mo——轉來哦——'); say('ev', '河心那個聲音停了一下'); call.step = 'calls'; }
      else {
        say('me', a === 'water-big' ? '許禾！' : '……');
        say('water', '河心：「哎——」');
        say('ev', '是禾禾的聲音。她應了第三聲');
        call.step = 'over';
        finish('be', a === 'water-big' ? 'bigname' : 'silent');
      }
    }
    renderCall();
  }
  function wireCall() {
    const ctl = document.getElementById('ctl');
    if (!ctl) return;
    ctl.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => act(b.dataset.act)));
    ctl.querySelectorAll('[data-pad]').forEach(b => b.addEventListener('click', () => {
      const [kind, val] = b.dataset.pad.split(':');
      call.pad[kind] = val;
      renderCall();
    }));
    [['stairNo', 'stair'], ['tagNo', 'tag'], ['writerName', 'writer']].forEach(([id, a]) => {
      const input = document.getElementById(id);
      if (input) { input.focus(); input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) act(a); }); }
    });
  }

  let snoozed = false;
  function ringIfReady() {
    if (XM.flag('contractRead') && XM.flag('chenAdded') && !XM.flag('callRinging') && !XM.flag('callStarted') && !ending()) XM.set('callRinging');
  }
  function ring() {
    const old = document.getElementById('incoming');
    const want = XM.flag('callRinging') && !XM.flag('callStarted') && !ending() && !snoozed && !/^#\/call/.test(location.hash);
    if (!want) { if (old) old.remove(); return; }
    if (old) return;
    const chenFirst = XM.flag('chenAdded') && !XM.flag('accountLocked');
    const box = document.createElement('div');
    box.id = 'incoming';
    box.className = 'incoming';
    box.innerHTML = '<img src="assets/img/av-waipo.jpg" alt=""><b>外婆</b><span>邀請你視頻通話</span><small>22:59</small>' +
      '<div class="ans"><button type="button" class="no" id="decline">' + (chenFirst ? '先跟陳伯說' : '拒絕') + '</button><button type="button" class="yes" id="accept">接聽</button></div>';
    app.parentNode.appendChild(box);
    box.querySelector('#accept').addEventListener('click', () => { box.remove(); location.hash = '#/call'; });
    box.querySelector('#decline').addEventListener('click', () => {
      snoozed = true;
      box.remove();
      if (chenFirst && location.hash !== '#/chat/chenbo') location.hash = '#/chat/chenbo';
    });
  }

  app.addEventListener('click', e => {
    if (e.target.closest('.bubble.voice')) { XM.toast('語音已過期，只保留了轉文字'); return; }
    const chip = e.target.closest('[data-chen]');
    if (chip) chenSay(Number(chip.dataset.chen));
  });

  ringIfReady();
  const router = XM.route([
    [/^\/$/, home],
    [/^\/chats$/, chats],
    [/^\/chat\/(\w+)$/, thread],
    [/^\/info\/(\w+)$/, groupInfo],
    [/^\/contacts$/, contacts],
    [/^\/profile\/(\w+)$/, profile],
    [/^\/add$/, addFriend],
    [/^\/discover$/, discover],
    [/^\/moments$/, moments],
    [/^\/album$/, album],
    [/^\/album\/(\d+)$/, photo],
    [/^\/me$/, me],
    [/^\/reset$/, resetPage],
    [/^\/call$/, callPage],
    [/^\/recall$/, recallPage],
    [/^\/nocall$/, () => { view(bar('電話', '#/') + '<div class="scroll"><div class="form-page"><div class="note">最近沒有來電。</div></div></div>'); }],
    [/^\/ending\/([\w-]+)$/, () => { location.replace('ending.html'); }]
  ], home);
  const progress = () => { const s = XM.state; return JSON.stringify([s.ending, Object.keys(s.flags).filter(k => !k.startsWith('seen:')).sort().map(k => [k, s.flags[k]])]); };
  let shown = progress();
  let hadContract = XM.flag('contractRead');
  XM.onChange(() => {
    const contract = XM.flag('contractRead');
    if (contract && !hadContract) ringIfReady();
    hadContract = contract;
    const now = progress();
    if (now === shown) { ring(); return; }
    shown = now;
    const h = location.hash;
    if (/^#\/(call|chat\/chenbo|add)/.test(h)) { setStatus(/call/.test(h)); ring(); return; }
    router();
  });
  window.addEventListener('hashchange', () => { if (/^#?\/?$/.test(location.hash)) { snoozed = false; ring(); } });
  setInterval(() => setStatus(/call|^#\/$|^$/.test(location.hash) || location.hash === ''), 30000);
})();
