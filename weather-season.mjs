const DEFAULT_LOCATION = { city: '杭州', lat: 30.2741, lon: 120.1551 };
const CACHE_TTL_MS = 30 * 60 * 1000;
const REFRESH_COOLDOWN_MS = 5 * 60 * 1000;

const SHANGHAI_WEEKDAY_MAP = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_CN = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

// 24 节气按回归年太阳黄经排列（从 0° 春分起算）
const SOLAR_TERMS = [
  { name: '春分', lon: 0,   season: '春', rule: '阴阳平和 · 少酸多甘、清淡护肝，多选应季嫩蔬与温性白肉' },
  { name: '清明', lon: 15,  season: '春', rule: '疏肝祛湿 · 雨多湿重，宜清鲜温胃、少生冷发物' },
  { name: '谷雨', lon: 30,  season: '春', rule: '健脾化湿 · 暮春多雨，宜山药菌菇配清鲜鱼虾，轻油少甜' },
  { name: '立夏', lon: 45,  season: '夏', rule: '养心清补 · 渐热出汗，宜清淡少油、补充优质蛋白与鲜蔬' },
  { name: '小满', lon: 60,  season: '夏', rule: '清热利湿 · 湿热初显，宜苦瓜/冬瓜/丝瓜与清爽快煮' },
  { name: '芒种', lon: 75,  season: '夏', rule: '护脾解暑 · 梅雨渐近，少重油辛辣，清汤煮蒸更舒胃' },
  { name: '夏至', lon: 90,  season: '夏', rule: '清心补水 · 炎热消耗大，宜清补低 GI、少冰饮护脾胃' },
  { name: '小暑', lon: 105, season: '夏', rule: '清暑益气 · 适度补电解质与优质蛋白，晚餐清淡好消化' },
  { name: '大暑', lon: 120, season: '夏', rule: '防暑祛湿 · 避免久站猛火，多选雪平锅快煮鲜汤与嫩豆制品' },
  { name: '立秋', lon: 135, season: '秋', rule: '润燥过渡 · 暑气未消渐干，宜鲜百合、山药、菌菇平补' },
  { name: '处暑', lon: 150, season: '秋', rule: '清润养肺 · 昼热夜凉，少辛燥烧烤，多选时令润燥蔬果' },
  { name: '白露', lon: 165, season: '秋', rule: '温润防燥 · 早晚转凉，少冰饮生冷，鲜百合莲藕银耳最合时宜' },
  { name: '秋分', lon: 180, season: '秋', rule: '平衡润肺 · 昼夜均分偏干，宜温热少油、根茎与深色绿蔬同搭' },
  { name: '寒露', lon: 195, season: '秋', rule: '养阴暖胃 · 露凉转寒，晚餐多配温汤暖饮，护住呼吸道' },
  { name: '霜降', lon: 210, season: '秋', rule: '平补润脾 · 霜打青菜渐甜，宜萝卜、山药、鸡肉温润打底' },
  { name: '立冬', lon: 225, season: '冬', rule: '温补藏精 · 渐冷宜温热炖煮，优选根茎、霜打绿蔬与去皮白肉' },
  { name: '小雪', lon: 240, season: '冬', rule: '温阳润燥 · 干冷渐重，宜热汤暖锅搭配白萝卜、冬笋与鲜百合' },
  { name: '大雪', lon: 255, season: '冬', rule: '防寒固本 · 低温多雾，少生冷冷饮，姜葱焖煎与清鸡汤更暖身' },
  { name: '冬至', lon: 270, season: '冬', rule: '冬藏温润 · 阴极转阳、寒潮多发，宜热食暖汤护肺护脾胃，早晚护颈防着凉' },
  { name: '小寒', lon: 285, season: '冬', rule: '严寒温养 · 一年最冷时段，优先高蛋白温热炖菜、根茎与姜葱驱寒' },
  { name: '大寒', lon: 300, season: '冬', rule: '暖身备春 · 寒极生暖，仍以温热易消化为主，晚间清淡护眠' },
  { name: '立春', lon: 315, season: '春', rule: '助阳升发 · 乍暖还寒，宜清鲜芽菜/春菜与温性蛋白，少生冷' },
  { name: '雨水', lon: 330, season: '春', rule: '健脾防湿 · 湿冷多雨，宜山药南瓜鸡汤温脾祛湿' },
  { name: '惊蛰', lon: 345, season: '春', rule: '疏润护肝 · 温差增大，宜清淡抗炎、鲜百合萝卜润护呼吸道' },
];

