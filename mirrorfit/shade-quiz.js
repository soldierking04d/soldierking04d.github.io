'use strict';
const productId = '';
const slug = 'shade-quiz';
const toolURL = 'https://soldierking04d.github.io/mirrorfit/shade-quiz.html';
const strings = {
  "zh-Hans": {
    "brand": "出门上镜",
    "title": "免费妆造配色测试 · 出门上镜",
    "description": "选肤色和场景，拿到五层妆容色号、四件穿搭、补光环和构图指南。十二种搭配，免登录，无需照片。",
    "eyebrow": "随身色卡 · 12 套妆造",
    "heading": "今天，涂什么颜色？",
    "lead": "从唇色到外套，挑一套适合今天光线的搭配。",
    "safe": "免登录 · 无需自拍 · 本机配色",
    "tone": "01　你的肤色偏向",
    "tone0": "冷白",
    "tone1": "自然暖",
    "tone2": "橄榄",
    "scene": "02　你要去哪里？",
    "scene0": "暗光约会餐厅",
    "scene1": "阳光咖啡馆",
    "scene2": "古镇水乡",
    "scene3": "通勤面试",
    "go": "生成我的妆造卡",
    "result": "我的妆造卡",
    "makeup": "五层妆容",
    "outfit": "四件穿搭",
    "light": "柔光环",
    "pose": "给男友的构图提示",
    "note": "屏幕色仅供搭配参考，底妆深浅请在自然光下试色。",
    "appTitle": "想直接在镜子里试这套妆？",
    "appBody": "在 iPhone 上实时试五层妆，切换五色柔光环。把手机交给男友或朋友，跟着全身或半身构图虚线站好。",
    "q1": "在哪里看五层色号？",
    "a1": "选肤色与场景生成色卡，就能查看底妆、眼影、眉笔、唇色和腮红。编号对应出门上镜色卡，各品牌色号可能不同。",
    "q2": "不确定肤色，怎么选？",
    "a2": "固定场景，试两种肤色，先比唇颊搭配，再在窗边核对底妆与下颌线的色差。",
    "q3": "要上传照片或注册吗？",
    "a3": "不用。网页免费在本机配色，不调用相机。你可以分享配方图或复制文字清单。",
    "q4": "出门上镜 iPhone 版支持韩系实时试妆和男友拍照构图指引吗？",
    "a4": "即将上线的 iPhone 版可在实时镜面叠加底妆、眼影、眉色、唇色和腮红，试出韩系妆感。拍照时用虚线对齐全身或半身，水平仪帮助男友或朋友拍正。网页版只生成色卡。"
  },
  "zh-Hant": {
    "brand": "出門上鏡",
    "title": "免費妝容穿搭配色測驗 · 出門上鏡",
    "description": "選膚色和場合，取得五層妝容色號、四件穿搭、補光環和構圖指南。十二種搭配，免登入，無需照片。",
    "eyebrow": "隨身色卡 · 12 套造型",
    "heading": "今天，擦什麼顏色？",
    "lead": "從唇色到外套，挑一套適合今天光線的搭配。",
    "safe": "免登入 · 無需自拍 · 裝置內配色",
    "tone": "01　你的膚色偏向",
    "tone0": "冷白",
    "tone1": "自然暖",
    "tone2": "橄欖",
    "scene": "02　你要去哪裡？",
    "scene0": "昏暗約會餐廳",
    "scene1": "陽光咖啡館",
    "scene2": "古鎮水鄉",
    "scene3": "通勤面試",
    "go": "產生我的造型卡",
    "result": "我的造型卡",
    "makeup": "五層妝容",
    "outfit": "四件穿搭",
    "light": "柔光環",
    "pose": "給男友的構圖提示",
    "note": "螢幕色僅供搭配參考，底妝深淺請在自然光下試色。",
    "appTitle": "想直接在鏡子裡試這套妝？",
    "appBody": "在 iPhone 上即時試五層妝，切換五色柔光環。把手機交給男友或朋友，跟著全身或半身構圖虛線站好。",
    "q1": "在哪裡看五層色號？",
    "a1": "選膚色與場合產生色卡，就能查看底妝、眼影、眉筆、唇色和腮紅。編號對應出門上鏡色卡，各品牌色號可能不同。",
    "q2": "不確定膚色，怎麼選？",
    "a2": "固定場合，試兩種膚色，先比唇頰搭配，再在窗邊核對底妝與下顎線的色差。",
    "q3": "需要上傳照片或註冊嗎？",
    "a3": "不用。網頁免費在裝置上配色，不會開啟相機。可分享配方圖或複製文字清單。",
    "q4": "出門上鏡 iPhone 版支援韓系即時試妝和男友拍照構圖指引嗎？",
    "a4": "即將推出的 iPhone 版可在即時鏡面疊加底妝、眼影、眉色、唇色和腮紅，試出韓系妝感。拍照時用虛線對齊全身或半身，水平儀幫助男友或朋友拍正。網頁版只產生色卡。"
  },
  "ko": {
    "brand": "미러핏",
    "title": "무료 메이크업 & 코디 컬러 테스트 · 미러핏",
    "description": "피부 톤과 장소에 맞는 메이크업 다섯 색상과 옷 네 가지, 조명 및 구도 팁을 받아보세요. 사진과 로그인 없이 12가지 조합을 즐겨 보세요.",
    "eyebrow": "나만의 팔레트 · 12가지 룩",
    "heading": "오늘은 무슨 색을 바를까?",
    "lead": "립 컬러부터 재킷까지 오늘의 빛에 어울리는 조합을 골라 보세요.",
    "safe": "로그인과 사진 없이 기기에서만 조합",
    "tone": "01　피부 톤",
    "tone0": "쿨 페어",
    "tone1": "자연스러운 웜",
    "tone2": "올리브",
    "scene": "02　어디로 가세요?",
    "scene0": "저녁 레스토랑 데이트",
    "scene1": "햇살 가득한 카페",
    "scene2": "운하가 있는 옛 마을",
    "scene3": "출근・면접",
    "go": "내 스타일 카드 만들기",
    "result": "나의 스타일 카드",
    "makeup": "메이크업 5단계",
    "outfit": "코디 4종",
    "light": "링 라이트",
    "pose": "촬영해 줄 사람을 위한 팁",
    "note": "색상은 참고용이에요. 베이스의 밝기는 자연광 아래에서 확인하세요.",
    "appTitle": "거울에 바로 메이크업을 입혀 볼까요?",
    "appBody": "iPhone에서 실시간으로 다섯 단계 메이크업과 다섯 가지 링 조명을 시험해 보세요. 친구에게 휴대폰을 건네고 전신 또는 반신 점선에 맞춰 서면 돼요.",
    "q1": "다섯 색상은 어디에 나오나요?",
    "a1": "피부 톤과 장소를 선택하면 베이스, 섀도, 눈썹, 립, 블러셔를 볼 수 있어요. 번호는 미러핏 기준이며 브랜드마다 다를 수 있어요.",
    "q2": "피부 톤이 헷갈린다면?",
    "a2": "같은 장소에서 두 가지 톤의 립과 볼 조합을 비교한 뒤 창가에서 턱선과 베이스 색을 확인하세요.",
    "q3": "사진이나 회원 가입이 필요한가요?",
    "a3": "아니요. 기기 안에서 무료로 조합하고 카메라는 사용하지 않아요. 카드 이미지를 공유하거나 목록을 복사할 수 있어요.",
    "q4": "미러핏 iPhone 카메라에서 K-뷰티 실시간 메이크업과 남자친구를 위한 구도 가이드를 쓸 수 있나요?",
    "a4": "출시 예정인 iPhone 앱에서는 실시간 거울에 베이스, 섀도, 눈썹, 립, 블러셔를 더해 K-뷰티 룩을 연출할 수 있어요. 남자친구나 친구가 전신·반신 점선과 수평계를 보며 찍을 수 있어요. 웹에서는 카드만 만들어요."
  },
  "ja": {
    "brand": "ミラーフィット",
    "title": "無料メイク＆コーデ配色診断 · ミラーフィット",
    "description": "肌の色とシーンで、メイク5色の色番と服4点、照明や構図のコツを提案。全12通り。写真・ログイン不要。",
    "eyebrow": "おでかけパレット · 全12通り",
    "heading": "今日は何色をまとう？",
    "lead": "リップからアウターまで、今日の光に似合う組み合わせを。",
    "safe": "ログインも自撮りも不要・端末内で配色",
    "tone": "01　肌のトーン",
    "tone0": "色白クール",
    "tone1": "自然な暖色",
    "tone2": "オリーブ",
    "scene": "02　おでかけ先",
    "scene0": "ディナーデート",
    "scene1": "日差しの入るカフェ",
    "scene2": "水辺の古い町",
    "scene3": "通勤・面接",
    "go": "コーデカードを作る",
    "result": "わたしのコーデカード",
    "makeup": "メイク5色",
    "outfit": "コーデ4点",
    "light": "リングライト",
    "pose": "撮ってくれる人へ",
    "note": "画面の色は目安です。ベースの明るさは自然光でお試しください。",
    "appTitle": "鏡に映った自分で試してみる？",
    "appBody": "iPhoneで5層のメイクをリアルタイムに試し、5色のリングライトを切り替え。撮る人にスマホを渡して、全身・上半身の点線ガイドに合わせましょう。",
    "q1": "5色の色番はどこで見られる？",
    "a1": "肌の色とシーンを選ぶと、ベース・アイシャドウ・眉・リップ・チークを表示します。番号はミラーフィットの色番で、ブランドごとに異なります。",
    "q2": "肌のトーンに迷ったら？",
    "a2": "同じシーンで2つのトーンのリップとチークを比べ、窓辺であごのラインとベースの色を確認してください。",
    "q3": "写真や登録は必要？",
    "a3": "不要です。無料で端末内で配色し、カメラは使いません。カードを画像で共有したり、リストをコピーしたりできます。",
    "q4": "ミラーフィットのiPhoneカメラで韓国風メイクのリアルタイム試着や、彼氏向けの構図ガイドを使えますか？",
    "a4": "近日公開のiPhone版ではベース、アイシャドウ、眉、リップ、チークを重ねて韓国風メイクを試せます。全身・上半身の点線と水平器で彼氏や友人の撮影をサポート。ウェブ版は色見本のみです。"
  },
  "en": {
    "brand": "MirrorFit",
    "title": "Free makeup shade & outfit quiz · MirrorFit",
    "description": "Choose a skin tone and scene for five makeup shades, four outfit pieces, ring light color and framing advice. Twelve combinations, no photo or sign-in.",
    "eyebrow": "THE LOOK BOOK · 12 PALETTES",
    "heading": "What’s your shade today?",
    "lead": "From lipstick to jacket, pick a look that works in today’s light.",
    "safe": "No sign-in, no selfie. All on device.",
    "tone": "01　Your skin tone",
    "tone0": "Cool fair",
    "tone1": "Warm neutral",
    "tone2": "Olive",
    "scene": "02　Where are you headed?",
    "scene0": "Dim dinner date",
    "scene1": "Sunny café",
    "scene2": "Old canal town",
    "scene3": "Work or interview",
    "go": "Make my look card",
    "result": "My look card",
    "makeup": "Five makeup shades",
    "outfit": "Four outfit pieces",
    "light": "Ring light",
    "pose": "For your photographer",
    "note": "Screen colors are a guide. Check foundation depth in daylight.",
    "appTitle": "See the shades in your mirror",
    "appBody": "Try five layers of makeup live on iPhone and switch between five ring light colors. Hand your phone to a friend and follow the dotted guides for full or half-length portraits.",
    "q1": "Where do I find the shades?",
    "a1": "Make a card for your tone and setting to see foundation, eye shadow, brow, lip and blush. Codes refer to MirrorFit’s palette. Other brands may use different numbers.",
    "q2": "Unsure of your tone?",
    "a2": "Try two tones for the same scene. Compare the lip and cheek colors, then check the base against your jawline by a window.",
    "q3": "Do I need a selfie or account?",
    "a3": "No. The free quiz runs locally without camera access. Share the card as an image or copy the list.",
    "q4": "Does MirrorFit offer K-beauty live makeup and boyfriend framing guides for the iPhone camera?",
    "a4": "The upcoming iPhone mirror lets you build a K-beauty look with five live layers. Dotted full and half-length guides plus a level help a partner or friend line up the shot. The web quiz makes a card without using the camera."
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

// Shade codes and swatches track StudioPart, LookShareCardRenderer and MirrorRing.
const choices = [
  [
    ['F1D4BA','01','原生清透','原生清透','내추럴 시어','シアーナチュラル','Sheer natural'],
    ['F5E3DC','00','冷瓷一白','冷瓷一白','쿨 포슬린','クールポーセリン','Cool porcelain'],
    ['E7C5A8','N20','柔雾自然','柔霧自然','소프트 매트','ソフトマット','Soft natural'],
    ['E6B28A','W22','暖杏元气','暖杏元氣','웜 애프리콧','ウォームアプリコット','Warm apricot']
  ],[
    ['9C7B6B','01','大地消肿','大地消腫','어스 브라운','アースブラウン','Earth brown'],
    ['C77A86','02','玫瑰微醺','玫瑰微醺','로지 핑크','ほろ酔いローズ','Rosy haze'],
    ['D99563','03','杏桃卧蚕','杏桃臥蠶','피치 애교살','ピーチの涙袋','Apricot glow'],
    ['715C65','04','冷茶烟熏','冷茶煙燻','쿨 티 스모키','スモーキーティー','Smoky tea'],
    ['B69783','05','清透裸眼','清透裸眼','시어 누드','シアーヌード','Sheer nude']
  ],[
    ['4A3A32','03','灰咖','灰咖','애쉬 브라운','アッシュブラウン','Ash brown']
  ],[
    ['B4545A','08','肉桂豆沙','肉桂豆沙','시나몬 로즈','シナモンローズ','Cinnamon rose'],
    ['C4506E','11','微醺莓果','微醺莓果','소프트 베리','ベリー','Berry flush'],
    ['D47A66','03','蜜桃水光','蜜桃水光','피치 글로스','ピーチグロス','Peach gloss'],
    ['A14C44','12','冷茶红棕','冷茶紅棕','레드 브라운','ティーブラウン','Red tea'],
    ['DC504C','09','冰透石榴','冰透石榴','석류 레드','ザクロレッド','Pomegranate']
  ],[
    ['F1A295','02','奶杏白桃','奶杏白桃','밀키 피치','ミルキーピーチ','Milky peach'],
    ['DB7884','05','干枯玫瑰','乾燥玫瑰','드라이 로즈','ドライローズ','Dried rose'],
    ['EE885F','09','晒伤橘杏','曬暖橘杏','애프리콧','日だまりアプリコット','Sunlit apricot']
  ],[
    ['F3ECE0','','珍珠米白衬衫','珍珠米白襯衫','아이보리 셔츠','アイボリーシャツ','Pearl shirt'],
    ['B7CFE6','','晴空蓝牛津衬衫','晴空藍牛津襯衫','스카이블루 셔츠','水色オックスシャツ','Sky blue Oxford'],
    ['EFE1CE','','奶油杏方领针织','奶油杏方領針織','크림 스퀘어넥 니트','クリームの角襟ニット','Cream square-neck knit'],
    ['55575C','','炭灰半高领','炭灰半高領','차콜 하프넥','チャコールハイネック','Charcoal mock neck'],
    ['F7F4EE','','纯白 T 恤','純白 T 恤','화이트 티셔츠','白Tシャツ','White tee']
  ],[
    ['35363B','','炭黑高腰阔腿裤','炭黑高腰寬褲','블랙 와이드 팬츠','黒のワイドパンツ','Black wide trousers'],
    ['7392AF','','水洗直筒牛仔裤','水洗直筒牛仔褲','스트레이트 진','ストレートデニム','Washed straight jeans'],
    ['F2E9DA','','奶油白阔腿裤','奶油白寬褲','크림 와이드 팬츠','クリームワイドパンツ','Cream wide trousers'],
    ['D9C6AC','','燕麦 A 字半裙','燕麥 A 字裙','오트밀 A라인 스커트','オートミールの台形スカート','Oat A-line skirt']
  ],[
    ['E5D2BE','','燕麦针织开衫','燕麥針織外套','오트밀 카디건','オートミールカーデ','Oat cardigan'],
    ['2B3A52','','藏青正肩西装','藏青西裝外套','네이비 블레이저','ネイビージャケット','Navy blazer'],
    ['D8C3A5','','浅沙短风衣','淺沙短風衣','샌드 숏 트렌치','砂色のショートトレンチ','Sand trench']
  ],[
    ['E9DDC3','','米色棒球帽','米色棒球帽','베이지 볼캡','ベージュキャップ','Beige cap'],
    ['AA6744','','焦糖羊毛贝雷帽','焦糖羊毛貝雷帽','캐러멜 베레모','キャラメルベレー','Caramel beret'],
    ['D9B87E','','草编飘带渔夫帽','草編緞帶漁夫帽','리본 밀짚모자','リボンの麦わら帽子','Ribbon straw hat'],
    ['3B3A40','','炭黑针织帽','炭黑針織帽','차콜 비니','チャコールニット帽','Charcoal beanie']
  ],[
    ['FFFAED','','柔白光','柔白光','소프트 화이트','ソフトホワイト','Soft white'],
    ['FFBB9A','','蜜桃暖光','蜜桃暖光','웜 피치','ピーチ','Warm peach'],
    ['FFD082','','琥珀暖黄','琥珀暖黃','앰버','琥珀色','Amber'],
    ['DAF1FF','','冷白清透','冷白清透','쿨 화이트','クールホワイト','Cool white'],
    ['FFB7CE','','玫瑰粉光','玫瑰粉光','로즈 핑크','ローズピンク','Rose pink']
  ]
];
// Base, eyes, brow, lip, blush, top, bottom, outer layer, hat, ring.
const looks=[
  [[1,3,0,1,1, 3,2,1,1,0],[1,1,0,0,0, 1,1,0,0,1],[1,2,0,4,1, 0,3,2,2,4],[1,0,0,0,1, 1,0,1,3,0]],
  [[3,0,0,3,2, 2,0,1,1,3],[0,2,0,2,0, 4,1,0,0,0],[3,1,0,4,2, 2,3,2,2,1],[0,4,0,0,0, 0,0,1,1,0]],
  [[2,3,0,3,1, 3,3,0,1,4],[2,2,0,4,2, 1,2,2,0,1],[2,0,0,2,2, 4,1,0,2,2],[2,4,0,3,0, 0,2,1,3,0]]
];
const parts = ()=>pick(
  ['底妆','眼影','眉笔','唇色','腮红','上衣','裤裙','外套','帽子'],
  ['底妝','眼影','眉筆','唇色','腮紅','上衣','褲裙','外套','帽子'],
  ['베이스','섀도','눈썹','립','블러셔','상의','하의','아우터','모자'],
  ['ベース','アイシャドウ','眉','リップ','チーク','トップス','ボトムス','アウター','帽子'],
  ['Foundation','Eyes','Brow','Lip','Blush','Top','Bottom','Outerwear','Hat']);
const poses = [
 ['让她侧对桌灯，你在对面平视拍半身，眼睛放在画面上三分线。','讓她側對桌燈，你在對面平視拍半身，眼睛放在畫面上三分線。','옆에서 테이블 조명을 받게 하고 맞은편 눈높이에서 눈을 위쪽 3분의 1 선에 맞춰 반신으로 찍어요.','テーブルランプを横から当て、向かいから目の高さで半身を撮影。目を上の三分割線に。','Seat her beside the table lamp. Shoot a half portrait from across the table, eyes on the top third.'],
 ['让她斜对窗边，你站在窗侧举到眼高，留出一侧桌面和咖啡杯。','讓她斜對窗邊，你站在窗側舉到眼高，留出一側桌面和咖啡杯。','창 쪽으로 살짝 돌아서게 하고 창가에서 눈높이로 찍으며 한쪽에 커피 잔을 담아요.','窓に斜めに向いてもらい、窓側から目の高さで撮影。片側にコーヒーカップを入れて。','Angle her toward the window. Shoot at eye level from the window side, leaving the coffee cup in frame.'],
 ['让她站在桥头左侧，你在平地退到能拍全身的位置，腰高平拍，右边留出水面。','讓她站在橋頭左側，你在平地退到能拍全身的位置，腰高平拍，右邊留出水面。','다리 입구 왼쪽에 서게 하고 평지에서 허리 높이로 전신을 담아요. 오른쪽에는 물길을 남겨 주세요.','橋のたもとの左側に立ってもらい、平らな場所から腰の高さで全身を。右に水面を残して。','Place her left of the bridge entrance. Shoot full length from waist height on level ground, with water on the right.'],
 ['进面试室前摘帽。让她站在素墙前，你在正面平视拍胸像，肩线放平。','進面試室前摘帽。讓她站在素牆前，你在正面平視拍胸像，肩線放平。','면접 전에는 모자를 벗고 단색 벽 앞에 서세요. 정면 눈높이에서 어깨선을 수평으로 맞춰 찍어요.','面接前に帽子を外し、無地の壁の前へ。正面から目の高さで肩を水平にして胸元まで撮影。','Take off the hat for the interview. Use a plain wall and shoot straight on at eye level, shoulders level.']
];
function selection() {
  return {tone:Number($('quiz').elements.tone.value),scene:Number($('quiz').elements.scene.value)};
}
function recipe({tone,scene}) {
  return looks[tone][scene].map((choice,i)=>{
    const [hex,number,...names]=choices[i][choice];
    return {hex:'#'+hex,code:number?'#'+number:'',name:pick(...names),part:parts()[i]};
  });
}
function palette(ctx,items) {
  ctx.save();
  function disk(x,y,r,c) {
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  }
  function path(data,color,stroke=false,width=1) {
    const p = new Path2D(data);
    if (stroke) {ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke(p);}
    else {ctx.fillStyle=color;ctx.fill(p);}
  }
  const rose='#8b304f', gold='#cb9766',paper='#fffbf8';
  ctx.fillStyle='#e2bbb178';ctx.beginPath();ctx.ellipse(237,142,208,11,0,0,2*Math.PI);ctx.fill();
  // Hinged makeup compact, with all five colors reflecting the selected recipe.
  ctx.save();ctx.translate(226,84);ctx.rotate(-0.09);
  const rect=(x,y,w,h,r,c)=>{
    ctx.fillStyle=c;ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x,y,w,h,r);
    else ctx.rect(x,y,w,h);
    ctx.fill();
  };
  const metal=ctx.createLinearGradient(-162,0,154,12);
  [[0,'#9c5f4b'],[.17,'#feead0'],[.52,'#d49863'],[.8,'#fff0d5'],[1,'#a46543']].forEach(([s,c])=>metal.addColorStop(s,c));
  rect(-154,-43,308,93,28,'#7c3a44');
  rect(-154,-46,308,92,28,metal);
  rect(-150,-43,300,86,25,paper);
  rect(-34,-48,68,5,2,metal);
  rect(-22,41,44,8,3,metal);
  items.slice(0,5).forEach(({hex},i)=>{
    const x=(i-2)*57;
    disk(x,0,26,metal);
    disk(x,0,23,hex);
    const veil=ctx.createLinearGradient(x-18,-19,x+4,23);
    veil.addColorStop(0,'#ffffff55');veil.addColorStop(.6,'#ffffff00');veil.addColorStop(1,'#2a151622');
    disk(x,0,23,veil);
    path('M'+(x-15)+' -12q6 -7 15 -7','#ffffff72',true,1.6);
  });
  ctx.restore();
  ctx.save();ctx.translate(400,70);ctx.rotate(.25);
  path('M-11 3V-49Q-10 -63 12 -49V3Z',items[3].hex);
  path('M-11 -51Q-11 -65 12 -49Q10 -40 -11 -51','#ffffff55');
  path('M-6 0V-44','#ffffff42',true,3);
  const caseMetal=ctx.createLinearGradient(-22,0,22,0);
  [[0,'#924833'],[.34,'#fff6cf'],[.57,'#e1ad7f'],[1,'#a56845']].forEach(([s,c])=>caseMetal.addColorStop(s,c));
  rect(-16,-11,32,80,5,caseMetal);rect(-20,15,40,59,4,rose);rect(-20,21,40,4,1,caseMetal);
  rect(-14,29,5,40,2,'#fff8d221');ctx.restore();
  ctx.save();ctx.translate(62,87);ctx.rotate(-.38);
  rect(-7,0,14,68,6,rose);
  rect(-8,-15,16,26,3,caseMetal);
  path('M-8 -15Q-42 -64 0 -66Q42 -64 8 -15',items[4].hex);
  for (let i=-3;i<=3;i++) path('M'+i*2+' -18L'+i*5+' -54','#6c2b3d40',true,1);
  ctx.restore();
  for (const [x,y,s] of [[120,27,1],[355,129,.7],[83,38,.5],[450,68,1],[267,16,.45],[191,147,.75]]) {
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);path('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',gold);ctx.restore();
  }
  ctx.restore();
}
function configure() {
  const ctx=$('art').getContext('2d');
  ctx.setTransform(2,0,0,2,0,0);
  ctx.clearRect(0,0,480,160);
  palette(ctx,recipe(selection()));
}
function render(value) {
  const t=messages(),items=recipe(value), pose=pick(...poses[value.scene]), ring=items[9];
  const title=t['tone'+value.tone]+'  ×  '+t['scene'+value.scene];
  const makeup=items.slice(0,5), outfit=items.slice(5,9);
  const list=collection=>collection.map(({hex,part,name,code})=>{
    const li=document.createElement('li');
    const dot=document.createElement('i');dot.style.background=hex;
    const label=document.createElement('small');label.textContent=part;
    const shade=document.createElement('span');shade.textContent=name;
    li.append(dot,label,shade);
    if (code) {
      const b=document.createElement('b');b.textContent=code;li.append(b);
    }
    return li;
  });
  $('look').textContent=title;
  $('makeup').replaceChildren(...list(makeup));$('outfit').replaceChildren(...list(outfit));
  const dot=document.createElement('i');dot.style.borderColor=ring.hex;
  $('light').replaceChildren(dot,ring.name);$('pose').textContent=pose;
  return {
    copy:[t.brand+' · '+title,...makeup.map(o=>[o.part,o.name,o.code].join(' ')),outfit.map(o=>o.name).join(' · '),
      t.light+' · '+ring.name,t.pose+' · '+pose,t.note],
    draw:(ctx,url)=>{
      const rose='#952c50', inkColor='#4b2230', muted='#805760';
      ctx.fillStyle='#fff6ee';ctx.fillRect(0,0,540,720);
      ctx.strokeStyle='#dcb9b0';ctx.strokeRect(14.5,14.5,511,691);
      ctx.textAlign='center';
      ink(ctx,t.brand+'    /    '+t.result,270,48,17,rose);
      ctx.save();ctx.translate(120,56);ctx.scale(.625,.625);palette(ctx,items);ctx.restore();
      ink(ctx,title,270,191,27,inkColor,470,true,600);
      ctx.textAlign='left';
      ink(ctx,t.makeup,36,235,18,rose,246,false,650);ink(ctx,t.outfit,302,235,18,rose,194,false,650);
      items.forEach(({hex,name,code,part},i)=>{
        const x=i<5?36:302, y=268+(i%5)*47;
        ctx.beginPath();ctx.arc(x+13,y,13,0,2*Math.PI);
        if (i===9) {
          ctx.strokeStyle='#c7a897';ctx.lineWidth=7;ctx.stroke();
          ctx.strokeStyle=hex;ctx.lineWidth=5;ctx.stroke();
        } else {
          ctx.lineWidth=1;ctx.strokeStyle='#80576033';ctx.fillStyle=hex;ctx.fill();ctx.stroke();
        }
        ink(ctx,i===9?t.light:part,x+36,y-3,13,muted);
        ink(ctx,name,x+36,y+16,16,inkColor,i<5?143:155,false,600);
        if(code) ink(ctx,code,x+188,y+9,16,rose,49,false,650);
      });
      ink(ctx,t.pose,36,521,17,rose,436,false,650);
      lines(ctx,pose,36,553,17,460,inkColor);
      ctx.textAlign='center';
      ink(ctx,t.note,270,650,14,muted,464);ink(ctx,url,270,682,14,rose);
    }
  };
}
$('quiz').onchange=()=>{clearResult();configure();};
$('quiz').onsubmit=event=>{event.preventDefault();present(selection());};
connect();
