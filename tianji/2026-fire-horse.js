'use strict';
const productId = '';
const slug = '2026-fire-horse';
const toolURL = 'https://soldierking04d.github.io/tianji/2026-fire-horse.html';
const strings = {
  "zh-Hans": {
    "brand": "问天机",
    "title": "2026 丙午火马年五行简测与真太阳时 · 问天机",
    "description": "出生日期和城市，算当地正午的真太阳时偏移、日主五行和一句火马年锦囊。免登录，仅供文化娱乐。",
    "eyebrow": "2026 · 丙午火马年",
    "heading": "你的日主五行是什么？",
    "lead": "选生日和出生城市，看太阳与钟表相差几分钟，收下一句流年锦囊。",
    "safe": "免登录 · 生日与城市只在本页计算",
    "birth": "出生日期（公历）",
    "city": "出生城市",
    "go": "揭晓我的五行",
    "sample": "先看示例",
    "limits": "当地正午简测 · 仅供文化娱乐",
    "invalid": "请选择 1900 年至今天之间有效的公历生日。",
    "timezone": "本机时区资料无法确认该日正午，请换日期或更新浏览器。",
    "result": "日主五行",
    "offset": "真太阳时偏移",
    "solar": "正午对应太阳时",
    "longitude": "经度校正",
    "eot": "均时差",
    "tip": "火马年锦囊",
    "minutes": "分",
    "note": "分享图和文案不含出生日期与城市。",
    "appTitle": "想知道出生那一刻的四柱？",
    "appBody": "在 iPhone 上离线排四柱、看十神和大运，摇乾隆通宝铜钱起六爻，抽妈祖六十甲子灵签，或拍下书桌看九宫风水明暗。生辰与照片留在本机。",
    "q1": "真太阳时为什么会变？",
    "a1": "以当地 12 点为准，城市中心东经每度加 4 分钟，西经为负，再减去当天与 UTC 的时差，加上均时差近似值。时区与夏令时取自设备的历史数据，不同版本可能有差异。",
    "q2": "为什么换城市，五行可能不变？",
    "a2": "以 2000 年 1 月 7 日甲子日为基准，按公历午夜换日，用日干定五行。城市改变太阳时，正午校正通常不跨日。缺少出生时刻，午夜附近或按子初换日可能得出不同结果。这里只提供文化娱乐简测。",
    "q3": "需要上传生辰或安装 App 吗？",
    "a3": "不用，网页免费在浏览器内计算。只在你选择分享时才把不含生日和城市的结果交给系统。",
    "q4": "问天机 iPhone 版支持真太阳时八字和摇铜钱的六爻易经占卦吗？",
    "a4": "即将上线的 iPhone 版可用经度和均时差排八字。握稳手机轻摇六次，或点按投掷虚拟乾隆通宝，每次得到一爻。网页仅提供正午简测。"
  },
  "zh-Hant": {
    "brand": "問天機",
    "title": "2026 丙午火馬年五行簡測與真太陽時 · 問天機",
    "description": "輸入出生日期和城市，查看當地正午的真太陽時偏移、日主五行與火馬年提點。免登入，僅供文化娛樂。",
    "eyebrow": "2026 · 丙午火馬年",
    "heading": "你的日主五行是什麼？",
    "lead": "選生日和出生城市，看看太陽與時鐘相差幾分鐘，收下一句流年提點。",
    "safe": "免登入 · 生日與城市只在本頁計算",
    "birth": "出生日期（國曆）",
    "city": "出生城市",
    "go": "揭曉我的五行",
    "sample": "先看範例",
    "limits": "當地正午簡測 · 僅供文化娛樂",
    "invalid": "請選擇 1900 年至今天之間有效的國曆生日。",
    "timezone": "裝置的時區資料無法確認該日正午，請換日期或更新瀏覽器。",
    "result": "日主五行",
    "offset": "真太陽時偏移",
    "solar": "正午對應太陽時",
    "longitude": "經度校正",
    "eot": "均時差",
    "tip": "火馬年提點",
    "minutes": "分",
    "note": "分享圖與文字不含出生日期與城市。",
    "appTitle": "想知道出生那一刻的四柱？",
    "appBody": "在 iPhone 上離線排四柱、看十神和大運，搖乾隆通寶銅錢起六爻，抽媽祖六十甲子靈籤，或拍下書桌看九宮風水明暗。生辰與照片留在本機。",
    "q1": "真太陽時為什麼會變？",
    "a1": "以當地 12 點為準，市中心東經每度加 4 分鐘，西經為負，再減去當天與 UTC 的時差，加上均時差近似值。時區與日光節約時間取自裝置的歷史資料，不同版本可能有差異。",
    "q2": "為什麼換城市，五行可能不變？",
    "a2": "以 2000 年 1 月 7 日甲子日為基準，按國曆午夜換日，用日干定五行。城市改變太陽時，正午校正通常不跨日。缺少出生時刻，午夜附近或按子初換日可能得出不同結果。僅供文化娛樂。",
    "q3": "需要上傳生辰或安裝 App 嗎？",
    "a3": "不用，網頁免費在瀏覽器內計算。只有選擇分享時，才會把不含生日與城市的結果交給系統。",
    "q4": "問天機 iPhone 版支援真太陽時八字與搖銅錢的六爻易經占卦嗎？",
    "a4": "即將推出的 iPhone 版可用經度與均時差排八字。握穩手機輕搖六次，或點按投擲虛擬乾隆通寶，每次得到一爻。網頁僅提供正午簡測。"
  },
  "ko": {
    "brand": "천기",
    "title": "2026 병오년 오행과 진태양시 간편 풀이 · 천기",
    "description": "생년월일과 도시로 정오의 진태양시 보정값과 일간의 오행을 찾아보세요. 로그인 없이 즐기는 병오년 한마디.",
    "eyebrow": "2026 · 병오년 붉은 말의 해",
    "heading": "내 일간은 어떤 오행일까?",
    "lead": "생일과 태어난 도시를 고르면 태양과 시계의 시차와 올해의 한마디를 알려 드려요.",
    "safe": "로그인 없이 이 기기에서만 계산",
    "birth": "생년월일 (양력)",
    "city": "태어난 도시",
    "go": "내 오행 보기",
    "sample": "예시 보기",
    "limits": "현지 정오 기준 · 재미로만 봐 주세요",
    "invalid": "1900년부터 오늘까지의 양력 날짜를 선택하세요.",
    "timezone": "이 날짜의 정오를 확인할 수 없어요. 날짜를 바꾸거나 브라우저를 업데이트하세요.",
    "result": "일간의 오행",
    "offset": "진태양시 보정값",
    "solar": "정오의 진태양시",
    "longitude": "경도 보정",
    "eot": "균시차",
    "tip": "병오년 한마디",
    "minutes": "분",
    "note": "공유 이미지와 문구에는 생일과 도시가 표시되지 않아요.",
    "appTitle": "태어난 시각의 사주가 궁금하다면",
    "appBody": "iPhone에서 오프라인으로 사주, 십신과 대운을 살펴보세요. 건륭통보 동전으로 육효를 뽑고 마조 육십갑자 제비를 읽거나 책상 사진의 구궁 풍수 명암을 비교해요. 생년월일과 사진은 기기에 남아요.",
    "q1": "진태양시는 왜 달라지나요?",
    "a1": "현지 정오에 도심 경도 1도당 4분을 더하고(서경은 음수) 그날의 UTC 시차를 뺀 뒤 균시차 근삿값을 더해요. 과거 표준시와 서머타임은 기기 자료에 따라 다를 수 있어요.",
    "q2": "도시를 바꿔도 오행이 같은 이유는?",
    "a2": "2000년 1월 7일 갑자일을 기준으로 양력 자정에 날을 바꿔 일간의 오행을 구해요. 도시마다 태양시는 다르지만 정오에 날짜가 바뀌기는 드물어요. 출생 시각을 모르므로 자정 무렵이나 밤 11시를 기준으로 할 때 달라질 수 있어요. 재미로만 보세요.",
    "q3": "생년월일을 보내거나 앱을 설치해야 하나요?",
    "a3": "아니요. 브라우저에서 무료로 계산해요. 공유를 눌러야 생일과 도시를 뺀 결과가 기기의 공유 기능으로 넘어가요.",
    "q4": "천기 iPhone 앱에서 진태양시 사주와 동전을 흔드는 주역 육효를 체험할 수 있나요?",
    "a4": "출시 예정인 iPhone 앱에서는 경도와 균시차를 반영해 사주를 계산해요. 휴대폰을 잡고 여섯 번 가볍게 흔들거나 가상 건륭통보를 탭해 한 효씩 뽑아요. 웹은 정오 기준 간이 풀이만 제공해요."
  },
  "ja": {
    "brand": "天機",
    "title": "2026年 丙午の五行と真太陽時を調べる · 天機",
    "description": "生年月日と都市から正午の真太陽時と日干の五行を計算。丙午の年に向けた一言を楽しめます。ログイン不要。",
    "eyebrow": "2026 · 丙午の年",
    "heading": "あなたの日干の五行は？",
    "lead": "誕生日と生まれた街を選ぶと、太陽と時計のずれと今年の一言がわかります。",
    "safe": "ログイン不要・入力内容は端末内で計算",
    "birth": "生年月日（西暦）",
    "city": "生まれた都市",
    "go": "五行を見る",
    "sample": "例を見る",
    "limits": "現地の正午で簡易計算・娯楽用",
    "invalid": "1900年から今日までの有効な日付を選んでください。",
    "timezone": "この日の正午を確認できません。別の日を選ぶかブラウザを更新してください。",
    "result": "日干の五行",
    "offset": "真太陽時の補正",
    "solar": "正午の真太陽時",
    "longitude": "経度補正",
    "eot": "均時差",
    "tip": "丙午の一言",
    "minutes": "分",
    "note": "画像や文章には誕生日も都市も入りません。",
    "appTitle": "生まれた時刻の四柱も知りたい方へ",
    "appBody": "iPhoneで四柱・通変星・大運をオフラインで確認。乾隆通宝を振って六爻を立て、媽祖の六十甲子のおみくじを引き、机の写真で九宮風水の明暗を比較できます。出生情報と写真は端末内で処理します。",
    "q1": "真太陽時はどう決まる？",
    "a1": "現地の正午を基準に、都心の東経1度ごとに4分を加え（西経は負）、その日のUTC時差を引き、均時差の近似値を加えます。過去の時差や夏時間は端末のデータによって異なります。",
    "q2": "都市を変えても五行が同じなのはなぜ？",
    "a2": "2000年1月7日の甲子を基準に、西暦の午前0時で日を区切り、日干から五行を求めます。都市で太陽時が変わっても正午は通常同じ日です。生時を使わないため、深夜の出生や23時で日を区切る流派では異なることがあります。娯楽用です。",
    "q3": "生年月日の送信やアプリのインストールは必要？",
    "a3": "不要です。ブラウザ内で無料で計算します。共有を選んだ時だけ、生年月日と都市を除く結果を端末の共有機能に渡します。",
    "q4": "天機のiPhone版では真太陽時の四柱推命と、銅銭を振る易占いを体験できますか？",
    "a4": "近日公開のiPhone版では経度と均時差を使って四柱を計算。端末をしっかり持って軽く6回振るか、タップで仮想の乾隆通宝を投げ、一爻ずつ立てます。ウェブ版は正午の簡易計算のみです。"
  },
  "en": {
    "brand": "TianJi",
    "title": "2026 Fire Horse · Day Master & solar time · TianJi",
    "description": "Find your Day Master element and apparent solar time offset at local noon. A free cultural reading for 2026. No sign-in.",
    "eyebrow": "2026 · YEAR OF THE FIRE HORSE",
    "heading": "What’s your birth element?",
    "lead": "Choose your birth date and city to see how the sun differs from the clock, with a thought for the year.",
    "safe": "No sign-in · Calculated on this device",
    "birth": "Birth date (Gregorian)",
    "city": "Birth city",
    "go": "Reveal my element",
    "sample": "Try an example",
    "limits": "Local noon · For entertainment",
    "invalid": "Choose a valid date between 1900 and today.",
    "timezone": "Local noon could not be resolved. Try another date or update your browser.",
    "result": "Day Master",
    "offset": "Solar offset",
    "solar": "Solar time at noon",
    "longitude": "Longitude correction",
    "eot": "Equation of time",
    "tip": "Fire Horse reflection",
    "minutes": "min",
    "note": "Your shared image and text omit your birth date and city.",
    "appTitle": "Go further with the time of birth",
    "appBody": "Explore the Four Pillars, Ten Gods and decade cycles offline on iPhone. Shake Qianlong coins for a six-line reading, draw one of 60 Mazu lots or compare light in a nine-grid feng shui view of your desk. Birth data and photos stay on device.",
    "q1": "Why does solar time differ?",
    "a1": "At local noon, take four minutes per degree of city-center longitude (west is negative), subtract the UTC offset for that date and add an estimate of the equation of time. Historical offsets and daylight saving depend on your device’s time zone data.",
    "q2": "Why can two cities give the same element?",
    "a2": "The day stem sets the element. We count Gregorian days from January 7, 2000 (Jia Zi) with a midnight boundary. Changing city shifts solar time but rarely the date at noon. Births near midnight or schools using a 23:00 boundary may differ. This is a cultural exercise.",
    "q3": "Do I send my birth date or install anything?",
    "a3": "No. The free calculator runs in your browser. Only when you choose to share does it hand a result without your date or city to your device.",
    "q4": "Does TianJi offer true solar time BaZi and a tactile I Ching coin oracle on iPhone?",
    "a4": "The upcoming iPhone app uses longitude and the equation of time for BaZi. Gently shake the phone six times or tap to cast virtual Qianlong coins, one line at a time. The web tool only offers a noon-based reading."
  }
};
const messages=()=>strings[lang];

