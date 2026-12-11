"use strict";

const $ = id => document.getElementById(id);
const prefectures = {
  近畿:["大阪","滋賀","京都","兵庫","奈良","和歌山"],
  中部:["愛知","新潟","富山","石川","福井","山梨","長野","岐阜","静岡","三重"]
};
const tokai = {1:"東海テレビ",2:"NHK Eテレ",3:"NHK総合",4:"中京テレビ|CTV",5:"CBCテレビ|CBC",6:"メ～テレ|メーテレ|名古屋テレビ"};
const areas = {
  福岡: {channels:{1:"KBC",2:"NHK Eテレ",3:"NHK総合",4:"RKB",5:"FBS",7:"TVQ",8:"TNC"}},
  東京: {channels:{1:"NHK総合",2:"NHK Eテレ",4:"日本テレビ|日テレ",5:"テレビ朝日",6:"TBS",7:"テレ東|テレビ東京",8:"フジテレビ",9:"TOKYO MX"}},
  滋賀: {local:[3,"びわ湖放送|BBC"]},
  京都: {local:[5,"KBS京都"]},
  大阪: {local:[7,"テレビ大阪"]},
  兵庫: {local:[3,"サンテレビ"]},
  奈良: {local:[9,"奈良テレビ"]},
  和歌山: {local:[5,"テレビ和歌山"]},
  愛知: {nhkCity:"名古屋",channels:{...tokai,10:"テレビ愛知|TVA"}},
  新潟: {channels:{1:"NHK総合",2:"NHK Eテレ",4:"TeNY|テレビ新潟",5:"UX新潟テレビ21|新潟テレビ21|UX",6:"BSN新潟放送|BSN|新潟放送",8:"NST新潟総合テレビ|NST|新潟総合テレビ"}},
  富山: {channels:{1:"KNB北日本放送|KNB|北日本放送",2:"NHK Eテレ",3:"NHK総合",6:"チューリップテレビ|TUT",8:"富山テレビ|BBT"}},
  石川: {nhkCity:"金沢",channels:{1:"NHK総合",2:"NHK Eテレ",4:"テレビ金沢|KTK",5:"HAB北陸朝日放送|HAB|北陸朝日放送",6:"MRO北陸放送|MRO|北陸放送",8:"石川テレビ|ITC"}},
  福井: {channels:{1:"NHK総合",2:"NHK Eテレ",7:"FBC福井放送|FBC|福井放送",8:"福井テレビ|FTB"}},
  山梨: {nhkCity:"甲府",channels:{1:"NHK総合",2:"NHK Eテレ",4:"YBS山梨放送|YBS|山梨放送",6:"UTYテレビ山梨|UTY|テレビ山梨"}},
  長野: {channels:{1:"NHK総合",2:"NHK Eテレ",4:"テレビ信州|TSB",5:"abn長野朝日放送|abn|長野朝日放送",6:"SBC信越放送|SBC|信越放送",8:"長野放送|NBS"}},
  岐阜: {channels:{...tokai,8:"ぎふチャン|岐阜放送|GBS"}},
  静岡: {channels:{1:"NHK総合",2:"NHK Eテレ",4:"Daiichi-TV|静岡第一テレビ|SDT",5:"静岡朝日テレビ|SATV",6:"SBS静岡放送|SBS|静岡放送",8:"テレビ静岡|SUT"}},
  三重: {nhkCity:"津",channels:{...tokai,7:"三重テレビ|MTV"}}
};
const kinki = {1:"NHK総合",2:"NHK Eテレ",4:"MBS|毎日放送",6:"ABCテレビ|朝日放送",8:"関西テレビ|カンテレ",10:"読売テレビ|よみうりテレビ|YTV"};
const satellite = {1:"NHK BS",4:"BS日テレ",5:"BS朝日",6:"BS-TBS",7:"BSテレ東",8:"BSフジ",9:"WOWOW",10:"BS10",11:"BS11",12:"BS12"};
const jstDate = new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Tokyo"});
const shortDate = new Intl.DateTimeFormat("ja-JP", {timeZone:"Asia/Tokyo",month:"numeric",day:"numeric"});
const prettyDate = new Intl.DateTimeFormat("ja-JP", {timeZone:"Asia/Tokyo",dateStyle:"full"});
const hour = new Intl.DateTimeFormat("ja-JP", {timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const state = {region:"福岡", pref:{近畿:"大阪",中部:"愛知"}, broadcast:"地上波"};
const liveIds = {
  東京:{1:["10758"],2:["10810"],4:["10752"],5:["10805"],6:["10693"],7:["10736"],8:["10816"],9:["10769"]},
  BS:{1:["365923"],4:["10832"],5:["10803"],6:["10710"],7:["10700"],8:["10808"],9:["10786","10819","10789"],10:["498598","535631"],11:["10741"],12:["498600"]}
};
const kinkiCommercial = {4:"2064_32722",6:"2072_32723",8:"2080_32724",10:"2088_32725"};
const tokaiCommercial = {1:"3088_32706",4:"3112_32709",5:"3096_32707",6:"3104_32708"};
const regionalIds = {
  福岡:{1:"56336_31874",4:"56344_31875",5:"56352_31876",7:"56360_31877",8:"56368_31878"},
  滋賀:{...kinkiCommercial,3:"46128_32038"},
  京都:{...kinkiCommercial,5:"42032_32102"},
  大阪:{...kinkiCommercial,7:"41008_32118"},
  兵庫:{...kinkiCommercial,3:"43056_32086"},
  奈良:{...kinkiCommercial,9:"45104_32054"},
  和歌山:{...kinkiCommercial,5:"44080_32070"},
  愛知:{...tokaiCommercial,10:"33840_32230"},
  新潟:{4:"31776_32260",5:"31784_32261",6:"31760_32258",8:"31768_32259"},
  富山:{1:"37904_32162",6:"37920_32164",8:"37912_32163"},
  石川:{4:"34832_32210",5:"34840_32211",6:"34848_32212",8:"34856_32213"},
  福井:{7:"36880_32178",8:"36888_32179"},
  山梨:{4:"32784_32242",6:"32792_32243"},
  長野:{4:"30736_32274",5:"30744_32275",6:"30752_32276",8:"30760_32277"},
  岐阜:{...tokaiCommercial,8:"39984_32134"},
  静岡:{4:"35872_32196",5:"35880_32197",6:"35856_32194",8:"35864_32195"},
  三重:{...tokaiCommercial,7:"38960_32150"}
};
const regionalChannelId = id => "jcom_2_" + id;
const regionalFeed = "https://raw.githubusercontent.com/dbghelp/JCOM-TV-EPG/refs/heads/main/jcom.xml";
let regionalGuide;
let regionalStatus = "idle";

const nhkAreas = {
  福岡:400, 滋賀:250, 京都:260, 大阪:270, 兵庫:280, 奈良:290, 和歌山:300,
  愛知:230, 新潟:150, 富山:160, 石川:170, 福井:180, 山梨:190, 長野:200, 岐阜:210, 静岡:220, 三重:240
};
const nhkSchedules = new Map();
let liveGuide;
let liveStatus = "loading";

function selectedArea() {
  return state.pref[state.region] ?? state.region;
}

function guideKey() {
  if (state.broadcast === "BS") return "BS";
  return selectedArea();
}

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function choices(id, key, labels) {
  for (const label of labels) {
    const button = node("button", label);
    button.type = "button";
    button.addEventListener("click", () => {
      state[key] = label;
      render();
    });
    $(id).append(button);
  }
}

function render() {
  const isBS = state.broadcast === "BS";
  const area = selectedArea();
  const {channels, local} = areas[area];
  const key = guideKey();
  const liveLineup = liveIds[key];
  const regionalLineup = regionalIds[key];
  if (regionalLineup && regionalStatus === "idle") loadRegionalGuide();
  const lineup = isBS ? satellite : channels ?? {...kinki,[local[0]]:local[1]};
  const date = $("date").value;
  const now = Math.floor(Date.now() / minuteMs) * minuteMs;
  const start = date ? midnight(date) : now - 12 * hourMs;
  const finish = start + 24 * hourMs;
  const firstDate = jstDate.format(start);
  const lastDate = jstDate.format(finish - 1);
  const dates = firstDate === lastDate ? [firstDate] : [firstDate, lastDate];
  const nhk = nhkAreas[key] ? dates.map(day => nhkSchedule(key, day, midnight(day))) : [];
  for (const [id, key] of [["regions","region"],["broadcast","broadcast"]]) {
    for (const button of $(id).children) button.setAttribute("aria-pressed", button.textContent === state[key]);
  }
  const options = prefectures[state.region];
  $("pref-field").hidden = !options;
  if (options && $("pref").dataset.region !== state.region) {
    $("pref").replaceChildren(...options.map(pref => node("option", pref)));
    $("pref").dataset.region = state.region;
    $("pref").value = area;
  }
  $("pref").disabled = isBS;
  $("date-label").textContent = date ? prettyDate.format(start) :
    shortDate.format(start) + " " + hour.format(start) + " ～ " + shortDate.format(finish) + " " + hour.format(finish) + "（日本時間）";
  $("selection").textContent = isBS ? "BS 全国共通" : area + "の地上波";
  const columns = [];
  const liveDay = programmesForDay(liveGuide, +start, finish);
  const regionalDay = programmesForDay(regionalLineup && regionalGuide, +start, finish);
  const nhkDay = new Map();
  for (const channel of ["NHK総合", "NHK Eテレ"]) {
    const entries = new Map();
    for (const day of nhk) {
      for (const programme of day.programmes?.get(channel) ?? []) {
        if (programme.start < finish && programme.stop > start) entries.set(programme.start, programme);
      }
    }
    nhkDay.set(channel, [...entries.values()].sort((a,b) => a.start - b.start));
  }
  let available = 0;
  for (const [number, names] of Object.entries(lineup)) {
    const aliases = names.split("|");
    const active = (liveLineup?.[number] ?? [])
      .filter(id => liveDay.has(id))
      .map(id => liveGuide.byId.get(id))
      .filter(Boolean);
    const regionalId = regionalLineup?.[number];
    const automatic = regionalId ? regionalDay.get(regionalChannelId(regionalId)) : nhkDay.get(aliases[0]);
    if (!active.length && automatic?.length) {
      available++;
      columns.push({number, name:aliases[0], programmes:automatic});
      continue;
    }
    if (active.length) available++;
    if (active.length > 1) {
      for (const channel of active) {
        columns.push({number, name:channel.names[0], programmes:liveDay.get(channel.id)});
      }
    } else {
      columns.push({number, name:aliases[0], programmes:liveDay.get(active[0]?.id) ?? []});
    }
  }
  const stations = Object.keys(lineup).length;
  $("coverage").textContent = available + " / " + stations + " チャンネルに番組データあり";
  let notice;
  if (regionalLineup && available < stations) {
    let message = "表示期間内に一部の局の番組データがありません。";
    if (regionalStatus === "loading" || nhk.some(day => day.loading)) message = "地域の番組データを取得中…";
    else if (regionalStatus === "failed") message = "民放のデータを取得できませんでした。ページを再読み込みしてください。";
    notice = node("p", message, "guide-notice");
  } else if (!available) {
    let message = "表示期間内の番組データがありません。";
    if (liveStatus === "loading") message = "番組データを取得中…";
    else if (liveStatus === "failed") message = "番組データを取得できませんでした。ページを再読み込みしてください。";
    notice = node("p", message, "guide-notice");
  }
  const map = $("guide-map");
  const scope = date + ":" + key;
  const previousStart = Number(map.dataset.start);
  const scrollTop = map.dataset.date === date
    ? Math.max(0, map.scrollTop + (previousStart - start) / minuteMs * pixelsPerMinute)
    : 0;
  const scrollLeft = map.dataset.scope === scope ? map.scrollLeft : 0;
  const grid = renderMap(columns, +start, finish);
  if (notice) $("guide-notice").replaceChildren(notice);
  else $("guide-notice").replaceChildren();
  map.replaceChildren(grid);
  map.dataset.date = date;
  map.dataset.start = start;
  map.dataset.scope = scope;
  map.scrollTop = scrollTop;
  map.scrollLeft = scrollLeft;
  $("now").hidden = now < start || now >= finish;
  if (!map.dataset.positioned && !date && available) {
    map.dataset.positioned = "true";
    scrollToNow();
  }
}

const minuteMs = 60000;
const hourMs = 60 * minuteMs;
const midnight = date => Date.parse(date + "T00:00:00+09:00");
const pixelsPerMinute = 2.4;

function renderMap(columns, start, finish) {
  const grid = node("div", undefined, "guide-grid");
  grid.style.setProperty("--columns", columns.length);
  grid.style.setProperty("--hour-height", pixelsPerMinute * 60 + "px");
  grid.append(node("div", "時刻", "guide-corner"));

  for (const {number, name} of columns) {
    const heading = node("div", undefined, "guide-station");
    heading.append(node("span", number, "number"), node("span", name));
    grid.append(heading);
  }

  const ruler = node("div", undefined, "guide-ruler");
  const ticks = [];
  for (let time = Math.ceil(start / hourMs) * hourMs; time < finish; time += hourMs) {
    ticks.push(time);
    const label = node("div", hour.format(time), "guide-hour");
    label.style.top = (time - start) / minuteMs * pixelsPerMinute + "px";
    if (time === midnight(jstDate.format(time))) {
      label.prepend(node("span", shortDate.format(time), "guide-day"));
    }
    ruler.append(label);
  }
  ruler.style.height = (finish - start) / minuteMs * pixelsPerMinute + "px";
  grid.append(ruler);
  const gridOffset = (ticks[0] - start) / minuteMs * pixelsPerMinute;

  for (const column of columns) {
    const lane = node("div", undefined, "guide-lane");
    lane.style.backgroundPositionY = gridOffset + "px";
    if (!column.programmes.length) lane.append(node("p", "番組データなし", "guide-no-data"));
    addProgrammes(lane, column, start, finish);
    grid.append(lane);
  }
  return grid;
}

const programmeGenres = [
  {id:"sports", label:"スポーツ", names:/^(?:スポーツ|sports?)(?:$|[\s：:/／>＞])/i,
    title:/^(?:S[☆★]1(?![0-9])|夢スポ|ももスポ|KICK\s*OFF!|FNNニュース[&＆]スポーツ|スポーツ(?:ニュース|リアライブ|中継|情報|ハイライト)|サンデースポーツ|サタデースポーツ|Going!|すぽると|ワールドプロレスリング|大相撲|スポヂカラ|ストロングポイント|WEEKLY PING PONG NEWS|(?:生)?中継[!！・\s]*(?:サッカー|ゴルフ|野球|ラグビー)|ネーションズチャンピオンシップ|スピードスケート|ゴルフ(?:交遊抄|侍)|孝太郎の爽快ゴルフ|BOAT RACE|(?:BSイレブン)?競馬中継|JUDO\b|(?:プロ|高校|大学|社会人)野球|MLB(?:中継|ハイライト)|Jリーグ|フィギュア(?:スケート|グランプリ)|(?:全日本|全日本実業団女子|出雲|クイーンズ|ニューイヤー|箱根)駅伝|Weekly女子ゴルフ|武井壮のゴルフ|.{0,18}(?:オープン|選手権|ワールドカップ).{0,12}(?:最終日|決勝|中継))/i},
  {id:"news", label:"ニュース・報道", names:/^(?:ニュース|報道|news|current affairs)/i,
    title:/^(?:(?:NHK|NNN|FNN|JNN|ANN|TXN|BS)\s*)?(?:ニュース|ストレイトニュース|気象情報|天気予報)|^(?:Nスタ|報道ステーション|真相報道バンキシャ|日曜討論|フラッシュニュース|ウェザーニュース|Weather\s*Access|News\s*Access|news\s*(?:zero|every|23|イット))/i},
  {id:"drama", label:"ドラマ", names:/^(?:ドラマ|drama|soap)/i,
    title:/^(?:【[^】]*ドラマ[^】]*】|【[^】]*時代劇[^】]*】|(?:大河|連続|朝|夜)?ドラマ|【連続テレビ小説】|連続テレビ小説|日曜劇場|【BS時代劇|<[^>]*(?:時代劇|サスペンス|ドラマ)[^>]*>|韓国ドラマ|中国ドラマ|韓ドラ|英国ミステリー|傑作ミステリー|ミステリー[・ ]セレクション|はみだし刑事|時代劇|刑事フォイル|ハイド[&＆]シーク|豊臣兄弟|俺たちの箱根駅伝|[『「]?VIVANT)/i},
  {id:"anime", label:"アニメ", names:/^(?:アニメ|特撮|anime|animation|cartoon)/i,
    title:/^(?:(?:TV)?アニメ|日曜アニメ劇場|ポケットモンスター|らんま1\/2|名探偵コナン|名探偵プリキュア|ドラえもん|クレヨンしんちゃん|サザエさん|ちびまる子ちゃん|ポケモン(?:とどこいく)?|仮面ライダー|[『「]?アオのハコ)|【(?:アガルアニメ|ヌマニメーション|ANiMAZiNG)/i},
  {id:"variety", label:"バラエティ", names:/^(?:バラエティ|variety|game show|comedy)/i,
    title:/^(?:笑点|もう笑点|しゃべくり007|スクール革命|イッテQ|世界の果てまでイッテQ|ゴッドタン|ダウンタウンのガキの使い|バナナマンのせっかくグルメ|有吉ゼミ|有吉のお金発見|メシドラ|クイズ[!！]?脳ベルSHOW|パネルクイズ|落語研究会|はやく起きた朝は|まいど[!！]?ジャーニィ)/i},
  {id:"documentary", label:"ドキュメンタリー・教養", names:/^(?:ドキュメンタリー|教養|教育|趣味|documentary|education)/i,
    title:/^(?:NHKスペシャル|(?:NNN)?ドキュメント|情熱大陸|世界遺産|ダーウィンが来た|日曜美術館|サイエンスZERO|プロフェッショナル\s*仕事の流儀|こころの時代|所さんの目がテン|新日本風土記|にっぽん百名山|小さな村の物語|鉄道伝説|世界の鉄道|鉄道ひとり旅|建もの探訪|美術館の風に吹かれて)/i},
  {id:"music", label:"音楽", names:/^(?:音楽|music)/i,
    title:/^(?:NHKのど自慢|みんなのうた|名曲アルバム|ミュージックステーション|MUSIC\s*FAIR|CDTVライブ|うたコン|クラシック音楽館|題名のない音楽会|RoB\s*MUSIC\s*TV|伊藤政則のロックTV|MUSIC\s*LIST|Healing\s*Music|鶴瓶のええ歌|熱唱[!！]?僕らの名曲ショー|ナイツの名曲ショー|竹島宏の歌MAX|ゴーゴー歌謡曲|あなたに届ける音楽会)/i},
  {id:"film", label:"映画", names:/^(?:映画|movies?|films?)/i,
    title:/^(?:映画(?:[「『\s]|$)|(?:BS)?シネマ(?:[「『\s]|$)|午後のロードショー|金曜ロードショー|土曜洋画劇場)/i},
  {id:"shopping", label:"通販", names:/^(?:通販|テレビショッピング|shopping|teleshopping)/i,
    title:/^(?:QVC\b|ショップチャンネル|ショップジャパン|お買い物エンターテインメント|深夜お買物ピポパッ|.{0,28}(?:ショッピング|テレショップ|shopping)(?:情報|店|[!！\s]|$))/i}
];
const genreLabels = new Map(programmeGenres.map(({id, label}) => [id, label]));

function programmeGenre(title, genres) {
  const fromMetadata = programmeGenres.find(({names}) => genres.some(genre => names.test(genre.trim())));
  if (fromMetadata || genres.length) return fromMetadata?.id;
  const normalTitle = title.normalize("NFKC");
  if (/^(?:\s*\[[^\]]+\])*\s*(?:\[映\]|🈙)/u.test(normalTitle)) return "film";
  const name = normalTitle.replace(/^(?:\s*\[[^\]]+\]|\s*[🈀-🉿])+/u, "").trim();
  return programmeGenres.find(genre => genre.title.test(name))?.id;
}