const SEASONAL_POOLS = {
  春: {
    label: '春季时令',
    ingredients: ['春菜', '香椿', '春笋', '韭菜', '菠菜', '杭州香芹', '荷兰豆', '西兰花', '鲜虾仁', '海鲈鱼', '老豆腐', '鸡蛋', '山药', '鲜百合'],
    offSeasonNote: '春初乍暖还寒，冰饮与生冷凉菜少碰，早晚温差大时晚餐保持温热汤羹。',
  },
  夏: {
    label: '夏季时令',
    ingredients: ['冬瓜', '丝瓜', '苦瓜', '黄瓜', '番茄', '毛豆', '莲子', '鲜百合', '鲜虾仁', '黑鱼片', '嫩豆腐', '鸡蛋', '绿豆', '鲜蓝莓'],
    offSeasonNote: '盛夏多用清蒸/微沸快煮，减少重油辛辣，冰饮不过量以护脾胃。',
  },
  秋: {
    label: '秋季时令',
    ingredients: ['莲藕', '兰州鲜百合', '白萝卜', '铁棍山药', '老南瓜', '胡萝卜', '霜打菠菜', '杭白菜', '鲜香菇', '白玉菇', '银耳', '海鲈鱼', '去皮鸡琵琶腿', '黑木耳'],
    offSeasonNote: '秋燥明显，少干煎重辣，宜多喝温汤、搭配鲜百合与银耳润护口鼻。',
  },
  冬: {
    label: '杭州冬令时材',
    ingredients: ['冬笋', '乌塌菜', '儿菜', '杭白菜', '霜打菠菜', '上海青', '青蒜苗', '白萝卜', '胡萝卜', '铁棍山药', '老南瓜', '兰州鲜百合', '去皮鸡琵琶腿', '海鲈鱼', '鲜香菇', '白玉菇', '老豆腐', '内酯嫩豆腐', '杭州软百叶'],
    offSeasonNote: '小番茄、鲜蓝莓等偏大棚/冷藏，酸奶也偏凉；降温与冰点日建议先回温或搭配热汤温奶食用。',
  },
};

function julianDayFromDate(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

// Meeus 太阳视黄经近似（误差 < 0.01° ≈ 15 分钟，满足 2000–2100 节气判定）
function solarLongitudeDeg(date) {
  const jd = julianDayFromDate(date);
  const T = (jd - 2451545.0) / 36525.0;
  let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  L0 = ((L0 % 360) + 360) % 360;
  const M = ((357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360 + 360) % 360;
  const Mr = (M * Math.PI) / 180;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) +
    0.000289 * Math.sin(3 * Mr);
  const omega = ((125.04 - 1934.136 * T) * Math.PI) / 180;
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
  return ((lambda % 360) + 360) % 360;
}

function getShanghaiDateParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return fmt.format(date); // YYYY-MM-DD
}

function shanghaiMidnightUtc(dateStr) {
  return new Date(`${dateStr}T00:00:00+08:00`);
}

function addDaysStr(dateStr, days) {
  const d = new Date(shanghaiMidnightUtc(dateStr).getTime() + days * 86400000);
  return getShanghaiDateParts(d);
}

function getDayIdxFromDateStr(dateStr) {
  const wd = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    weekday: 'short',
  }).format(new Date(`${dateStr}T12:00:00+08:00`));
  return SHANGHAI_WEEKDAY_MAP[wd] ?? 0;
}