// One static page per tool. Language changes never put quiz inputs in the URL.
const $ = id => document.getElementById(id);
const langs = ['zh-Hans','zh-Hant','ko','ja','en'];
const pick = (...choices) => choices[langs.indexOf(lang)];
function matchLocale(tag) {
  const id = String(tag||'').toLowerCase().replaceAll('_','-');
  if (/^zh(-|$)/.test(id)) return /^zh-(hant|tw|hk|mo)(-|$)/.test(id) ? 'zh-Hant' : 'zh-Hans';
  return ['ko','ja','en'].find(x => id===x || id.startsWith(x+'-'));
}
let lang = matchLocale(new URLSearchParams(location.search).get('lang')) ||
  (navigator.languages||[navigator.language]).map(matchLocale).find(Boolean) || 'en';
let current, imageFile, caption;
const common = () => ({
  share: pick('分享图片','分享圖片','이미지 공유','画像をシェア','Share image'),
  copy: pick('复制文案','複製文案','문구 복사','テキストをコピー','Copy text'),
  again: pick('重新选择','重新選擇','다시 선택','選び直す','Start over'),
  soon: pick('iPhone 版即将上线','iPhone 版即將推出','iPhone 출시 예정','iPhone 版は近日公開','Coming soon to iPhone'),
  preview: pick('预览 App','預覽 App','앱 미리 보기','アプリを見る','Preview app'),
  support: pick('技术支持','技術支援','고객 지원','サポート','Support'),
  privacy: pick('隐私政策','隱私權政策','개인정보 처리방침','プライバシー','Privacy'),
  faq: pick('常见问题','常見問題','자주 묻는 질문','よくある質問','Questions'),
  saved: pick('已请求下载图片','已請求下載圖片','다운로드를 요청했어요','ダウンロードを開始しました','Image download requested'),
  copied: pick('文案和链接已复制','文案和連結已複製','문구와 링크를 복사했어요','テキストとリンクをコピーしました','Text and link copied'),
  manual: pick('请长按复制下方文案','請長按複製下方文案','아래 문구를 길게 눌러 복사하세요','下の文章を長押ししてコピーしてください','Select and copy the text below'),
  nocanvas: pick('无法生成图片，可复制文案','無法產生圖片，可複製文案','이미지 대신 문구를 복사해 주세요','テキストのコピーをご利用ください','Image unavailable. You can copy the text.'),
});
function languageUI() {
  document.documentElement.lang = lang;
  const t = {...common(), ...messages()};
  document.title = t.title;
  document.querySelector('meta[name=description]').content=t.description;
  for (const node of document.querySelectorAll('[data-key]')) node.textContent = t[node.dataset.key];
  for (const link of document.querySelectorAll('[data-local]')) link.href = link.dataset.local+'?lang='+lang;
  for (const link of document.querySelectorAll('[hreflang].language')) {
    if (link.hreflang===lang) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  // Fill only with a verified, live Apple product ID. Never read it from a URL.
  if (/^[1-9]\d{7,10}$/.test(productId)) {
    $('soon').textContent='iPhone';
    $('preview').textContent='App Store ↗';
    $('preview').href='https://apps.apple.com/app/id'+productId;
  }
  configure();
  if (current) present(current,false);
}
function clearResult() {
  current = imageFile = caption = null;
  $('result').hidden = true;
  $('manual').value = '';
  $('manual').hidden = true;
  $('status').textContent = '';
}
function present(value, scroll=true) {
  current = value;
  $('result').hidden = false;
  $('status').textContent = '';
  $('manual').hidden = true;
  const labels = common();
  const link = toolURL+'?lang='+lang;
  const {copy,draw} = render(value);
  caption = [...copy,link].join('\n');
  $('share').disabled=true;
  imageFile=null;
  const canvas=document.createElement('canvas');
  canvas.width=1080;
  canvas.height=1440;
  try {
    const ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    draw(ctx,link.replace(/^https:\/\//,''));
    // Produce a File before the next tap so iOS keeps the share gesture active.
    const data = atob(canvas.toDataURL('image/png').split(',')[1]);
    imageFile = new File([Uint8Array.from(data,c=>c.charCodeAt(0))], slug+'-'+lang+'.png', {type:'image/png'});
    $('share').disabled=false;
  } catch { $('status').textContent=labels.nocanvas; }
  if (scroll) {
    $('result').focus({preventScroll:true});
    $('result').scrollIntoView({block:'start'});
  }
}
function ink(ctx, str, x, y, size, color, width=464, serif=false, weight=500) {
  ctx.fillStyle=color;
  const fonts=serif?'Georgia,"Songti SC","Hiragino Mincho ProN",AppleMyungjo,serif':'-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
  do {ctx.font=weight+' '+size--+'px '+fonts;} while (ctx.measureText(str).width>width && size>10);
  ctx.fillText(str,x,y,width);
}
function lines(ctx,str,x,y,size,width,color) {
  ctx.fillStyle=color;
  ctx.font='500 '+size+'px -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif';
  const words=lang==='en'||lang==='ko' ? str.match(/\S+\s*/gu) : str.match(/.[、。，！？：」）]*/gu);
  function wrap(limit) {
    const rows=[];
    let row='';
    for (const word of words) {
      if (row && ctx.measureText((row+word).trimEnd()).width>limit) {
        rows.push(row.trimEnd());row='';
      }
      row+=word;
    }
    return [...rows,row.trimEnd()];
  }
  // Balance short paragraphs and keep punctuation with its preceding character.
  let rows=wrap(width);
  for (let target=width-4;target>width*0.45;target-=4) {
    const attempt=wrap(target);
    if (attempt.length>rows.length) break;
    rows=attempt;
  }
  rows.forEach((text,index)=>ctx.fillText(text,x,y+index*size*1.4));
  y+=(rows.length-1)*size*1.4;
  return y;
}
function connect() {
  for (const link of document.querySelectorAll('.language')) link.addEventListener('click', event=>{
    if (event.ctrlKey||event.shiftKey||event.metaKey||event.altKey) return;
    event.preventDefault();
    lang=link.hreflang;
    try {history.replaceState(null,'',link.getAttribute('href'));} catch {}
    languageUI();
  });
  $('again').onclick=()=>{
    clearResult(); $('quiz').reset(); configure();
    $('intro').scrollIntoView(); $('quiz').querySelector('input').focus({preventScroll:true});
  };
  $('copy').onclick=async()=>{
    const text=caption;
    try {
      await navigator.clipboard.writeText(text);
      if (text===caption) $('status').textContent=common().copied;
    } catch {
      if (text!==caption) return;
      $('manual').hidden=false;
      $('manual').value=text;
      $('manual').select();
      $('status').textContent=common().manual;
    }
  };
  $('share').onclick=async()=>{
    if (!imageFile) return;
    const file = imageFile, payload = {files:[file]};
    try {
      if (navigator.share && navigator.canShare?.(payload)) {
        await navigator.share(payload);
        return;
      }
    } catch (err) { if (err.name==='AbortError'||file!==imageFile) return; }
    const a = document.createElement('a');
    a.href=URL.createObjectURL(file); a.download=file.name;
    document.body.append(a);
    a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    $('status').textContent=common().saved;
  };
  languageUI();
}

const cities = [
  ['Asia/Seoul',126.978,'首尔','首爾','서울','ソウル','Seoul'],
  ['Asia/Tokyo',139.6917,'东京','東京','도쿄','東京','Tokyo'],
  ['Asia/Taipei',121.5654,'台北','臺北','타이베이','台北','Taipei'],
  ['Asia/Hong_Kong',114.1694,'香港','香港','홍콩','香港','Hong Kong'],
  ['Asia/Singapore',103.8198,'新加坡','新加坡','싱가포르','シンガポール','Singapore'],
  ['Asia/Kuala_Lumpur',101.6869,'吉隆坡','吉隆坡','쿠알라룸푸르','クアラルンプール','Kuala Lumpur'],
  ['Asia/Bangkok',100.5018,'曼谷','曼谷','방콕','バンコク','Bangkok'],
  ['Asia/Ho_Chi_Minh',106.6297,'胡志明市','胡志明市','호찌민','ホーチミン','Ho Chi Minh City'],
  ['America/New_York',-74.006,'纽约','紐約','뉴욕','ニューヨーク','New York'],
  ['Europe/London',-0.1276,'伦敦','倫敦','런던','ロンドン','London'],
  ['Asia/Shanghai',116.4074,'北京','北京','베이징','北京','Beijing'],
  ['Asia/Shanghai',121.4737,'上海','上海','상하이','上海','Shanghai'],
  ['Asia/Shanghai',113.2644,'广州','廣州','광저우','広州','Guangzhou'],
  ['Asia/Shanghai',114.0579,'深圳','深圳','선전','深圳','Shenzhen'],
  ['Asia/Shanghai',104.0665,'成都','成都','청두','成都','Chengdu'],
  ['America/Los_Angeles',-118.2437,'洛杉矶','洛杉磯','로스앤젤레스','ロサンゼルス','Los Angeles'],
  ['Australia/Sydney',151.2093,'悉尼','雪梨','시드니','シドニー','Sydney'],
];
const cityName = index => pick(...cities[index].slice(2));
const readings = [
  ['甲木 · 青松','甲木 · 青松','갑목 · 소나무','甲木 · 青松','Jia Wood · Pine',
   '把最想做的事写在第一行，趁晨光先做十分钟。','把最想做的事寫在第一行，趁晨光先做十分鐘。','가장 하고 싶은 일을 첫 줄에 적고 아침 햇살 속에서 10분만 시작해 보세요.','いちばんしたいことを一行目に書いて、朝の光の中でまず10分だけ。','Write your favorite idea at the top of the page and give it ten minutes of morning light.'],
  ['乙木 · 藤蔓','乙木 · 藤蔓','을목 · 덩굴','乙木 · 蔓','Yi Wood · Vine',
   '找一位能互相提醒的朋友，把一个小习惯坚持到盛夏。','找一位能互相提醒的朋友，把一個小習慣堅持到盛夏。','서로 응원할 친구와 한여름까지 작은 습관 하나를 이어 가세요.','声を掛け合える友人と、夏まで小さな習慣を一つ続けてみて。','Pair up with a friend and keep one small habit going until midsummer.'],
  ['丙火 · 朝阳','丙火 · 朝陽','병화 · 아침 해','丙火 · 朝日','Bing Fire · Sunrise',
   '热情正盛时，把一件还不完美的作品拿给朋友看。','熱情正盛時，把一件還不完美的作品拿給朋友看。','열정이 가득할 때 미완성 작품 하나를 친구에게 보여 주세요.','熱が冷めないうちに、作りかけの作品を友人に見せてみて。','While the spark is fresh, show a friend something you are still making.'],
  ['丁火 · 灯影','丁火 · 燈影','정화 · 등불','丁火 · 灯火','Ding Fire · Lantern',
   '再忙也留一盏夜灯的时间，给想念的人写几行字。','再忙也留一盞夜燈的時間，給想念的人寫幾行字。','바쁜 날에도 등불 아래서 그리운 이에게 몇 줄 적어 보세요.','忙しい夜も灯りの下で、会いたい人に短い便りを書いてみて。','Set aside one quiet evening to write a few lines to someone you miss.'],
  ['戊土 · 山岳','戊土 · 山岳','무토 · 큰 산','戊土 · 山','Wu Earth · Mountain',
   '日程越满，越要为下一座山预留一条慢慢走的小路。','日程越滿，越要為下一座山預留一條慢慢走的小路。','일정이 바쁠수록 다음 산은 천천히 오를 시간을 남겨 두세요.','予定の多い時ほど、次の山をゆっくり歩く時間を残して。','As your calendar fills, save one afternoon to walk the long way home.'],
  ['己土 · 田园','己土 · 田園','기토 · 텃밭','己土 · 畑','Ji Earth · Garden',
   '每周留一刻照看旧计划，看看哪颗种子已经发芽。','每週留一刻照看舊計畫，看看哪顆種子已經發芽。','매주 잠깐 지난 계획을 돌아보고 어떤 씨앗이 싹텄는지 살펴보세요.','週に一度、前の計画に目を向けて、小さな芽を探してみて。','Check in on an old plan each week and see which seeds have sprouted.'],
  ['庚金 · 剑锋','庚金 · 劍鋒','경금 · 칼날','庚金 · 刃','Geng Metal · Blade',
   '把清单上最耗神的小事划掉一件，腾出手完成重要的事。','把清單上最耗神的小事劃掉一件，騰出手完成重要的事。','마음을 가장 지치게 하는 작은 일 하나를 덜고 중요한 일을 마쳐 보세요.','気疲れする小さな用事を一つ減らし、大切なことを仕上げて。','Drop one draining errand from your list and finish what matters.'],
  ['辛金 · 白玉','辛金 · 白玉','신금 · 백옥','辛金 · 白玉','Xin Metal · Jewel',
   '选一件常用的小物修好，让细节慢慢发光。','選一件常用的小物修好，讓細節慢慢發光。','늘 쓰는 물건 하나를 손보고 작은 변화의 반짝임을 느껴 보세요.','いつも使う小物を一つ直して、細部の輝きを楽しんで。','Repair one everyday object and spend a moment admiring the details.'],
  ['壬水 · 江河','壬水 · 江河','임수 · 큰 강','壬水 · 大河','Ren Water · River',
   '遇到堵住的路，试着请走过的人画一条绕行路线。','遇到堵住的路，試著請走過的人畫一條繞行路線。','길이 막힐 땐 먼저 지나간 사람에게 샛길을 물어보세요.','道がふさがったら、先に歩いた人に迂回路を聞いてみて。','When the path is blocked, ask someone who has been there to sketch a detour.'],
  ['癸水 · 晨露','癸水 · 晨露','계수 · 아침 이슬','癸水 · 朝露','Gui Water · Dew',
   '趁清晨还安静，记下昨夜那个差点被忘掉的念头。','趁清晨還安靜，記下昨夜那個差點被忘掉的念頭。','아침이 아직 고요할 때 어젯밤 놓칠 뻔한 생각을 적어 보세요.','朝の静けさの中で、昨夜忘れかけた思いつきを書き留めて。','In the hush of morning, write down the idea you almost forgot last night.']
];
const day = 86400000;
const toISO = ms=>new Date(ms).toISOString().slice(0,10);
// Local civil noon is represented as a UTC-shaped label, independent of the viewer.
function offsetAt(ms,formatter) {
  const p=Object.fromEntries(formatter.formatToParts(ms).map(({type,value})=>[type,+value]));
  return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-ms;
}
function localNoon(date,zone) {
  const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:zone,calendar:'gregory',numberingSystem:'latn',
    year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23',minute:'numeric',second:'numeric'});
  const wall=Date.parse(date+'T12:00:00Z');
  const offsets = new Set([-day,0,day].map(d=>offsetAt(wall+d,fmt)));
  const valid = [...offsets].filter(offset=>offsetAt(wall-offset,fmt)===offset);
  if (valid.length!==1) throw new RangeError('Ambiguous or missing noon');
  return {utc:wall-valid[0],minutes:valid[0]/60000};
}
// Apparent minus mean time in minutes, Meeus low-order solar model.
// https://gml.noaa.gov/grad/solcalc/calcdetails.html
function equation(utc) {
  const T=(utc-Date.UTC(2000,0,1,12))/(36525*day);
  const rad=Math.PI/180;
  const L=(280.46646+T*(36000.76983+T*0.0003032))*rad;
  const M=(357.52911+T*(35999.05029-0.0001537*T))*rad;
  const e=0.016708634-T*(0.000042037+0.0000001267*T);
  const ob=23+(26+(21.448-T*(46.815+T*(0.00059-T*0.001813)))/60)/60;
  const y=Math.tan((ob+0.00256*Math.cos((125.04-1934.136*T)*rad))*rad/2)**2;
  return 4/rad*(y*Math.sin(2*L)-2*e*Math.sin(M)+4*e*y*Math.sin(M)*Math.cos(2*L)
    -0.5*y*y*Math.sin(4*L)-1.25*e*e*Math.sin(2*M));
}
function calculate(date,id) {
  const [zone,east]=cities[id];
  const {utc,minutes}=localNoon(date,zone);
  const eq=equation(utc), correction=4*east-minutes;
  const delta=eq+correction;
  const apparent=utc+(4*east+eq)*60000;
  // Midnight convention. Gregorian 2000-01-07 is a Jia Zi day.
  const days=Math.floor((apparent-Date.UTC(2000,0,7))/day);
  return {id,delta,correction,eq,minutes,stem:((days%10)+10)%10,
    solar:new Date(Math.round(apparent/60000)*60000).toISOString().slice(11,16)};
}
function landscape(ctx) {
  ctx.save();
  const path=(data,color,width=1,fill=false)=>{
    const p=new Path2D(data);
    if (fill) {ctx.fillStyle=color; ctx.fill(p);}
    else {ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(p);}
  };
  const disk=(x,y,r,color)=>{
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  };
  let g=ctx.createRadialGradient(240,93,8,240,93,83);
  g.addColorStop(0,'#ef8c4b58');g.addColorStop(1,'#ef8c4b00');
  disk(240,93,83,g);
  path('M125 128A115 115 0 0 1 355 128M146 128A94 94 0 0 1 334 128','#e3bc7470');
  for(let i=0;i<=60;i++){
    ctx.save();ctx.translate(240,128);ctx.rotate((i-30)*Math.PI/60);
    path('M0 -115V'+(i%5?-109:-103),'#efce8da0',i%5?1:1.8);ctx.restore();
  }
  g=ctx.createLinearGradient(240,46,240,135);g.addColorStop(0,'#ffe59f');g.addColorStop(1,'#db5f39');
  disk(240,92,40,g);
  for(const [x,y,r] of [[40,60,1.4],[100,45,2],[134,80,1],[355,60,1.3],[409,47,1],[445,75,2],[321,32,1],[180,20,1]]) {
    disk(x,y,r,'#fee5af');
  }
  for(const [x,y] of [[94,68],[364,39],[113,24],[400,85]]) path('M'+x+' '+(y-7)+'q0 7 6 7q-6 0 -6 7q0 -7 -6 -7q6 0 6 -7','#ffe6ae',1,true);
  path('M25 108L87 97L122 75L146 82L193 105L229 112L285 98L302 86L328 91L370 68L411 92L461 110L394 124L70 120Z','#325754',1,true);
  path('M30 107L87 97L122 75L146 82L193 105L229 112L285 98L302 86L328 91L370 68L411 92L450 106','#d1af75');
  path('M2 110L69 90L105 111L147 98L214 120L273 119L315 106L347 110L406 80L478 115L359 125L135 126Z','#214446',1,true);
  for(let i=0;i<4;i++) {
    ctx.save();ctx.translate(0,i*4);
    path('M6 110L69 90L105 111L147 98L214 120M281 119L315 106L347 110L406 80L471 113','#91b3a783');
    ctx.restore();
  }
  path('M47 126H433M93 135H381M144 145H324M187 154H291','#c2c39872');
  for(let i=0;i<9;i++) {
    let size=(10-i)*3;
    path('M'+(240-size+(i%2)*6)+' '+(122+i*4)+'h'+(size*2),'#f6bf74',1.8);
  }
  path('M274 53q8 0 11 4q2 -5 9 -7M294 42q5 0 8 4q3 -5 7 -5M300 64q6 0 9 4q2 -6 9 -7','#efd6a3',1.6);
  ctx.restore();
}
function updateMaxDate() {
  const now=new Date();
  $('birth').max=toISO(+now-now.getTimezoneOffset()*60000);
}
function configure() {
  updateMaxDate();
  const selected=$('city').value;
  $('city').replaceChildren(...cities.map((_,i)=>new Option(cityName(i),i)));
  const localZone=Intl.DateTimeFormat().resolvedOptions().timeZone;
  const localId=cities.findIndex(v=>v[0]===localZone);
  $('city').value=selected || String(localId>=0?localId:pick(10,2,0,1,8));
  const ctx=$('art').getContext('2d');
  ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,480,160);landscape(ctx);
  if ($('error').textContent) $('error').textContent=messages()[$('error').dataset.error];
}
function render(value) {
  const t=messages(), data=readings[value.stem], name=pick(...data.slice(0,5)), tip=pick(...data.slice(5));
  const signed=x=>(x.toFixed(1).startsWith('-')?'−':'+')+Math.abs(x).toFixed(1)+' '+t.minutes;
  const total=signed(value.delta), offset=Math.abs(value.minutes);
  const two=x=>String(Math.floor(x)).padStart(2,'0');
  const tz=(value.minutes<0?'−':'+')+two(offset/60)+':'+two(offset%60)+(Number.isInteger(offset)?'':':'+two(Math.round(offset*60)%60));
  $('place').textContent=cityName(value.id)+'  ·  UTC'+tz+'  ·  '+cities[value.id][1]+'°';
  $('element').textContent=name; $('advice').textContent=tip;
  $('offset').textContent=total; $('eot').textContent=signed(value.eq);
  $('longitude').textContent=signed(value.correction); $('solar').textContent=value.solar;
  return {
    copy:[t.brand+' · '+t.eyebrow,name,t.offset+' '+total,tip,t.limits],
    draw:(ctx,url)=>{
      const gold='#f5c487', ivory='#fff2d5', soft='#b4cdca';
      ctx.fillStyle='#10272a';ctx.fillRect(0,0,540,720);
      ctx.strokeStyle='#6e7863';ctx.strokeRect(16.5,16.5,507,687);
      ctx.textAlign='center';
      ink(ctx,t.brand+'   /   '+t.eyebrow,270,62,16,gold);
      ctx.save();ctx.translate(30,78);landscape(ctx);ctx.restore();
      ink(ctx,t.result,270,274,18,soft);
      ink(ctx,name,270,335,49,ivory,460,true,600);
      ink(ctx,t.offset+'    '+total,270,387,22,gold);
      ink(ctx,'✧',270,432,26,gold);
      ink(ctx,t.tip,270,474,17,gold);
      lines(ctx,tip,270,515,21,435,ivory);
      ink(ctx,t.limits,270,630,14,soft);
      ink(ctx,url,270,670,14,gold);
    }
  };
}
function resetError() { $('error').textContent='';clearResult(); }
$('birth').oninput = resetError;
$('city').onchange = resetError;
$('sample').onclick=()=>{
  $('birth').value='2000-01-06';
  $('quiz').querySelector('[type=submit]').click();
};
$('quiz').onsubmit=event=>{
  event.preventDefault(); resetError();
  const date=$('birth').value;
  updateMaxDate();
  function fail(type) {
    $('error').dataset.error=type;
    $('error').textContent=messages()[type]; $('birth').focus();
  }
  if (!date || !$('birth').validity.valid) return fail('invalid');
  let value;
  try {value=calculate(date,Number($('city').value));}
  catch {return fail('timezone');}
  present(value);
};
connect();