function addProgrammes(columnElement, {name, programmes}, start, finish) {
  const lanes = [];
  const group = [];
  function finishGroup() {
    for (const {card, lane} of group) {
      card.style.left = (lane / lanes.length * 100) + "%";
      card.style.width = (100 / lanes.length) + "%";
    }
    lanes.length = 0;
    group.length = 0;
  }

  for (const [index, programme] of programmes.entries()) {
    const next = programmes[index + 1]?.start;
    const fallback = next > programme.start ? next : programme.start + 30 * minuteMs;
    const stop = programme.stop > programme.start ? programme.stop : fallback;
    const blockStart = Math.max(programme.start, start);
    const blockStop = Math.min(stop, finish);
    if (blockStop <= blockStart) continue;
    if (lanes.every(end => end <= blockStart)) finishGroup();
    let lane = lanes.findIndex(end => end <= blockStart);
    if (lane === -1) lane = lanes.length;
    lanes[lane] = blockStop;

    const duration = (blockStop - blockStart) / minuteMs;
    const card = node("button", undefined, "guide-programme");
    if (programme.genre) card.classList.add("guide-genre-" + programme.genre);
    card.type = "button";
    card.style.top = ((blockStart - start) / minuteMs * pixelsPerMinute) + "px";
    card.style.height = (duration * pixelsPerMinute) + "px";
    const startLabel = hour.format(programme.start);
    const airTime = programme.stop > programme.start ? startLabel + "–" + hour.format(programme.stop) : startLabel;
    const genreLabel = genreLabels.get(programme.genre);
    card.setAttribute("aria-label", name + " " + airTime + " " + programme.title + (genreLabel ? "（" + genreLabel + "）" : ""));
    card.title = airTime + " " + programme.title;
    if (duration >= 19) card.append(node("span", airTime, "guide-programme-time"));
    card.append(node("span", programme.title, "guide-programme-title"));
    card.addEventListener("click", () => {
      $("programme-title").textContent = programme.title;
      $("programme-meta").textContent = [name, prettyDate.format(programme.start), airTime, genreLabel].filter(Boolean).join("　");
      $("programme-dialog").showModal();
    });
    columnElement.append(card);
    group.push({card, lane});
  }
  finishGroup();
}