export function getSolarTermInfo(now = new Date()) {
  const todayStr = getShanghaiDateParts(now);
  const todayEnd = new Date(`${todayStr}T23:59:59+08:00`);
  const curLon = solarLongitudeDeg(todayEnd);
  const termIdx = Math.floor(curLon / 15) % 24;
  const curTerm = SOLAR_TERMS[termIdx];
  const nextTerm = SOLAR_TERMS[(termIdx + 1) % 24];

  // 回溯当前节气首日（按北京时间午夜比对）
  let startStr = todayStr;
  for (let i = 1; i <= 18; i++) {
    const prevStr = addDaysStr(todayStr, -i);
    const prevLon = solarLongitudeDeg(new Date(`${prevStr}T23:59:00+08:00`));
    if (Math.floor(prevLon / 15) % 24 !== termIdx) {
      startStr = addDaysStr(prevStr, 1);
      break;
    }
  }
  const dayOfTerm = Math.max(1, Math.round((shanghaiMidnightUtc(todayStr) - shanghaiMidnightUtc(startStr)) / 86400000) + 1);

  // 前推下一节气首日
  let nextStartStr = addDaysStr(todayStr, 15);
  for (let i = 1; i <= 18; i++) {
    const fStr = addDaysStr(todayStr, i);
    const fLon = solarLongitudeDeg(new Date(`${fStr}T23:59:00+08:00`));
    if (Math.floor(fLon / 15) % 24 === (termIdx + 1) % 24) {
      nextStartStr = fStr;
      break;
    }
  }
  const daysToNext = Math.max(1, Math.round((shanghaiMidnightUtc(nextStartStr) - shanghaiMidnightUtc(todayStr)) / 86400000));

  return {
    date: todayStr,
    season: curTerm.season,
    term: curTerm.name,
    dayOfTerm,
    nextTerm: nextTerm.name,
    nextTermDate: nextStartStr,
    daysToNext,
    seasonRule: curTerm.rule,
    pool: SEASONAL_POOLS[curTerm.season] || SEASONAL_POOLS['冬'],
  };
}

function wmoToInfo(code) {
  const c = Number(code);
  if (c === 0) return { text: '晴', icon: '☀️' };
  if (c === 1) return { text: '晴间多云', icon: '🌤' };
  if (c === 2) return { text: '多云', icon: '⛅' };
  if (c === 3) return { text: '阴', icon: '☁️' };
  if (c === 45 || c === 48) return { text: '雾', icon: '🌫' };
  if (c >= 51 && c <= 57) return { text: '毛毛雨', icon: '🌦' };
  if (c >= 61 && c <= 65) return { text: '雨', icon: '🌧' };
  if (c === 66 || c === 67) return { text: '冻雨', icon: '🌨' };
  if (c >= 71 && c <= 77) return { text: '雪', icon: '❄️' };
  if (c >= 80 && c <= 82) return { text: '阵雨', icon: '🌦' };
  if (c === 85 || c === 86) return { text: '阵雪', icon: '🌨' };
  if (c >= 95) return { text: '雷雨', icon: '⛈' };
  return { text: '多云', icon: '⛅' };
}

const CITY_COORDS = {
  '杭州': [30.2741, 120.1551], '上海': [31.2304, 121.4737], '北京': [39.9042, 116.4074],
  '广州': [23.1291, 113.2644], '深圳': [22.5431, 114.0579], '成都': [30.5728, 104.0668],
  '重庆': [29.4316, 106.9123], '南京': [32.0603, 118.7969], '苏州': [31.2989, 120.5853],
  '宁波': [29.8683, 121.5440], '温州': [27.9943, 120.6994], '无锡': [31.4912, 120.3119],
  '武汉': [30.5928, 114.3055], '西安': [34.3416, 108.9398], '长沙': [28.2282, 112.9388],
  '天津': [39.3434, 117.3616], '青岛': [36.0671, 120.3826], '厦门': [24.4798, 118.0894],
  '福州': [26.0745, 119.2965], '郑州': [34.7466, 113.6253], '昆明': [24.8801, 102.8329],
  '合肥': [31.8206, 117.2272], '南充': [30.8378, 106.1107], '哈尔滨': [45.8038, 126.5349],
  '沈阳': [41.8057, 123.4315], '大连': [38.9140, 121.6147], '济南': [36.6512, 117.1201],
  '贵阳': [26.6470, 106.6302], '南宁': [22.8170, 108.3665], '太原': [37.8706, 112.5489],
  '南昌': [28.6820, 115.8579], '长春': [43.8171, 125.3235], '石家庄': [38.0428, 114.5149],
  '兰州': [36.0611, 103.8343], '海口': [20.0440, 110.1983], '三亚': [18.2528, 109.5119],
  '呼和浩特': [40.8426, 111.7492], '乌鲁木齐': [43.8256, 87.6168], '拉萨': [29.6500, 91.1000],
  '西宁': [36.6171, 101.7782], '银川': [38.4872, 106.2309], '台北': [25.0330, 121.5654],
  '香港': [22.3193, 114.1694], '澳门': [22.1987, 113.5439],
};
const geocodeCache = new Map();

