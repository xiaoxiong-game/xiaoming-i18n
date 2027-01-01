(function () {
  'use strict';
  // 语言层：决定显示哪种语言，按语言载入脚本和图片，把输入折成同一种写法再比对。
  // 加新语言：LIST 加一行，PICK 加一条浏览器语言规则，js/<语言>/ 放一套脚本。
  var CFG = { key: 'xiaoming-i18n.lang', save: 'xiaoming-i18n.state.v1' };
  var LIST = [['zh-Hans', '简体'], ['zh-Hant', '繁體']];
  var PICK = [[/^zh-hans\b/i, 'zh-Hans'], [/^zh\b.*\b(hant|tw|hk|mo)\b/i, 'zh-Hant'], [/^zh\b/i, 'zh-Hans']];
  var LS = null, SS = null;
  try { LS = window.localStorage; SS = window.sessionStorage; } catch (e) {}
  var get = function (s, k) { try { return s.getItem(k); } catch (e) { return null; } };
  var put = function (s, k, v) { try { s.setItem(k, v); } catch (e) {} };
  var known = function (id) { return LIST.some(function (x) { return x[0] === id; }); };
  var HAN = /[\u3400-\u9fff]/;

  // 手动选过的一直用；已经开始玩的沿用当时的语言；其余按浏览器语言的先后顺序挑，都没有就用简体。
  function pick() {
    var saved = String(get(LS, CFG.key) || '').split('|');
    if (known(saved[0]) && (saved[1] === 'm' || get(LS, CFG.save) !== null)) return saved[0];
    var want = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''], id = '';
    for (var i = 0; i < want.length && !id; i++) for (var j = 0; j < PICK.length; j++) if (PICK[j][0].test(want[i])) { if (known(PICK[j][1])) id = PICK[j][1]; break; }
    id = id || LIST[0][0];
    put(LS, CFG.key, id + '|a');
    return id;
  }
  var cur = pick(), base = cur === LIST[0][0];
  document.documentElement.lang = base ? 'zh-CN' : cur;

  // 繁体字、异体字折成简体，只用来比对，不用来显示。
  var FOLD = {}, F = "丟丢並并乾干亂乱佈布併并來来侷局係系俬私倉仓個个們们備备傢家傳传僅仅價价優优兒儿內内兩两冊册凈净凍冻別别刪删剛刚創创劃划劉刘動动務务區区厤历厭厌厲厉吳吴員员唸念問问啓启啟启喪丧喫吃單单嗎吗噹当嚇吓嚮向國国園园圓圆圖图報报場场塊块墰坛壇坛壓压壜坛壞坏夠够夢梦媽妈孃娘孫孙學学實实寧宁寫写寬宽將将專专尋寻對对導导屢屡屬属嵗岁帶带幫帮幷并幹干幾几庫库廟庙廳厅張张強强彆别彔录後后徑径從从復复徵征愛爱態态慶庆憑凭應应懶懒懸悬戲戏戶户拚拼捨舍捲卷掃扫掛挂換换揹背損损撈捞撥拨撿捡擔担據据擺摆擾扰攔拦攝摄敎教數数斷断於于時时暢畅暫暂曆历曉晓曏向曬晒書书會会朮术東东枱台査查桿杆條条業业榘矩榦干構构樂乐樓楼標标樣样機机檔档檢检檯台檻槛欄栏權权歡欢歲岁歷历歸归殘残殤殇決决沒没沖冲涼凉淨净淩凌淺浅渾浑湊凑湯汤準准溝沟溼湿滅灭滿满漢汉漲涨濕湿瀏浏灘滩灣湾為为無无煙烟熱热燈灯燒烧燭烛爲为爺爷牀床狀状現现畢毕畫画異异畵画當当疊叠發发盞盏眞真眾众瞭了確确碼码祇只祕秘禮礼種种稱称穀谷窩窝竈灶筆笔筍笋箇个節节簽签籃篮籤签紀纪約约紅红純纯紙纸級级紮扎細细紹绍終终組组結结絕绝絡络給给統统絶绝經经綫线維维網网緒绪線线編编緩缓練练縣县縮缩總总織织繫系繼继續续纏缠纔才罈坛罎坛羣群義义習习翫玩聞闻聯联聲声聽听脈脉脩修脫脱腦脑腳脚臘腊臨临臺台與与舊旧舖铺菸烟萬万葉叶著着葦苇蒐搜蔥葱薩萨藍蓝蘆芦蘭兰處处虛虚號号虧亏衆众術术衕同衚胡衛卫衝冲衞卫衹只裏里補补裝装裡里製制複复褲裤襬摆覆复見见規规視视親亲覽览計计訊讯討讨訓训託托記记訪访設设許许訴诉診诊註注証证詢询試试話话該该詳详誌志認认語语說说説说誰谁課课調调請请論论謎谜講讲謝谢證证識识譜谱議议護护讀读讓让谿溪貓猫責责買买費费貼贴資资賣卖賬账趕赶車车軍军軟软較较輕轻輩辈輯辑輸输轉转辦办農农迴回逕径這这連连週周進进遊游過过違违遠远適适遷迁選选還还邊边鄉乡醜丑醫医釣钓鈅钥鈡钟鈴铃銷销鋪铺錄录錢钱錯错録录錶表鍋锅鍾钟鎖锁鎭镇鎮镇鏈链鏡镜鐘钟鐺铛鑰钥長长門门閉闭開开閏闰閑闲閒闲間间閤合閱阅閲阅闆板闇暗關关陣阵陳陈隊队階阶隨随隱隐隻只雙双離离難难雲云電电靜静鞦秋韆千韻韵響响頁页頂顶項项順顺須须預预頓顿領领頭头頻频題题願愿類类顫颤顯显風风颱台飛飞飯饭飲饮餃饺餅饼養养餬糊馬马驗验體体髮发鬆松鬍胡鬚须魚鱼鳳凤鳴鸣鵝鹅鷺鹭麥麦麪面麫面麵面麼么麽么黃黄點点鼕冬齡龄齣出";
  for (var i = 0; i < F.length; i += 2) FOLD[F[i]] = F[i + 1];
  function fold(s) { return String(s == null ? '' : s).replace(/[\u3400-\u9fff]/g, function (c) { return FOLD[c] || c; }); }

  // 简体转成当前语言：只用于网页里的固定文字、存档里的文字和网址。正文脚本是事先转好的。
  var MAP = null, EXC = [], BACK = [];
  function table(map, exc, back) { MAP = {}; for (var i = 0; i < map.length; i += 2) MAP[map[i]] = map[i + 1]; EXC = exc; BACK = back; }
  function fix(s, out, list) { list.forEach(function (e) { for (var i = s.indexOf(e[0]); i >= 0; i = s.indexOf(e[0], i + 1)) out[i + e[1]] = e[2]; }); return out.join(''); }
  function t(s) {
    s = String(s == null ? '' : s);
    if (base || !MAP || !/[\u3400-\u9fff“”‘’]/.test(s)) return s;
    var out = s.split('').map(function (c) { return MAP[c] || c; });
    return fix(s, out, EXC);
  }
  // 还原成简体原文。和 fold 的差别：“土著”“乾隆”这类本来就这么写的字不动。存档、按名字算颜色时用。
  function orig(s) { s = String(s == null ? '' : s); if (base) return s; s = fold(s); return fix(s, s.split(''), BACK); }

  // 把网页里写好的固定文字和图片换成当前语言；要在页面脚本画内容之前调用。
  function dom() {
    if (base) return;
    var attrs = ['alt', 'title', 'placeholder', 'aria-label', 'content'];
    (function walk(n) {
      if (n.nodeType === 3) { var v = t(n.data); if (v !== n.data) n.data = v; return; }
      if (n.nodeType === 1) {
        if (/^(SCRIPT|STYLE)$/.test(n.tagName)) return;
        attrs.forEach(function (a) { if (n.hasAttribute(a)) { var o = n.getAttribute(a), v = t(o); if (v !== o) n.setAttribute(a, v); } });
        if (n.tagName === 'IMG') { var s = n.getAttribute('src'), d = img(s); if (d !== s) n.setAttribute('src', d); }
      }
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
    })(document);
  }

  var FILES = { 'zh-Hant': ["js/core.js","js/ending.js","js/miao.js","js/page-blog.js","js/page-mirror.js","js/page-news.js","js/page-rescue.js","js/page-space.js","js/page-zupu.js","js/phone-data.js","js/phone.js","js/tieba-data.js","js/tieba.js"] }, IMGS = { 'zh-Hant': ["assets/img/club-poster.jpg","assets/img/drone-k7-night.jpg","assets/img/drone-k7.jpg","assets/img/k7-tag.jpg","assets/img/news-2025-space.jpg","assets/img/shaigu.jpg","assets/img/xunren.jpg"] };
  function inDir(p) { var i = p.lastIndexOf('/'); return p.slice(0, i + 1) + cur + '/' + p.slice(i + 1); }
  // 网址后面可能带版本号（如 js/core.js?v=20270101，线上 2026-12-31 起防缓存加的），比对清单时去掉，载入时保留
  function bare(p) { return String(p || '').split(/[?#]/)[0]; }
  function img(p) { return !base && p && (IMGS[cur] || []).indexOf(bare(p)) >= 0 ? inDir(p) : p; }
  function js(p) { document.write('<script src="' + (!base && (FILES[cur] || []).indexOf(bare(p)) >= 0 ? p.replace(/^js\//, 'js/' + cur + '/') : p) + '"><\/script>'); }

  // 有些图片地址是脚本运行时拼出来的（如 'img/photos/scan_' + 编号 + '.jpg'），事先换不到。
  // 非简体时盯住页面：出现新图片、或图片地址被改，有这种语言的版本就换过去。简体不走这里。
  if (!base && (IMGS[cur] || []).length && window.MutationObserver) {
    var swapImg = function (el) { if (el && el.tagName === 'IMG') { var s = el.getAttribute('src'), d = img(s); if (d !== s) el.setAttribute('src', d); } };
    new MutationObserver(function (recs) {
      recs.forEach(function (r) {
        if (r.type === 'attributes') return swapImg(r.target);
        r.addedNodes.forEach(function (n) { if (n.nodeType === 1) { swapImg(n); if (n.querySelectorAll) [].forEach.call(n.querySelectorAll('img'), swapImg); } });
      });
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
  }

  // 换语言：记下选择，原地重新载入。网址里的中文（搜索词、条目名）在载入后跟着换写法。
  function turn() { put(SS, CFG.key + '.turn', '1'); location.reload(); }
  function choose(id) { if (id === cur || !known(id)) return; put(LS, CFG.key, id + '|m'); turn(); }
  function ready() {
    if (!get(SS, CFG.key + '.turn')) return;
    try { SS.removeItem(CFG.key + '.turn'); } catch (e) {}
    var conv = function (s) { return base ? fold(s) : t(fold(s)); };
    var h = location.hash.replace(/(?:%[0-9a-f]{2})+/gi, function (x) { try { var d = decodeURIComponent(x); return HAN.test(d) ? encodeURIComponent(conv(d)) : x; } catch (e) { return x; } }).replace(/[\u3400-\u9fff]+/g, conv);
    if (h !== location.hash) history.replaceState(history.state, '', h);
  }

  // 别的标签页换了语言，这一页也跟着换；正在进行、重来会丢的剧情（LANG.hold）等结束再换。
  var waiting = 0;
  function follow() {
    var id = String(get(LS, CFG.key) || '').split('|')[0];
    if (!known(id) || id === cur) { clearInterval(waiting); waiting = 0; return; }
    if (LANG.hold && LANG.hold()) { if (!waiting) waiting = setInterval(follow, 1000); return; }
    turn();
  }
  window.addEventListener('storage', function (e) { if (e.key === CFG.key) follow(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) follow(); });

  // 首页右上角的语言切换。
  function mount(host) {
    if (!host || host.querySelector('.langsw')) return;
    var box = document.createElement('div');
    box.className = 'langsw';
    LIST.forEach(function (x) {
      var b = document.createElement('button');
      b.type = 'button'; b.lang = x[0]; b.textContent = x[1];
      b.setAttribute('aria-pressed', x[0] === cur ? 'true' : 'false');
      b.addEventListener('click', function () { choose(x[0]); });
      box.appendChild(b);
    });
    host.appendChild(box);
  }

  function keys(o) { var r = {}; Object.keys(o || {}).forEach(function (k) { r[fold(k)] = o[k]; }); return r; }
  // 正文里找搜索词（简繁都算），把找到的部分包起来；其余照常转义。
  function mark(text, kw, esc, open, close) {
    text = String(text); var f = fold(text), k = fold(kw), out = '', at = 0, i;
    if (!k) return esc(text);
    while ((i = f.indexOf(k, at)) >= 0) { out += esc(text.slice(at, i)) + open + esc(text.slice(i, i + k.length)) + close; at = i + k.length; }
    return out + esc(text.slice(at));
  }

  var LANG = window.LANG = {
    cur: cur, base: base, fold: fold, orig: orig, keys: keys, t: t, table: table, dom: dom, img: img, js: js, mark: mark, mount: mount, ready: ready, hold: null,
    // 存档统一存简体写法，两种语言共用一份进度。
    from: function (raw) { return base || raw == null ? raw : t(raw); },
    to: function (raw) { return base ? raw : orig(raw).replace(/[「」『』]/g, function (q) { return { '「': '“', '」': '”', '『': '‘', '』': '’' }[q]; }); }
  };
  if (base) ready();
  else document.write('<link rel="stylesheet" href="css/' + cur + '.css"><script src="js/' + cur + '/map.js"><\/script><script>LANG.ready()<\/script>');
})();