function scrollToNow() {
  const map = $("guide-map");
  const elapsed = (Date.now() - Number(map.dataset.start)) / minuteMs;
  map.scrollTop = Math.max(0, elapsed * pixelsPerMinute - 100);
}

function xmlTime(value) {
  const fields = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?(?:\s+([+-]\d{2})(\d{2})|\s+(?:UTC|GMT))?$/.exec(value ?? "");
  if (!fields) return NaN;
  const [, year, month, day, h, m, s = "00", offset, minutes] = fields;
  return Date.parse(`${year}-${month}-${day}T${h}:${m}:${s}${offset ? offset + ":" + minutes : "Z"}`);
}

function parseGuide(source, {allowedIds, exportOffset = 0} = {}) {
  const xml = new DOMParser().parseFromString(source, "application/xml");
  if (xml.documentElement.localName !== "tv" || xml.querySelector("parsererror")) throw new Error("Invalid XMLTV");
  const channels = Array.from(xml.querySelectorAll("tv > channel"), element => ({
    id:element.getAttribute("id"),
    names:Array.from(element.querySelectorAll("display-name"), name => name.textContent.trim()).filter(Boolean)
  })).filter(channel => channel.id && channel.names.length);
  const ids = allowedIds ?? new Set(channels.map(channel => channel.id));
  const programmes = Array.from(xml.querySelectorAll("tv > programme")).filter(element =>
    ids.has(element.getAttribute("channel"))
  ).map(element => {
    const titles = [...element.querySelectorAll("title")];
    const ja = titles.find(title => /^ja(?:-|$)/i.test(title.getAttribute("lang") ?? ""));
    const title = (ja ?? titles[0])?.textContent.trim();
    const genres = Array.from(element.querySelectorAll("category"), category => category.textContent.trim()).filter(Boolean);
    return {
      channel:element.getAttribute("channel"),
      start:xmlTime(element.getAttribute("start")) - exportOffset,
      stop:xmlTime(element.getAttribute("stop")) - exportOffset,
      title,
      genre:title ? programmeGenre(title, genres) : undefined
    };
  }).filter(p => p.title && Number.isFinite(p.start)).sort((a,b) => a.start - b.start);
  if (!programmes.length) throw new Error("Empty XMLTV");
  return {channels, programmes, byId:new Map(channels.map(channel => [channel.id, channel]))};
}