function normalizeLocation(loc) {
  if (!loc || typeof loc !== 'object') return DEFAULT_LOCATION;
  const rawCity = String(loc.city || '').trim();
  const city = rawCity.replace(/市$/, '') || rawCity;
  const lat = Number(loc.lat);
  const lon = Number(loc.lon);
  if (city && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
    return { city: rawCity, lat: Math.round(lat * 10000) / 10000, lon: Math.round(lon * 10000) / 10000 };
  }
  if (city && CITY_COORDS[city]) {
    return { city, lat: CITY_COORDS[city][0], lon: CITY_COORDS[city][1] };
  }
  if (city && geocodeCache.has(city)) return geocodeCache.get(city);
  return DEFAULT_LOCATION;
}

export async function resolveCityLocation(loc) {
  if (!loc || typeof loc !== 'object') return DEFAULT_LOCATION;
  const rawCity = String(loc.city || '').trim();
  const cityKey = rawCity.replace(/市$/, '') || rawCity;
  const lat = Number(loc.lat);
  const lon = Number(loc.lon);
  if (rawCity && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
    return { city: rawCity, lat: Math.round(lat * 10000) / 10000, lon: Math.round(lon * 10000) / 10000 };
  }
  if (!cityKey) return DEFAULT_LOCATION;
  if (CITY_COORDS[cityKey]) {
    return { city: cityKey, lat: CITY_COORDS[cityKey][0], lon: CITY_COORDS[cityKey][1] };
  }
  if (geocodeCache.has(cityKey)) return geocodeCache.get(cityKey);
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityKey)}&count=1&language=zh&format=json`;
    const resp = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (resp.ok) {
      const data = await resp.json();
      const first = Array.isArray(data?.results) ? data.results[0] : null;
      if (first && Number.isFinite(first.latitude) && Number.isFinite(first.longitude)) {
        const resolved = {
          city: String(first.name || cityKey),
          lat: Math.round(Number(first.latitude) * 10000) / 10000,
          lon: Math.round(Number(first.longitude) * 10000) / 10000,
        };
        geocodeCache.set(cityKey, resolved);
        return resolved;
      }
    }
  } catch (_) {}
  return normalizeLocation(loc);
}

function buildAlertsAndGuidance({ current, daily, solarTerm, menuIngredientNames = [], city = '杭州' }) {
  const alerts = [];
  const today = daily[0] || null;
  let maxDropDay = null;
  let coldestDay = null;
  let rainiestDay = null;

  for (const d of daily) {
    if (!coldestDay || d.tMin < coldestDay.tMin) coldestDay = d;
    if (!rainiestDay || d.precipProb > rainiestDay.precipProb) rainiestDay = d;
    if (d.deltaMax !== null && d.deltaMin !== null) {
      const severity = Math.min(d.deltaMax, d.deltaMin);
      if (severity <= -4 && (!maxDropDay || severity < Math.min(maxDropDay.deltaMax, maxDropDay.deltaMin))) {
        maxDropDay = d;
      }
    }
  }

  if (maxDropDay) {
    const dropParts = [];
    if (maxDropDay.deltaMax <= -4) dropParts.push(`最高降${Math.abs(maxDropDay.deltaMax).toFixed(1)}℃`);
    if (maxDropDay.deltaMin <= -4) dropParts.push(`最低降${Math.abs(maxDropDay.deltaMin).toFixed(1)}℃`);
    alerts.push({
      type: 'cold_front',
      level: maxDropDay.deltaMax <= -6 || maxDropDay.tMin <= 0 ? 'high' : 'warn',
      badge: `${maxDropDay.dayCn}骤降 ${maxDropDay.deltaMax <= -4 ? maxDropDay.deltaMax.toFixed(1) : maxDropDay.deltaMin.toFixed(1)}℃`,
      message: `${maxDropDay.dayCn}（${maxDropDay.date.slice(5)}）明显降温：${dropParts.join('、')}，全天 ${maxDropDay.tMin}°~${maxDropDay.tMax}℃，提前添衣防着凉、护好颈肩与脚踝。`,
      dayKey: maxDropDay.dayKey,
    });
  }

  if (coldestDay && coldestDay.tMin <= 0) {
    const freezeDays = daily.filter((d) => d.tMin <= 0);
    alerts.push({
      type: 'freeze',
      level: coldestDay.tMin <= -2 ? 'high' : 'warn',
      badge: `最低 ${coldestDay.tMin}℃`,
      message: `未来 ${freezeDays.length} 天早晚跌破冰点（最低 ${coldestDay.dayCn} ${coldestDay.tMin}℃），晨起外出注意保暖，三餐以温热现煮为主。`,
      dayKey: coldestDay.dayKey,
    });
  }

  if (today && today.diurnalRange >= 10) {
    alerts.push({
      type: 'diurnal',
      level: 'warn',
      badge: `今日温差 ${today.diurnalRange.toFixed(1)}℃`,
      message: `今日昼夜温差 ${today.diurnalRange.toFixed(1)}℃（${today.tMin}°~${today.tMax}°），建议洋葱式穿衣，早晚保暖防感冒。`,
      dayKey: today.dayKey,
    });
  }

  if (current && current.temp <= 10 && current.humidity >= 80) {
    alerts.push({
      type: 'damp_cold',
      level: 'info',
      badge: `湿冷 ${current.humidity}%`,
      message: `当前体感 ${current.apparentTemp}℃、湿度 ${current.humidity}%，湿冷易寒气入体，宜喝温热清汤或加 2–3 片老姜提暖散寒。`,
      dayKey: today ? today.dayKey : null,
    });
  } else if (current && current.humidity <= 40) {
    alerts.push({
      type: 'dry',
      level: 'info',
      badge: `偏干 ${current.humidity}%`,
      message: `空气偏干（湿度 ${current.humidity}%），注意温水勤饮，多配鲜百合、白萝卜或菌菇清汤润护呼吸道。`,
      dayKey: today ? today.dayKey : null,
    });
  }

  if (rainiestDay && rainiestDay.precipProb >= 60) {
    alerts.push({
      type: 'rain',
      level: 'info',
      badge: `${rainiestDay.dayCn}有雨 ${rainiestDay.precipProb}%`,
      message: `${rainiestDay.dayCn}降雨概率 ${rainiestDay.precipProb}%，外出带伞防淋雨，饮食宜清淡温脾、少油腻。`,
      dayKey: rainiestDay.dayKey,
    });
  }

  if (today && today.tMax >= 32) {
    alerts.push({
      type: 'heat',
      level: 'warn',
      badge: `高温 ${today.tMax}℃`,
      message: `日间气温较高（${today.tMax}℃），及时补水防暑，减少久站爆炒与重油辛辣。`,
      dayKey: today.dayKey,
    });
  }

  // 生成「以食养身」主题与行动建议
  const hasColdFront = alerts.some((a) => a.type === 'cold_front' || a.type === 'freeze');
  const hasDampCold = alerts.some((a) => a.type === 'damp_cold');
  const hasDry = alerts.some((a) => a.type === 'dry');
  const hasHeat = alerts.some((a) => a.type === 'heat');

  let theme = `${solarTerm.term}养身 · ${solarTerm.season === '冬' ? '温润抗炎护脾胃' : solarTerm.season === '夏' ? '清鲜补水轻负担' : '顺时润养稳状态'}`;
  if (hasColdFront) theme = `${solarTerm.term}防寒 · 骤降前温阳护呼吸道`;
  else if (hasDampCold) theme = `${solarTerm.term}驱寒 · 湿冷天热汤暖胃`;
  else if (hasDry) theme = `${solarTerm.term}润燥 · 清汤百合护口鼻`;
  else if (hasHeat) theme = `${solarTerm.term}消暑 · 清淡快煮防燥热`;

  const foodFocus = [];
  if (hasColdFront) {
    foodFocus.push('降温日优先温热炖煮与一锅清汤（鸡腿汤、蛋花疙瘩汤），趁热吃暖胃护身，提前降低着凉不适风险。');
    foodFocus.push('姜葱提暖、少吃冰凉：生姜 2–3 片入汤焖菜；无糖希腊酸奶先室温静置 15 分钟或搭温纯牛奶食用。');
  } else if (hasDampCold) {
    foodFocus.push('湿冷天多喝温热清汤与微沸嫩煮，少喝冷饮、少吃生冷凉拌。');
  }
  if (solarTerm.season === '冬') {
    foodFocus.push('冬令根茎打底（铁棍山药、老南瓜、胡萝卜、白萝卜、土豆）提供温和慢碳与抗炎 β-胡萝卜素。');
    foodFocus.push('优质蛋白配绿叶菜：去皮鸡琵琶腿、海鲈鱼、鸡蛋与乌塌菜、上海青、青蒜苗搭配，稳体温与护免疫。');
  } else if (solarTerm.season === '春') {
    foodFocus.push('多用春菜、香芹、西兰花等应季鲜蔬快炒轻焖，助阳疏肝、少重辣。');
  } else if (solarTerm.season === '夏') {
    foodFocus.push('夏季优先清鲜快煮与嫩豆制品，适度补充水分与优质白肉，少冰饮少油腻。');
  } else {
    foodFocus.push('秋季重润燥：鲜百合、白萝卜、银耳菌菇配山药，温润护肺又抗炎。');
  }
  if (hasDry) foodFocus.push('空气干燥期间增加温水频次，晚餐配润肺百合汤或萝卜清汤。');
  if (alerts.some((a) => a.type === 'diurnal')) {
    foodFocus.push('昼夜温差大，早餐务必吃温热高蛋白（蒸水蛋/温奶/热玉米），稳住全天体力。');
  }

  const summary = hasColdFront
    ? `未来一周将迎来明显降温与冰点低温，${solarTerm.term}时节重在「温热、少生冷、高蛋白稳体温」，早晚护住颈背并趁热喝汤。`
    : solarTerm.seasonRule;

  // 对比当季推荐池与当前菜单食材
  const menuSet = new Set((menuIngredientNames || []).map((n) => String(n || '').trim()).filter(Boolean));
  const inMenu = [];
  const suggested = [];
  for (const name of solarTerm.pool.ingredients) {
    const matched = [...menuSet].some((m) => m === name || m.includes(name) || name.includes(m));
    if (matched) inMenu.push(name);
    else suggested.push(name);
  }

  // 生成每日天气短贴士（按 dayKey 映射）
  const perDayTips = {};
  for (const d of daily) {
    const bits = [];
    if (d.deltaMax !== null && d.deltaMax <= -4) bits.push(`骤降${Math.abs(d.deltaMax).toFixed(1)}℃`);
    if (d.tMin <= 0) bits.push(`跌破冰点`);
    else if (d.diurnalRange >= 10) bits.push(`温差${d.diurnalRange.toFixed(0)}℃`);
    if (d.precipProb >= 60) bits.push(`雨${d.precipProb}%`);

    let tip = `${d.icon} ${d.tMin}°~${d.tMax}°`;
    if (d.deltaMax !== null && d.deltaMax <= -4) tip += ` · 明显降温，加衣防风、多喝热汤少冷食`;
    else if (d.tMin <= 0) tip += ` · 早晚冰点，温热现煮、酸奶提前回温`;
    else if (d.diurnalRange >= 10) tip += ` · 昼夜温差大，早晚添衣、热食暖胃`;
    else if (d.precipProb >= 60) tip += ` · 有雨湿冷，备伞保暖、温汤护脾`;
    else if (d.tMax >= 32) tip += ` · 偏热注意补水，清淡少油`;
    else tip += ` · ${d.weatherText}，顺时温润饮食`;

    perDayTips[d.dayKey] = {
      tag: bits[0] || '',
      level: (d.deltaMax !== null && d.deltaMax <= -4) || d.tMin <= 0 ? 'high' : (d.diurnalRange >= 10 || d.precipProb >= 60 ? 'warn' : 'normal'),
      tip,
      icon: d.icon,
      tMin: d.tMin,
      tMax: d.tMax,
      weatherText: d.weatherText,
      precipProb: d.precipProb,
      diurnalRange: d.diurnalRange,
      deltaMax: d.deltaMax,
      deltaMin: d.deltaMin,
    };
  }

  return {
    alerts,
    wellnessGuidance: {
      theme,
      summary,
      foodFocus: foodFocus.slice(0, 4),
      avoidNote: solarTerm.pool.offSeasonNote,
      seasonalPick: {
        label: solarTerm.season === '冬' ? `${city}冬令时材` : solarTerm.pool.label,
        inMenu: inMenu.slice(0, 14),
        suggested: suggested.slice(0, 10),
      },
      perDayTips,
    },
  };
}

const weatherCache = new Map();

export async function getWeatherAndSeason({ location = null, menuIngredients = [], forceRefresh = false } = {}) {
  const loc = normalizeLocation(location);
  const cacheKey = `${loc.city}:${loc.lat},${loc.lon}`;
  const nowMs = Date.now();
  const cached = weatherCache.get(cacheKey);
  const solarTerm = getSolarTermInfo(new Date(nowMs));

  const age = cached ? nowMs - cached.fetchedAt : Infinity;
  const shouldFetch = !cached || age >= CACHE_TTL_MS || (forceRefresh && age >= REFRESH_COOLDOWN_MS);

  let raw = cached ? cached.raw : null;
  let fetchedAt = cached ? cached.fetchedAt : null;
  let isFallback = false;
  let fetchError = null;

  if (shouldFetch) {
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}`
        + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
        + '&timezone=Asia%2FShanghai&forecast_days=7';
      const resp = await fetch(url, { signal: AbortSignal.timeout(6500) });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      raw = await resp.json();
      fetchedAt = nowMs;
      weatherCache.set(cacheKey, { raw, fetchedAt });
    } catch (err) {
      fetchError = err?.message || String(err);
      isFallback = true;
    }
  }

  let current = null;
  const daily = [];

  if (raw && raw.current && raw.daily && Array.isArray(raw.daily.time)) {
    const curWmo = wmoToInfo(raw.current.weather_code);
    current = {
      time: raw.current.time,
      temp: Math.round(Number(raw.current.temperature_2m) * 10) / 10,
      apparentTemp: Math.round(Number(raw.current.apparent_temperature) * 10) / 10,
      humidity: Math.round(Number(raw.current.relative_humidity_2m)),
      windSpeed: Math.round(Number(raw.current.wind_speed_10m) * 10) / 10,
      weatherCode: Number(raw.current.weather_code),
      weatherText: curWmo.text,
      icon: curWmo.icon,
    };

    const times = raw.daily.time;
    const tMaxArr = raw.daily.temperature_2m_max || [];
    const tMinArr = raw.daily.temperature_2m_min || [];
    const wmoArr = raw.daily.weather_code || [];
    const popArr = raw.daily.precipitation_probability_max || [];

    for (let i = 0; i < times.length; i++) {
      const dateStr = times[i];
      const dayIdx = getDayIdxFromDateStr(dateStr);
      const tMax = Math.round(Number(tMaxArr[i]) * 10) / 10;
      const tMin = Math.round(Number(tMinArr[i]) * 10) / 10;
      const prevMax = i > 0 ? Math.round(Number(tMaxArr[i - 1]) * 10) / 10 : null;
      const prevMin = i > 0 ? Math.round(Number(tMinArr[i - 1]) * 10) / 10 : null;
      const wmo = wmoToInfo(wmoArr[i]);
      daily.push({
        date: dateStr,
        dayIdx,
        dayKey: DAY_KEYS[dayIdx],
        dayCn: DAY_CN[dayIdx],
        tMin,
        tMax,
        diurnalRange: Math.round((tMax - tMin) * 10) / 10,
        deltaMax: prevMax !== null ? Math.round((tMax - prevMax) * 10) / 10 : null,
        deltaMin: prevMin !== null ? Math.round((tMin - prevMin) * 10) / 10 : null,
        precipProb: Math.round(Number(popArr[i] || 0)),
        weatherCode: Number(wmoArr[i] || 0),
        weatherText: wmo.text,
        icon: wmo.icon,
      });
    }
  }

  const { alerts, wellnessGuidance } = buildAlertsAndGuidance({
    current,
    daily,
    solarTerm,
    menuIngredientNames: menuIngredients,
    city: loc.city,
  });

  return {
    ok: true,
    location: loc,
    source: 'Open-Meteo',
    updatedAt: fetchedAt ? new Date(fetchedAt).toISOString() : null,
    isFallback,
    ...(fetchError && isFallback ? { warning: fetchError } : {}),
    solarTerm,
    current,
    daily,
    alerts,
    wellnessGuidance,
  };
}