function programmesForDay(guide, start, finish) {
  const results = new Map();
  for (const programme of guide?.programmes ?? []) {
    if (programme.start >= finish || (programme.stop ? programme.stop <= start : programme.start < start)) continue;
    if (!results.has(programme.channel)) results.set(programme.channel, []);
    results.get(programme.channel).push(programme);
  }
  return results;
}

function nhkSchedule(area, date, start) {
  const key = area + ":" + date;
  const existing = nhkSchedules.get(key);
  if (existing && (existing.loading || existing.expires > Date.now())) return existing;

  const entry = {loading:true};
  nhkSchedules.set(key, entry);
  const previousDate = new Date(start + 9 * 60 * minuteMs - 86400000).toISOString().slice(0, 10);
  Promise.allSettled([previousDate, date].map(async day => {
    const url = `https://api.nhk.jp/r8/pg/date/tv/${nhkAreas[area]}/${day}.json`;
    const response = await fetch(url, {credentials:"omit", cache:"no-cache", signal:AbortSignal.timeout(10000)});
    if (!response.ok) throw new Error("NHK schedule unavailable");
    return response.json();
  })).then(results => {
    const programmes = new Map();
    for (const [service, channel] of [["g1","NHK総合"],["e1","NHK Eテレ"]]) {
      const entries = new Map();
      for (const result of results) {
        const publications = result.value?.[service]?.publication;
        if (!Array.isArray(publications)) continue;
        for (const item of publications) {
          const programme = {start:Date.parse(item.startDate), stop:Date.parse(item.endDate), title:item.name};
          if (typeof programme.title === "string" && programme.title.trim() &&
              programme.start < start + 86400000 && programme.stop > Math.max(start, programme.start)) {
            const genres = (item.identifierGroup?.genre ?? []).map(genre => genre.name1).filter(Boolean);
            programme.genre = programmeGenre(programme.title, genres);
            entries.set(programme.start, programme);
          }
        }
      }
      if (entries.size) programmes.set(channel, [...entries.values()].sort((a,b) => a.start - b.start));
    }
    Object.assign(entry, {loading:false, programmes, expires:Date.now() + (programmes.size ? 20 : 1) * minuteMs});
    if (guideKey() === area) render();
  });
  return entry;
}

async function loadRegionalGuide() {
  if (regionalStatus === "loading") return;
  regionalStatus = "loading";
  try {
    const response = await fetch(regionalFeed, {credentials:"omit", cache:"no-cache", signal:AbortSignal.timeout(30000)});
    if (!response.ok) throw new Error("Regional guide unavailable");
    const allowedIds = new Set(Object.values(regionalIds).flatMap(lineup => Object.values(lineup)).map(regionalChannelId));
    regionalGuide = parseGuide(await response.text(), {allowedIds});
    regionalStatus = "ready";
  } catch {
    regionalStatus = "failed";
  }
  if (regionalIds[guideKey()]) render();
}

let liveFetching = false;
async function loadLiveGuide() {
  if (liveFetching) return;
  liveFetching = true;
  try {
    const response = await fetch("https://epg.pw/xmltv/epg_JP.xml.gz", {credentials:"omit", cache:"no-cache", signal:AbortSignal.timeout(20000)});
    if (!response.ok) throw new Error("EPG request failed");
    const xml = response.body.pipeThrough(new DecompressionStream("gzip"));
    const allowedIds = new Set(Object.values(liveIds).flatMap(lineup => Object.values(lineup).flat()));
    // EPG.PW's Japan export labels UTC+8 wall-clock times as UTC.
    liveGuide = parseGuide(await new Response(xml).text(), {allowedIds, exportOffset:8 * 60 * minuteMs});
    liveStatus = "ready";
  } catch {
    liveStatus = "failed";
  } finally {
    liveFetching = false;
  }
  render();
}

for (const {id, label} of programmeGenres) {
  const item = node("li", label, "genre-key");
  item.classList.add("guide-genre-" + id);
  $("genre-legend").append(item);
}
$("genre-legend").append(node("li", "その他・分類なし", "genre-key"));

choices("regions", "region", ["福岡","近畿","中部","東京"]);
choices("broadcast", "broadcast", ["地上波","BS"]);
$("pref").addEventListener("change", event => { state.pref[state.region] = event.target.value; render(); });
$("date").addEventListener("change", render);
$("now").addEventListener("click", scrollToNow);
$("today").addEventListener("click", () => {
  $("date").value = "";
  delete $("guide-map").dataset.positioned;
  render();
  scrollToNow();
});

let lastRefresh = 0;
function refreshGuide() {
  if (Date.now() - lastRefresh < hourMs) return;
  lastRefresh = Date.now();
  if (regionalIds[guideKey()] || regionalStatus !== "idle") loadRegionalGuide();
  loadLiveGuide();
  render();
}
setInterval(refreshGuide, hourMs);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshGuide();
});
refreshGuide();
