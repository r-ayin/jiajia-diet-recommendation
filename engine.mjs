import fs from 'node:fs';
import path from 'node:path';

export const MARKET_CATEGORIES = [
  { key: 'leafy',     icon: '🥬', title: '鲜嫩叶菜与助眠绿蔬', order: 1 },
  { key: 'root',      icon: '🎍', title: '江南根茎与耐放瓜果', order: 2 },
  { key: 'fungi',     icon: '🍄', title: '菌菇与抗炎鲜百合',   order: 3 },
  { key: 'protein',   icon: '🐟', title: '鲜活水产与优质瘦肉', order: 4 },
  { key: 'dairy_soy', icon: '🥛', title: '豆制品与乳品烘焙',   order: 5 },
  { key: 'condiment', icon: '🍶', title: '南充清鲜风味调味',   order: 6 },
];

export const INGREDIENT_CATALOG = {
  '鸡蛋':         { cat: 'dairy_soy', perishability: 'low',    tip: '挑蛋壳表面带自然白霜、摇晃无水声的新鲜蛋，大头朝上冷藏' },
  '纯牛奶':       { cat: 'dairy_soy', perishability: 'low',    tip: '选3.6g/100ml以上原生乳蛋白纯牛奶，供隔夜吐司浸渍与晚间温百合奶' },
  '无糖希腊酸奶': { cat: 'dairy_soy', perishability: 'medium', tip: '配料表仅生牛乳与发酵菌，富含益生菌与高蛋白，助抗炎控糖' },
  '全麦吐司':     { cat: 'dairy_soy', perishability: 'low',    tip: '选厚切全麦或黑麦吐司，保留全麦慢碳纤维，冷冻保存随取随浸' },
  '低脂芝士片':   { cat: 'dairy_soy', perishability: 'low',    tip: '选高钙低钠芝士片，夹入法式吐司小火慢煎融化，醇香补钙' },
  '鲜蓝莓':       { cat: 'root',      perishability: 'medium', tip: '挑果粉完整饱满的蓝莓，吃前再洗防变软' },
  '淡味动物黄油': { cat: 'dairy_soy', perishability: 'low',    tip: '动物发酵淡味黄油，每次切5g小薄片低温增香' },
  '乌塌菜':       { cat: 'leafy',     perishability: 'high',   tip: '江南冬令塌棵菜，霜打后味甜，优先前两天软焖吃完' },
  '杭白菜':       { cat: 'leafy',     perishability: 'high',   tip: '挑菜帮洁白脆嫩的小株杭白菜，厨房纸包裹竖放冷藏锁鲜' },
  '霜打菠菜':     { cat: 'leafy',     perishability: 'high',   tip: '挑矮脚红根冬菠菜，富含镁元素，烹前速焯25秒去草酸' },
  '春菜':         { cat: 'leafy',     perishability: 'high',   tip: '挑叶片翠绿无黄边的嫩春菜，富含天然莴苣素晚间安神助眠' },
  '杭州香芹':     { cat: 'leafy',     perishability: 'medium', tip: '挑细杆翠绿杭州本芹，折弯即断少老筋，清香脆嫩' },
  '荷兰豆':       { cat: 'leafy',     perishability: 'high',   tip: '挑扁平翠绿嫩荚，下锅前撕净两侧老筋，焯水1分钟脆嫩清甜' },
  '西兰花':       { cat: 'root',      perishability: 'medium', tip: '挑花球紧实深绿的西兰花，剪小朵焯水断生去硬梗' },
  '胡萝卜':       { cat: 'root',      perishability: 'low',    tip: '挑表皮光滑中等粗细胡萝卜，富含抗炎抗氧化β-胡萝卜素' },
  '老南瓜':       { cat: 'root',      perishability: 'low',    tip: '挑橙红厚肉粉糯老南瓜，清蒸或打温奶浓羹香甜绵密低 GI' },
  '白萝卜':       { cat: 'root',      perishability: 'low',    tip: '挑沉甸甸水分足的白萝卜，切细丝煮荷包蛋汤或切片涮豆乳暖锅' },
  '铁棍山药':     { cat: 'root',      perishability: 'low',    tip: '挑须毛浓密表皮带紫斑的温县铁棍山药，粉糯慢碳养胃' },
  '冬笋净肉':     { cat: 'root',      perishability: 'medium', tip: '买剥好鲜冬笋或带壳冬笋，冷水加少许盐焯透装盒泡清水冷藏' },
  '儿菜':         { cat: 'root',      perishability: 'medium', tip: '杭州冬令抱子芥（儿菜），挑芽苞紧实翠绿的，削去外筋切薄片清炒回甘' },
  '熟红番茄':     { cat: 'root',      perishability: 'medium', tip: '挑蒂头舒展捏着微软的沙瓤红番茄，划十字烫去外皮熬浓汁' },
  '彩椒':         { cat: 'root',      perishability: 'medium', tip: '买 1 个中等彩椒即可（本餐约用 100g，切片快炒），富含维 C 清甜爽口' },
  '兰州鲜百合':   { cat: 'fungi',     perishability: 'medium', tip: '挑瓣大洁白无黑斑的甜百合，清心润肺安神，冷藏保鲜袋装好' },
  '鲜香菇':       { cat: 'fungi',     perishability: 'medium', tip: '挑菌盖厚实卷边的鲜香菇，吊清汤与扒杭白菜提鲜' },
  '白玉菇':       { cat: 'fungi',     perishability: 'medium', tip: '菌柄洁白通透，滑嫩鲜甜，适合煲番茄牛肉与清鸡汤' },
  '口蘑':         { cat: 'fungi',     perishability: 'high',   tip: '挑菌盖洁白未开伞的鲜口蘑，黄油微焖鲜汁丰盈' },
  '干黑木耳':     { cat: 'fungi',     perishability: 'low',    tip: '选肉厚小碗耳，温水泡发后切细丝入菜' },
  '去皮鸡琵琶腿': { cat: 'protein',   perishability: 'high',   tip: '厨房剪沿骨剥除鸡皮减少油脂，肉质滑嫩富含色氨酸' },
  '海鲈鱼':       { cat: 'protein',   perishability: 'high',   tip: '请摊主去鳞鳃内脏黑膜并切适口块，富含Omega-3，平底锅10分钟煎焖' },
  '免浆黑鱼片':   { cat: 'protein',   perishability: 'high',   tip: '盒装冷鲜无刺黑鱼片，微沸轻滑即熟，滑嫩高蛋白' },
  '鲜虾仁':       { cat: 'protein',   perishability: 'high',   tip: '买鲜活基围虾现剥或冷鲜大青虾仁，挑净虾线按200g分装冷藏/冷冻' },
  '牛里脊':       { cat: 'protein',   perishability: 'medium', tip: '挑无筋膜嫩牛里脊或吊龙，逆纹薄切裹少许淀粉锁水滑嫩' },
  '猪里脊':       { cat: 'protein',   perishability: 'medium', tip: '纯瘦猪里脊，逆纹切细丝或剁肉末，生抽料酒淀粉少油抓腌更嫩滑' },
  '冷冻瘦肉片':   { cat: 'protein',   perishability: 'low',    tip: '家中冷冻室黑盒瘦肉片，随取随煲冬笋百叶汤与周日豆乳暖锅' },
  '老豆腐':       { cat: 'dairy_soy', perishability: 'medium', tip: '北豆腐切薄块慢炖吸饱乌塌菜清甜汤汁' },
  '内酯嫩豆腐':   { cat: 'dairy_soy', perishability: 'high',   tip: '盒装绢豆腐入口即化，低脂植物蛋白，约3盒备用' },
  '杭州软百叶':   { cat: 'dairy_soy', perishability: 'medium', tip: '挑薄软湿润的杭州鲜百叶（千张），打松结慢煲吸汁' },
  '黄豆':         { cat: 'dairy_soy', perishability: 'low',    tip: '非转基因干黄豆，供破壁机打细腻无糖豆浆（家里常备约1袋）' },
  '藜麦杂粮米':   { cat: 'condiment', perishability: 'low',    tip: '三色藜麦与糙米大米混配，低GI全谷物（家里常备约1袋）' },
  '南充保宁陈醋': { cat: 'condiment', perishability: 'low',    tip: '麦曲醇香柔和，常备1瓶即可，调低糖鱼香汁与蘸碟' },
  '老坛免辣酸萝卜':{ cat: 'condiment', perishability: 'low',   tip: '免辣老坛泡萝卜，切薄片提川东清鲜酸味（常备1小袋，按喜好加入）' },
  '大红袍红油豆瓣':{ cat: 'condiment', perishability: 'low',   tip: '仅挑底部发酵酱体撇净红油，免辣提酱香（家里已有1罐）' },
  '无盐干虾皮':   { cat: 'condiment', perishability: 'low',    tip: '选淡干无盐虾皮，清汤与蒸水蛋天然吊鲜利器（常备1小袋）' },
  '鲜柠檬':       { cat: 'root',      perishability: 'low',    tip: '切3–4片去籽，香煎鸡腿出锅前快翻提香解腻' },
};

const VALID_CATS = new Set(MARKET_CATEGORIES.map((c) => c.key));
const VALID_PERISH = new Set(['high', 'medium', 'low']);

export function inferIngredientMeta(name, customCatalog = null) {
  if (customCatalog && customCatalog[name]) {
    const c = customCatalog[name];
    return {
      cat: VALID_CATS.has(c.cat) ? c.cat : 'root',
      perishability: VALID_PERISH.has(c.perishability) ? c.perishability : 'medium',
      tip: c.tip || '挑新鲜当季食材，按需分装冷藏',
    };
  }
  if (INGREDIENT_CATALOG[name]) return INGREDIENT_CATALOG[name];

  const n = String(name || '');
  if (/鱼|鳕|鲈|三文鱼|鲷|鲫|虾|蟹|贝|蛤|鱿|牡蛎|牛|猪|羊|鸡|鸭|鹅|瘦肉|排骨|里脊|鸡胸|鸡腿|肉末|肉丝|肉片|禽/.test(n)) {
    return { cat: 'protein', perishability: /冷冻|干/.test(n) ? 'low' : 'high', tip: '挑肉质紧实鲜润的新鲜蛋白，冷鲜分装冷藏尽快食用' };
  }
  if (/茼蒿|生菜|油麦菜|空心菜|菜心|娃娃菜|小白菜|大白菜|菠菜|青菜|芹菜|韭菜|芥兰|菜苔|豆苗|西洋菜|苋菜|羽衣甘蓝|生菜叶|春菜|蒿/.test(n)) {
    return { cat: 'leafy', perishability: 'high', tip: '挑叶片翠绿无黄边的嫩叶菜，厨房纸包裹冷藏锁鲜' };
  }
  if (/菇|菌|耳|百合|松茸|竹荪|银耳|羊肚|杏鲍|金针|平菇|香菇|口蘑|蟹味|海鲜菇/.test(n)) {
    return { cat: 'fungi', perishability: /干/.test(n) ? 'low' : 'medium', tip: '挑菌盖完整干爽的鲜菌或肉厚干货，冷藏防潮' };
  }
  if (/豆腐|豆皮|千张|百叶|腐竹|豆干|黄豆|黑豆|豆浆|牛奶|羊奶|酸奶|奶酪|芝士|黄油|奶油|蛋|吐司|面包|欧包|馒头/.test(n)) {
    return { cat: 'dairy_soy', perishability: /干|粉|米|吐司|奶酪|芝士|黄油|蛋/.test(n) ? 'low' : 'medium', tip: '冷藏密封保存，豆制品与鲜乳品优先前中期吃完' };
  }
  if (/醋|酱|油|盐|糖|米|藜麦|燕麦|小米|糙米|黑米|柠檬|姜|蒜|葱|椒|料酒|豆瓣|虾皮|紫菜|海苔|味噌|生抽|老抽|蚝油/.test(n)) {
    return { cat: 'condiment', perishability: 'low', tip: '避光密封或冷藏常备，按清淡少钠原则适量使用' };
  }
  return { cat: 'root', perishability: 'medium', tip: '挑新鲜当季食材，按需分装冷藏' };
}

export const DEFAULT_PANTRY_SEASONINGS = [
  '食用油', '葱', '姜', '蒜', '生抽', '蚝油', '料酒',
  '玉米淀粉', '白胡椒粉', '香油', '食用盐', '肉桂粉', '香草精',
];

export const DEFAULT_DIETARY_PROFILE = {
  appName: '佳佳家的饭',
  appSubtitle: '抗炎助眠 · 少糖低碳家常周菜单',
  location: { city: '杭州', lat: 30.2741, lon: 120.1551 },
  singleBurnerMode: true,
  healthGoal: '坚持长期抗炎饮食：少糖低碳、低 GI、少油免油炸与重红油重辣，优选富含 Omega-3 的鱼虾、深色绿叶菜、菌菇、鲜百合、去皮白肉、豆制品与应季低 GI 蔬果。',
  dinnerStandard: '晚餐零精制米面、清淡助眠低负荷（约 240–285 kcal/人），优选鱼虾、去皮鸡腿肉、嫩豆腐搭配当季嫩绿叶菜与鲜百合。',
  cookware: [
    '单眼电陶炉（平底不粘锅与雪平锅不同时上炉）',
    '平底不粘锅',
    '雪平锅 + 蒸笼',
    '电饭锅（支持煮饭、蒸屉与煲汤）',
    '破壁豆浆机',
  ],
  cookingPreferences: [
    '尽量不要蒸鱼、蒸肉（蒸笼口径偏小且耗时较长）',
    '鱼虾肉禽优先采用平底不粘锅少油煎焖/滑炒、雪平锅微沸快煮、或电饭锅慢煲炖煮',
    '蒸笼仅用于快手蒸蛋、根茎小块（山药/南瓜/土豆）或蒸吐司布丁',
    '单眼电陶炉零抢锅，按先后顺序（→）顺畅出菜',
  ],
  flavorProfile: [
    '川杭清鲜少辣风味（南充保宁陈醋、老坛免辣酸萝卜、撇净红油的发酵豆瓣）',
    '偏爱杭州冬令时材（冬笋、乌塌菜、儿菜、杭白菜、鲜百合）',
    '早餐偏爱快手全麦法式吐司、蒸蛋与无糖豆浆/温奶羹，高蛋白稳撑至午间',
  ],
  memories: [],
  avoidIngredients: [],
  pantrySeasonings: [...DEFAULT_PANTRY_SEASONINGS],
  verificationPolicy: {
    required: true,
    allowedSources: ['xiaohongshu', 'youtube'],
    rules: [
      '所有新增、替换或推荐的菜品与做法，必须先联网核验真实的小红书（xiaohongshu.com/explore/...）或 YouTube（youtube.com/watch?v=... / youtu.be/...）食谱，严禁编造标题、作者或链接。',
      '严禁跨烹饪方式或跨锅具硬改（烤≠蒸≠煎≠电饭煲）：原食谱为烤箱/空气炸锅烘烤做法的，绝不允许直接改成蒸、煎或电饭煲；厨具不匹配时必须重新核验同锅具实测食谱或换菜。',
      '食材表 ingredients、详细烹饪步骤 steps（4–6步灶台级指引）与原食谱按人数换算后的比例必须100%一致，食材表未列出的配料禁止写入步骤。',
      '面向日常使用的成品化文案，严禁保留过程性、病史交代、版本修订日志或内部核对措辞。',
    ],
  },
};

const VERIFIED_RECIPE_URL_RE = /^https?:\/\/(((www|m)\.)?xiaohongshu\.com\/(explore|discovery\/item)\/[a-f0-9]{16,24}|((www|m)\.)?youtube\.com\/(watch\?([^#]*&)?v=|shorts\/)[A-Za-z0-9_-]{11}|youtu\.be\/[A-Za-z0-9_-]{11})/i;
const OVEN_NEGATIONS = ['免烤箱', '无烤箱', '不用烤箱', '不进烤箱', '免烤'];
const OVEN_KWS = ['烤箱', '烘烤', '空气炸锅', '烤吐司', '烤制'];
const PROCESS_BANNED_KWS = ['扁桃体', '全面切换', '已痊愈', '痊愈', '核正', '幽灵配料', '已修正原先', '不再误用', '近期适应症', '取消聚光筛选'];

function isValidVerifiedRecipeUrl(url) {
  return VERIFIED_RECIPE_URL_RE.test(String(url || '').trim());
}

function detectPlatform(url, explicitPlatform) {
  if (explicitPlatform === 'youtube' || explicitPlatform === 'xiaohongshu') return explicitPlatform;
  return /youtu\.?be/i.test(String(url || '')) ? 'youtube' : 'xiaohongshu';
}

function mergeListUpdate(currentList, fullList, toAdd, toRemove) {
  let list = Array.isArray(fullList)
    ? fullList.map((x) => String(x || '').trim()).filter(Boolean)
    : (Array.isArray(currentList) ? [...currentList] : []);
  if (toAdd !== undefined) {
    const adds = (Array.isArray(toAdd) ? toAdd : [toAdd]).map((x) => String(x || '').trim()).filter(Boolean);
    for (const item of adds) {
      if (!list.includes(item)) list.push(item);
    }
  }
  if (toRemove !== undefined) {
    const rems = (Array.isArray(toRemove) ? toRemove : [toRemove]).map((x) => String(x || '').trim()).filter(Boolean);
    list = list.filter((item) => !rems.some((r) => item === r || item.includes(r)));
  }
  return list;
}

function validateDishUpdate(targetMeal, args, dietaryProfile = null) {
  const incomingRef = (args.xhsRef && typeof args.xhsRef === 'object')
    ? args.xhsRef
    : ((args.sourceRef && typeof args.sourceRef === 'object') ? args.sourceRef : null);

  if (incomingRef) {
    if (!String(incomingRef.noteTitle || '').trim() || !String(incomingRef.author || '').trim()) {
      throw new Error('来源校验失败：xhsRef / sourceRef 必须包含 noteTitle 和 author');
    }
    if (!isValidVerifiedRecipeUrl(incomingRef.url)) {
      throw new Error('来源校验失败：url 必须是有效的小红书（xiaohongshu.com/explore/...）或 YouTube（youtube.com/watch?v=... / youtube.com/shorts/... / youtu.be/...）链接');
    }
  }

  const isReplacingDish = Boolean((args.name && args.name !== targetMeal.name) || (Array.isArray(args.ingredients) && Array.isArray(args.steps)));
  if (args.name && args.name !== targetMeal.name && !incomingRef) {
    throw new Error('换菜校验失败：更改菜名替换菜品时，必须先在小红书或 YouTube 联网核验真实食谱并传入 xhsRef（或 sourceRef）');
  }
  const effectiveRef = incomingRef || targetMeal.xhsRef || null;
  if (isReplacingDish && (!effectiveRef || !isValidVerifiedRecipeUrl(effectiveRef.url))) {
    throw new Error('来源校验失败：替换菜品必须附带已核验的小红书或 YouTube 链接');
  }

  const nextName = args.name || targetMeal.name || '';
  const nextVessel = args.vessel || targetMeal.vessel || '';
  const nextSubtitle = args.subtitle !== undefined ? args.subtitle : (targetMeal.subtitle || '');
  const nextCareTip = args.careTip !== undefined ? args.careTip : (targetMeal.careTip || '');
  const nextIngredients = Array.isArray(args.ingredients)
    ? args.ingredients
    : [...(targetMeal.ingredients || []), ...(args.addIngredient ? [args.addIngredient] : [])];
  const nextSteps = Array.isArray(args.steps)
    ? args.steps
    : [...(targetMeal.steps || []), ...(args.appendStep ? [args.appendStep] : [])];

  const ownedCookwareText = (dietaryProfile?.cookware || []).join(' ');
  const isHomeCookware = ['蒸笼', '蒸锅', '平底', '雪平锅', '电饭锅', '破壁'].some((k) => nextVessel.includes(k) || nextName.includes(k));
  if (isHomeCookware && effectiveRef) {
    let refText = `${effectiveRef.noteTitle || ''} ${effectiveRef.keyTip || ''}`;
    for (const neg of OVEN_NEGATIONS) refText = refText.replaceAll(neg, '');
    for (const kw of OVEN_KWS) {
      if (refText.includes(kw)) {
        throw new Error(`锅具校验失败：烤≠蒸≠煎≠电饭煲！当前家庭厨具菜品不能绑定含「${kw}」的烘烤类原食谱`);
      }
    }
  }
  let stepVesselText = `${nextVessel} ${nextSteps.join(' ')}`;
  for (const neg of OVEN_NEGATIONS) stepVesselText = stepVesselText.replaceAll(neg, '');
  for (const kw of ['烤箱', '空气炸锅']) {
    if (stepVesselText.includes(kw) && !ownedCookwareText.includes(kw)) {
      throw new Error(`锅具校验失败：当前锅具清单未配置「${kw}」。如需使用请先通过 updateDietaryProfile 的 addCookware 添加，或改用现有厨具并匹配对应食谱`);
    }
  }

  const hasEggs = nextIngredients.some((i) => i && i.name === '鸡蛋');
  if (!hasEggs) {
    const ingPreps = nextIngredients.map((i) => (i && i.prep) || '').join(' ');
    const checkEggText = `${nextSubtitle} ${nextCareTip} ${nextSteps.join(' ')} ${ingPreps}`;
    if (checkEggText.includes('蛋清')) {
      throw new Error('配料校验失败：食材表未列出「鸡蛋」，步骤或备料中不能出现「蛋清」');
    }
  }

  const textBlob = `${nextName} ${nextSubtitle} ${nextCareTip} ${nextSteps.join(' ')}`;
  for (const bw of PROCESS_BANNED_KWS) {
    if (textBlob.includes(bw)) {
      throw new Error(`文案校验失败：请使用成品化日常文案，不要出现过程性或内部词「${bw}」`);
    }
  }

  return incomingRef ? {
    noteTitle: String(incomingRef.noteTitle).trim(),
    author: String(incomingRef.author).trim(),
    likes: incomingRef.likes ? String(incomingRef.likes) : '',
    keyTip: String(incomingRef.keyTip || '').trim(),
    url: String(incomingRef.url).trim(),
    platform: detectPlatform(incomingRef.url, incomingRef.platform),
  } : null;
}

export function getMCPTools() {
  return [
    {
      name: 'getDietaryProfile',
      description: '读取佳佳家的饭用户的饮食条件、健康标准、厨具清单、口味偏好、所在城市、顶部简介及核验规则，并自动附带实时天气、温度预警、24节气与当季养身建议（weatherAndSeason）',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'getWeatherAndSeason',
      description: '读取当前城市（默认杭州）实时天气、7 天气温走势与骤降/冰点/温差/湿冷提醒、当前 24 节气及当季「以食养身」推荐食材与调整建议（换季调菜或推荐暖身餐前务必调用）',
      inputSchema: {
        type: 'object',
        properties: {
          forceRefresh: { type: 'boolean', description: '可选：是否尝试强制刷新天气缓存（服务端带 5 分钟冷却）' },
        },
      },
    },
    {
      name: 'getState',
      description: '读取当前完整饮食菜单、饮食档案、冰箱存货、用餐人数、饮食方向与自动汇总的采购清单（自动附带实时天气、温度预警与 24 节气养身建议 weatherAndSeason）',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'queryMeals',
      description: '按关键词、星期、餐次或饮食标签筛选查询当前21餐菜品详情（自动附带实时天气、温度预警与 24 节气养身建议 weatherAndSeason）',
      inputSchema: {
        type: 'object',
        properties: {
          keyword: { type: 'string', description: '按菜名/食材/做法关键词筛选' },
          dayKey: { type: 'string', enum: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] },
          slot: { type: 'string', enum: ['morning', 'noon', 'evening'] },
          indication: { type: 'string', description: '可选：按饮食方向 ID 筛选，如 anti_inflammatory、sleep、lowcarb' },
        },
      },
    },
    {
      name: 'getShoppingList',
      description: '导出按购买批次与菜场六大分区整理好的采购清单（含已购状态、库存抵扣与可直接发送的文本 text）',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'updateDietaryProfile',
      description: '完整编辑用户的全部个人信息与档案：标题/副标题、城市定位（只需 city 即可自动解析坐标）、健康目标、晚餐标准、锅具清单、做法偏好、口味偏好、长期记忆/特别要求、忌口/过敏原、常备调味、单炉模式及核验规则。列表字段支持全量覆盖，也支持 add*/remove* 增量增删以免误删已有内容。',
      inputSchema: {
        type: 'object',
        properties: {
          appName: { type: 'string', description: '可选：页面主标题（如「佳佳家的饭」）' },
          appSubtitle: { type: 'string', description: '可选：页面顶部副标题' },
          briefIntro: { type: 'string', description: '可选：更新首页顶部「本周饮食方向」简介文案（须成品化、简洁）' },
          location: {
            type: 'object',
            description: '可选：更新天气与时令所在城市（传 { city: "上海" } 即可自动解析经纬度，也可显式传 lat/lon）',
            properties: {
              city: { type: 'string' },
              lat: { type: 'number' },
              lon: { type: 'number' },
            },
          },
          singleBurnerMode: { type: 'boolean', description: '可选：是否启用单眼电陶炉防抢锅巡检（默认 true；多炉头可设为 false）' },
          healthGoal: { type: 'string' },
          dinnerStandard: { type: 'string' },
          cookware: { type: 'array', items: { type: 'string' }, description: '全量替换锅具清单' },
          addCookware: { type: 'array', items: { type: 'string' }, description: '增量新增锅具（如 ["空气炸锅"]）' },
          removeCookware: { type: 'array', items: { type: 'string' }, description: '增量移除锅具（按关键词匹配）' },
          cookingPreferences: { type: 'array', items: { type: 'string' } },
          addCookingPreferences: { type: 'array', items: { type: 'string' } },
          removeCookingPreferences: { type: 'array', items: { type: 'string' } },
          flavorProfile: { type: 'array', items: { type: 'string' } },
          addFlavorProfile: { type: 'array', items: { type: 'string' } },
          removeFlavorProfile: { type: 'array', items: { type: 'string' } },
          memories: { type: 'array', items: { type: 'string' }, description: '全量替换长期记忆与特别要求（如饮食习惯、家人情况、控油要求）' },
          addMemories: { type: 'array', items: { type: 'string' }, description: '增量新增一条或多条长期记忆' },
          removeMemories: { type: 'array', items: { type: 'string' }, description: '增量删除记忆' },
          avoidIngredients: { type: 'array', items: { type: 'string' }, description: '全量替换忌口/过敏原关键词（会自动巡检全部21餐并产生告警）' },
          addAvoidIngredients: { type: 'array', items: { type: 'string' } },
          removeAvoidIngredients: { type: 'array', items: { type: 'string' } },
          pantrySeasonings: { type: 'array', items: { type: 'string' }, description: '全量替换家庭常备调味自查清单' },
          addPantrySeasonings: { type: 'array', items: { type: 'string' } },
          removePantrySeasonings: { type: 'array', items: { type: 'string' } },
          verificationPolicy: { type: 'object' },
        },
      },
    },
    {
      name: 'upsertIndication',
      description: '新增或修改本周饮食方向胶囊、执行准则与禁忌关键词（如持续抗炎、安神助眠等），联动全局规则检查',
      inputSchema: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          label: { type: 'string' },
          shortDot: { type: 'string' },
          dotColor: { type: 'string' },
          mood: { type: 'string', enum: ['morning', 'noon', 'evening'] },
          active: { type: 'boolean' },
          guideline: { type: 'string' },
          forbiddenKeywords: { type: 'array', items: { type: 'string' } },
          briefIntro: { type: 'string', description: '可选：同步更新首页顶部简介' },
        },
        required: ['id'],
      },
    },
    {
      name: 'removeIndication',
      description: '移除指定的饮食方向/调理标签胶囊',
      inputSchema: {
        type: 'object',
        properties: { id: { type: 'string' } },
        required: ['id'],
      },
    },
    {
      name: 'upsertDish',
      description: '更新指定餐次的菜名、食材、步骤、抗炎贴士与联网核验来源（新增/换菜必须先在小红书或 YouTube 核验真实食谱并附 xhsRef/sourceRef；服务端强制校验来源 URL、烤≠蒸≠煎≠电饭煲、无幽灵蛋清及成品化文案）',
      inputSchema: {
        type: 'object',
        properties: {
          mealId: { type: 'string', description: '餐次 ID，如 mon-evening、sat-morning（也可用 dayKey + slot 定位）' },
          dayKey: { type: 'string', enum: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], description: '可选：与 slot 配合定位餐次（可替代 mealId）' },
          slot: { type: 'string', enum: ['morning', 'noon', 'evening'], description: '可选：与 dayKey 配合定位餐次' },
          name: { type: 'string' },
          calShort: { type: 'array', items: { type: 'string' }, description: '周历卡片简短菜名（1-2行，每行简短防断字）' },
          subtitle: { type: 'string', description: '餐次一句话简介（成品化生活文案，禁止过程/修改日志措辞）' },
          careTip: { type: 'string' },
          vessel: { type: 'string', description: '厨具与单炉先后顺序（如：电饭锅 + 雪平锅 → 平底不粘锅）' },
          prepHint: { type: 'string', description: '一句话备菜或火候要点提示' },
          ingredients: {
            type: 'array',
            description: '完整替换该餐食材列表（按2人基准量，须与 steps 份量100%一致）',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                qty: { type: 'number' },
                unit: { type: 'string' },
                prep: { type: 'string' },
              },
              required: ['name', 'qty', 'unit'],
            },
          },
          addIngredient: {
            type: 'object',
            description: '追加单项食材',
            properties: {
              name: { type: 'string' },
              qty: { type: 'number' },
              unit: { type: 'string' },
              prep: { type: 'string' },
            },
            required: ['name', 'qty', 'unit'],
          },
          steps: {
            type: 'array',
            items: { type: 'string' },
            description: '完整替换烹饪步骤（建议4-6步详细灶台级指引，含切配尺寸、腌料、火候与熟度判断）',
          },
          indications: {
            type: 'array',
            items: { type: 'string' },
            description: '可选：更新该餐对应的饮食方向标签 ID 列表，如 ["anti_inflammatory", "sleep"]',
          },
          appendStep: { type: 'string' },
          metaBadge: { type: 'string' },
          xhsRef: {
            type: 'object',
            description: '必填（新增/换菜时）：小红书（xiaohongshu.com/explore/...）或 YouTube（youtube.com/watch?v=... / youtu.be/...）真实核验来源，严禁编造，须匹配实际烹饪方式与锅具',
            properties: {
              noteTitle: { type: 'string' },
              author: { type: 'string' },
              likes: { type: 'string' },
              keyTip: { type: 'string' },
              url: { type: 'string' },
              platform: { type: 'string', enum: ['xiaohongshu', 'youtube'] },
            },
            required: ['noteTitle', 'author', 'url'],
          },
          sourceRef: {
            type: 'object',
            description: 'xhsRef 的兼容别名（支持小红书或 YouTube）',
            properties: {
              noteTitle: { type: 'string' },
              author: { type: 'string' },
              likes: { type: 'string' },
              keyTip: { type: 'string' },
              url: { type: 'string' },
              platform: { type: 'string', enum: ['xiaohongshu', 'youtube'] },
            },
            required: ['noteTitle', 'author', 'url'],
          },
        },
      },
    },
    {
      name: 'swapIngredient',
      description: '全局或指定某天某餐替换食材，自动联动更新菜名、做法步骤、抗炎贴士、六大采购种类与分日采购单',
      inputSchema: {
        type: 'object',
        properties: {
          from: { type: 'string', description: '原食材名称，如 海鲈鱼' },
          to: { type: 'string', description: '新食材名称，如 银鳕鱼' },
          dayKey: { type: 'string', description: '可选：限定星期 mon..sun' },
          slot: { type: 'string', description: '可选：morning | noon | evening' },
          cat: { type: 'string', enum: ['leafy', 'root', 'fungi', 'protein', 'dairy_soy', 'condiment'], description: '可选：指定新食材采购种类（留空则自动推断）' },
          perishability: { type: 'string', enum: ['high', 'medium', 'low'], description: '可选：指定新食材生鲜度（留空则自动推断）' },
          tip: { type: 'string', description: '可选：新食材挑菜与锁鲜贴士' },
        },
        required: ['from', 'to'],
      },
    },
    {
      name: 'upsertIngredientMeta',
      description: '新增或修正食材的菜场采购种类（六大分区）、生鲜度批次等级与挑菜锁鲜贴士',
      inputSchema: {
        type: 'object',
        properties: {
          name: { type: 'string', description: '食材名称' },
          cat: { type: 'string', enum: ['leafy', 'root', 'fungi', 'protein', 'dairy_soy', 'condiment'] },
          perishability: { type: 'string', enum: ['high', 'medium', 'low'] },
          tip: { type: 'string' },
        },
        required: ['name', 'cat'],
      },
    },
    {
      name: 'setServings',
      description: '调整用餐人数（1-8人），按比例缩放21餐食材用量并重算采购清单',
      inputSchema: {
        type: 'object',
        properties: { count: { type: 'integer', minimum: 1, maximum: 8 } },
        required: ['count'],
      },
    },
    {
      name: 'updateInventory',
      description: '新增、修改或删除家里冰箱现有存货（传 remove: true 可移除），自动重算采购清单',
      inputSchema: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          qty: { type: 'number' },
          delta: { type: 'number' },
          unit: { type: 'string' },
          note: { type: 'string' },
          remove: { type: 'boolean', description: '为 true 时移除该存货条目' },
        },
        required: ['name'],
      },
    },
    {
      name: 'replanProcurement',
      description: '切换一周采购频次（once=一次买齐 / twice=两次买 / thrice=三次买）并按新鲜度重排批次',
      inputSchema: {
        type: 'object',
        properties: { strategy: { type: 'string', enum: ['once', 'twice', 'thrice'] } },
        required: ['strategy'],
      },
    },
    {
      name: 'updateChecklist',
      description: '同步勾选或取消采购已购、存货核对、备菜食材与烹饪步骤进度（target: procurement | inventory | prep | steps | clear_procurement），实时推送至打开的页面',
      inputSchema: {
        type: 'object',
        properties: {
          target: { type: 'string', enum: ['procurement', 'inventory', 'prep', 'steps', 'clear_procurement'] },
          key: { type: 'string', description: '条目键名（procurement 传食材名或分批键如 杭白菜::b1；prep 传 mealId-ing-idx；steps 传 mealId-step-idx）' },
          keys: { type: 'array', items: { type: 'string' }, description: '可选：批量勾选多个键' },
          checked: { type: 'boolean' },
        },
        required: ['target'],
      },
    },
    {
      name: 'applyPatch',
      description: '原子事务批量执行多个图谱修改指令，返回 CascadeDiffReport',
      inputSchema: {
        type: 'object',
        properties: { operations: { type: 'array', items: { type: 'object' } } },
        required: ['operations'],
      },
    },
    {
      name: 'undo',
      description: '撤销最近一次菜单、饮食档案、存货、采购或勾选修改（支持最多30步撤销）',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'redo',
      description: '重做刚刚撤销的修改',
      inputSchema: { type: 'object', properties: {} },
    },
    {
      name: 'resetToDefault',
      description: '重置为默认基准菜单与初始冰箱存货状态',
      inputSchema: { type: 'object', properties: {} },
    },
  ];
}

const SHANGHAI_WEEKDAY_MAP = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

function getTodayDayIdxShanghai() {
  try {
    const wd = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Shanghai', weekday: 'short' }).format(new Date());
    if (Object.prototype.hasOwnProperty.call(SHANGHAI_WEEKDAY_MAP, wd)) return SHANGHAI_WEEKDAY_MAP[wd];
  } catch (_) {}
  return (new Date().getDay() + 6) % 7;
}

function getRotatedDayIndices(startIdx = getTodayDayIdxShanghai()) {
  const s = ((Number(startIdx) % 7) + 7) % 7;
  return Array.from({ length: 7 }, (_, i) => (s + i) % 7);
}

const DAY_META_CN = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

export class ServerDietGraphEngine {
  constructor({ snapshotPath, liveStatePath }) {
    this.snapshotPath = snapshotPath;
    this.liveStatePath = liveStatePath;
    this.undoStack = [];
    this.redoStack = [];
    this.lastCascadeReport = null;

    const snap = JSON.parse(fs.readFileSync(this.snapshotPath, 'utf8'));
    this.defaultState = this._clone(snap.state);
    if (!this.defaultState.dietaryProfile) this.defaultState.dietaryProfile = this._clone(DEFAULT_DIETARY_PROFILE);
    this.state = this._loadInitialState();
    if (!this.state.dietaryProfile) this.state.dietaryProfile = this._clone(DEFAULT_DIETARY_PROFILE);
    this._lastStartDayIdx = getTodayDayIdxShanghai();
    this.derived = this.computeDerivedGraph(this.state, this._lastStartDayIdx);
  }

  _ensureDerivedFresh() {
    const todayIdx = getTodayDayIdxShanghai();
    if (this._lastStartDayIdx !== todayIdx) {
      this._lastStartDayIdx = todayIdx;
      this.derived = this.computeDerivedGraph(this.state, todayIdx);
    }
  }

  getDietaryProfile() {
    return {
      briefIntro: this.state.briefIntro,
      dietaryProfile: this._clone(this.state.dietaryProfile || DEFAULT_DIETARY_PROFILE),
      indications: this._clone(this.state.indications || []),
    };
  }

  getShoppingList() {
    this._ensureDerivedFresh();
    const der = this.derived;
    const servLabel = { 1: '单人份', 2: '双人份', 3: '三人份', 4: '四人份' }[this.state.servings] || `${this.state.servings}人份`;
    const lines = [`【佳佳家的饭 · ${servLabel}采购清单】`];
    der.batches.forEach((b) => {
      lines.push(`\n■ ${b.title}（${b.items.length}项）`);
      b.categories.forEach((cat) => {
        lines.push(`  ${cat.icon} ${cat.title}：`);
        cat.items.forEach((it) => {
          const status = it.checked ? '[已买] ' : '';
          const deduct = it.invQty > 0 ? `（共需${it.totalQty}${it.unit}，家里已有${it.invQty}${it.unit}）` : '';
          lines.push(`    - ${status}${it.name}：${it.netQty}${it.unit}${deduct}`);
        });
      });
    });
    const pantryList = Array.isArray(this.state.dietaryProfile?.pantrySeasonings) && this.state.dietaryProfile.pantrySeasonings.length > 0
      ? this.state.dietaryProfile.pantrySeasonings
      : DEFAULT_PANTRY_SEASONINGS;
    lines.push(`\n■ 家里常备调味自查：${pantryList.join('、')}`);
    return {
      servings: this.state.servings,
      strategy: this.state.procurementStrategy,
      totalBuyItems: der.totalBuyItems,
      checkedBuyItems: der.checkedBuyItems,
      coveredByInventory: der.coveredByInventory,
      batches: der.batches,
      text: lines.join('\n'),
    };
  }

  _clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  _loadInitialState() {
    if (this.liveStatePath && fs.existsSync(this.liveStatePath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(this.liveStatePath, 'utf8'));
        if (parsed && Array.isArray(parsed.days) && parsed.days.length === 7) {
          return { ...this._clone(this.defaultState), ...parsed };
        }
      } catch (err) {
        console.warn('[engine] Failed to parse live-state.json, falling back to snapshot:', err.message);
      }
    }
    return this._clone(this.defaultState);
  }

  _persist() {
    if (!this.liveStatePath) return;
    fs.mkdirSync(path.dirname(this.liveStatePath), { recursive: true });
    const tmp = this.liveStatePath + '.tmp.' + process.pid;
    fs.writeFileSync(tmp, JSON.stringify(this.state, null, 2), 'utf8');
    fs.renameSync(tmp, this.liveStatePath);
  }

  _pushUndo() {
    this.undoStack.push(this._clone(this.state));
    if (this.undoStack.length > 30) this.undoStack.shift();
    this.redoStack = [];
  }

  getMCPTools() {
    return getMCPTools();
  }

  getState() {
    this._ensureDerivedFresh();
    return { state: this._clone(this.state), derived: this._clone(this.derived) };
  }

  query(filter = {}) {
    const res = [];
    const kw = String(filter.keyword || '').trim().toLowerCase();
    this.state.days.forEach((d) => {
      if (filter.dayKey && d.dayKey !== filter.dayKey) return;
      d.meals.forEach((m) => {
        if (filter.slot && m.slot !== filter.slot) return;
        if (filter.indication && !(m.indications || []).includes(filter.indication)) return;
        if (kw) {
          const hay = [
            m.name || '',
            m.subtitle || '',
            m.careTip || '',
            ...(m.steps || []),
            ...(m.ingredients || []).map((i) => i.name || ''),
          ].join(' ').toLowerCase();
          if (!hay.includes(kw)) return;
        }
        res.push({ dayKey: d.dayKey, dayCn: d.dayCn, ...m });
      });
    });
    return res;
  }

  computeDerivedGraph(st, startDayIdx = getTodayDayIdxShanghai()) {
    const ratio = (st.servings || 2) / (st.baseServings || 2);
    const aggMap = new Map();
    const warnings = [];
    let totalMeals = 0;
    let singleBurnerSafeCount = 0;

    const safeIndications = Array.isArray(st.indications) ? st.indications : [];
    const safeCheckedProc = st.checkedProcurement || {};
    const customCatalog = st.customCatalog || {};
    const dp = st.dietaryProfile || {};
    const isSingleBurner = dp.singleBurnerMode !== false;
    const activeInds = safeIndications.filter((x) => x && x.active);
    const forbiddenList = activeInds.flatMap((x) =>
      (x.forbiddenKeywords || []).map((kw) => ({ kw, indLabel: x.label })),
    );
    (Array.isArray(dp.avoidIngredients) ? dp.avoidIngredients : []).forEach((kw) => {
      if (kw) forbiddenList.push({ kw, indLabel: '忌口/过敏原' });
    });

    const dayOrder = getRotatedDayIndices(startDayIdx);
    const labelDay = (pos) => st.days[dayOrder[pos]]?.dayCn || DAY_META_CN[dayOrder[pos]];

    dayOrder.forEach((dIdx, dayPos) => {
      const day = st.days[dIdx];
      if (!day) return;
      day.meals.forEach((meal) => {
        totalMeals++;
        const v = meal.vessel || '';
        const hasConflict = isSingleBurner && (v.includes('特氟龙') || v.includes('平底')) && v.includes('雪平锅') && v.includes('同时');
        if (!hasConflict) singleBurnerSafeCount++;

        const fullText = [meal.name, meal.subtitle, ...(meal.steps || [])].join(' ');
        forbiddenList.forEach(({ kw, indLabel }) => {
          if (kw && fullText.includes(kw)) {
            warnings.push({ mealId: meal.id, dayCn: day.dayCn, mealName: meal.name, keyword: kw, indLabel });
          }
        });

        (meal.ingredients || []).forEach((ing) => {
          const scaledQty = Math.round(ing.qty * ratio * 10) / 10;
          if (!aggMap.has(ing.name)) {
            const meta = inferIngredientMeta(ing.name, customCatalog);
            aggMap.set(ing.name, {
              name: ing.name,
              totalQty: 0,
              unit: ing.unit || 'g',
              cat: meta.cat,
              perishability: meta.perishability,
              tip: meta.tip,
              firstDayIdx: dIdx,
              firstDayPos: dayPos,
              usedInMeals: [],
            });
          }
          const entry = aggMap.get(ing.name);
          entry.totalQty = Math.round((entry.totalQty + scaledQty) * 10) / 10;
          if (dayPos < entry.firstDayPos) {
            entry.firstDayPos = dayPos;
            entry.firstDayIdx = dIdx;
          }
          entry.usedInMeals.push({
            mealId: meal.id,
            dayIdx: dIdx,
            dayPos,
            dayCn: day.dayCn,
            slot: meal.slot,
            qty: scaledQty,
            shortName: (meal.calShort && meal.calShort[0]) || meal.name,
          });
        });
      });
    });

    const invMap = new Map();
    (st.inventory || []).forEach((item) => invMap.set(item.name, item));

    const strategy = st.procurementStrategy || 'twice';
    const batchDefs = strategy === 'once'
      ? [{ key: 'b1', title: `${labelDay(0)} · 一次买齐`, badge: '', posRange: [0, 6], dayRange: [0, 6] }]
      : strategy === 'thrice'
        ? [
            { key: 'b1', title: `${labelDay(0)} · 第一批（耐放食材 + ${labelDay(0)}${labelDay(1)}鲜菜）`, badge: '', posRange: [0, 1], dayRange: [0, 1] },
            { key: 'b2', title: `${labelDay(2)} · 第二批（${labelDay(2)}至${labelDay(4)}鲜蔬水产）`, badge: '', posRange: [2, 4], dayRange: [2, 4] },
            { key: 'b3', title: `${labelDay(5)} · 第三批（${labelDay(5)}${labelDay(6)}新鲜食材）`, badge: '', posRange: [5, 6], dayRange: [5, 6] },
          ]
        : [
            { key: 'b1', title: `${labelDay(0)} · 主采购（耐放食材 + ${labelDay(0)}至${labelDay(2)}生鲜）`, badge: '', posRange: [0, 2], dayRange: [0, 2] },
            { key: 'b2', title: `${labelDay(3)} · 周中补鲜（${labelDay(3)}至${labelDay(6)}鲜蔬水产豆腐）`, badge: '', posRange: [3, 6], dayRange: [3, 6] },
          ];

    const batches = batchDefs.map((b) => ({ ...b, items: [], categories: [] }));
    const allIngredientsList = [];
    const coveredByInventory = [];
    const partialInventoryMap = new Map();
    let totalBuyItems = 0;
    let checkedBuyItems = 0;

    aggMap.forEach((entry) => {
      const inv = invMap.get(entry.name);
      const invQty = inv ? Number(inv.qty || 0) : 0;
      const netQty = Math.max(0, Math.round((entry.totalQty - invQty) * 10) / 10);
      const baseRecord = {
        ...entry,
        invQty,
        netQty,
        invId: inv ? inv.id : null,
        checkKey: entry.name,
        checked: !!safeCheckedProc[entry.name],
      };
      allIngredientsList.push(baseRecord);

      if (netQty <= 0) {
        coveredByInventory.push(baseRecord);
        return;
      }
      if (invQty > 0) partialInventoryMap.set(entry.name, netQty);

      if (strategy !== 'once' && entry.perishability === 'high' && invQty === 0) {
        const grouped = new Map();
        entry.usedInMeals.forEach((u) => {
          let bIdx = batchDefs.findIndex((b) => u.dayPos >= b.posRange[0] && u.dayPos <= b.posRange[1]);
          if (bIdx < 0) bIdx = 0;
          if (!grouped.has(bIdx)) grouped.set(bIdx, []);
          grouped.get(bIdx).push(u);
        });
        if (grouped.size > 1) {
          Array.from(grouped.entries()).sort((a, b) => a[0] - b[0]).forEach(([bIdx, meals]) => {
            const subQty = Math.round(meals.reduce((s, u) => s + Number(u.qty || 0), 0) * 10) / 10;
            const checkKey = `${entry.name}::${batchDefs[bIdx].key}`;
            const checked = !!safeCheckedProc[checkKey];
            totalBuyItems++;
            if (checked) checkedBuyItems++;
            batches[bIdx].items.push({
              ...entry,
              totalQty: subQty,
              netQty: subQty,
              invQty: 0,
              invId: null,
              isSplit: true,
              usedInMeals: meals,
              checkKey,
              checked,
            });
          });
          return;
        }
      }

      let cumQty = 0;
      let firstUncoveredPos = entry.firstDayPos;
      if (invQty > 0) {
        for (const u of entry.usedInMeals) {
          cumQty = Math.round((cumQty + Number(u.qty || 0)) * 10) / 10;
          if (cumQty > invQty) {
            firstUncoveredPos = u.dayPos;
            break;
          }
        }
      }

      let targetBatchIdx = 0;
      if (strategy === 'twice') {
        if (firstUncoveredPos >= 3 && (entry.perishability !== 'low' || invQty > 0 || entry.name === '鸡蛋' || entry.name === '白萝卜')) {
          targetBatchIdx = 1;
        }
      } else if (strategy === 'thrice') {
        if (entry.perishability === 'low' && invQty === 0) {
          targetBatchIdx = 0;
        } else if (firstUncoveredPos >= 5) {
          targetBatchIdx = 2;
        } else if (firstUncoveredPos >= 2) {
          targetBatchIdx = 1;
        }
      }

      const pushedForInv = invQty > 0 && strategy !== 'once' && targetBatchIdx > 0 && entry.usedInMeals.some((u) => u.dayPos < batchDefs[targetBatchIdx].posRange[0]);
      const displayMeals = pushedForInv
        ? entry.usedInMeals.filter((u) => u.dayPos >= batchDefs[targetBatchIdx].posRange[0])
        : entry.usedInMeals;

      totalBuyItems++;
      if (baseRecord.checked) checkedBuyItems++;
      batches[targetBatchIdx].items.push({
        ...baseRecord,
        pushedForInv,
        usedInMeals: displayMeals.length > 0 ? displayMeals : entry.usedInMeals,
      });
    });

    batches.forEach((b) => {
      b.badge = `${b.items.length} 项`;
      const catMap = new Map();
      MARKET_CATEGORIES.forEach((c) => catMap.set(c.key, { ...c, items: [] }));
      b.items.forEach((it) => {
        const group = catMap.get(it.cat) || catMap.get('root');
        group.items.push(it);
      });
      b.categories = Array.from(catMap.values()).filter((g) => g.items.length > 0);
    });

    allIngredientsList.sort((a, b) => b.usedInMeals.length - a.usedInMeals.length);

    return {
      ratio,
      totalMeals,
      singleBurnerSafeCount,
      warnings,
      allIngredientsList,
      coveredByInventory,
      partialInventoryCount: partialInventoryMap.size,
      batches,
      totalBuyItems,
      checkedBuyItems,
    };
  }

  _buildDiffReport(beforeDerived, afterDerived, summaryLines) {
    const beforeBuy = new Map();
    beforeDerived.batches.forEach((b) => b.items.forEach((it) => beforeBuy.set(it.name, { netQty: it.netQty, unit: it.unit, batch: b.title, cat: it.cat })));
    const afterBuy = new Map();
    afterDerived.batches.forEach((b) => b.items.forEach((it) => afterBuy.set(it.name, { netQty: it.netQty, unit: it.unit, batch: b.title, cat: it.cat })));

    const procChanges = [];
    afterBuy.forEach((v, k) => {
      if (!beforeBuy.has(k)) {
        procChanges.push(`+ 新增采购「${k}」${v.netQty}${v.unit}`);
      } else {
        const old = beforeBuy.get(k);
        if (old.netQty !== v.netQty) {
          procChanges.push(`~ 调整「${k}」净购量：${old.netQty}${v.unit} → ${v.netQty}${v.unit}`);
        } else if (old.batch !== v.batch) {
          procChanges.push(`⇄ 迁移「${k}」至 ${v.batch.split(' · ')[0]}`);
        } else if (old.cat !== v.cat) {
          procChanges.push(`🏷 改类「${k}」：${old.cat} → ${v.cat}`);
        }
      }
    });
    beforeBuy.forEach((v, k) => {
      if (!afterBuy.has(k)) {
        procChanges.push(`− 移除采购「${k}」（已不再使用或库存充足）`);
      }
    });

    return {
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      version: this.state.version,
      summary: summaryLines,
      procurementChanges: procChanges,
      warningCount: afterDerived.warnings.length,
    };
  }

  applyPatch(operations) {
    if (!Array.isArray(operations) || operations.length === 0) {
      return { ok: false, error: 'operations 必须为非空数组' };
    }
    const beforeState = this._clone(this.state);
    const beforeDerived = this.computeDerivedGraph(beforeState);
    const summaryLines = [];

    try {
      this._pushUndo();
      for (const op of operations) {
        const type = op.tool || op.type || op.action;
        const args = op.args || op.params || op;
        const msg = this._execSingleOp(type, args);
        if (msg) summaryLines.push(msg);
      }
      this.state.version = (this.state.version || 1) + 1;
      const afterDerived = this.computeDerivedGraph(this.state);
      this.derived = afterDerived;
      this.lastCascadeReport = this._buildDiffReport(beforeDerived, afterDerived, summaryLines);
      this._persist();
      return { ok: true, cascadeReport: this.lastCascadeReport, stateVersion: this.state.version };
    } catch (err) {
      this.state = beforeState;
      this.undoStack.pop();
      return { ok: false, error: err.message || String(err) };
    }
  }

  _execSingleOp(type, args = {}) {
    switch (type) {
      case 'setServings': {
        const raw = Number(args.count ?? args.servings ?? 2);
        const count = Number.isFinite(raw) ? Math.max(1, Math.min(8, Math.round(raw))) : 2;
        this.state.servings = count;
        return `用餐人数调整为 ${count} 人份，已按比例更新 21 餐用量与采购清单`;
      }
      case 'replanProcurement': {
        const strat = ['once', 'twice', 'thrice'].includes(args.strategy) ? args.strategy : 'twice';
        this.state.procurementStrategy = strat;
        const mapName = { once: '一次买齐', twice: '两次买', thrice: '三次买' };
        return `采购频次已切换为「${mapName[strat]}」，已按新鲜度重排采购批次`;
      }
      case 'updateInventory': {
        const name = String(args.name || '').trim();
        if (!name) throw new Error('updateInventory 缺少 name');
        const idx = this.state.inventory.findIndex((x) => x.name === name);
        if (args.remove === true) {
          if (idx === -1) throw new Error(`未找到存货「${name}」`);
          this.state.inventory.splice(idx, 1);
          return `已移除家里存货「${name}」，采购清单已同步更新`;
        }
        const existing = idx >= 0 ? this.state.inventory[idx] : null;
        const delta = args.delta !== undefined ? Number(args.delta) : null;
        if (existing) {
          existing.qty = delta !== null ? Math.max(0, Math.round((existing.qty + delta) * 10) / 10) : Math.max(0, Number(args.qty !== undefined ? args.qty : existing.qty));
          if (args.unit) existing.unit = args.unit;
          if (args.note) existing.note = args.note;
          return `已更新家里存货「${name}」至 ${existing.qty}${existing.unit}，采购清单已同步更新`;
        }
        const qty = Math.max(0, Number(args.qty !== undefined ? args.qty : (delta || 0)));
        const unit = args.unit || 'g';
        this.state.inventory.push({
          id: 'inv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name,
          qty,
          unit,
          note: args.note || '家中现有存货',
        });
        return `已新增家里存货「${name}」${qty}${unit}，采购清单已同步更新`;
      }
      case 'updateDietaryProfile': {
        if (!this.state.dietaryProfile) this.state.dietaryProfile = this._clone(DEFAULT_DIETARY_PROFILE);
        const dp = this.state.dietaryProfile;
        if (typeof args.appName === 'string' && args.appName.trim()) dp.appName = args.appName.trim();
        if (typeof args.appSubtitle === 'string' && args.appSubtitle.trim()) dp.appSubtitle = args.appSubtitle.trim();
        if (typeof args.healthGoal === 'string' && args.healthGoal.trim()) dp.healthGoal = args.healthGoal.trim();
        if (typeof args.dinnerStandard === 'string' && args.dinnerStandard.trim()) dp.dinnerStandard = args.dinnerStandard.trim();
        if (typeof args.singleBurnerMode === 'boolean') dp.singleBurnerMode = args.singleBurnerMode;

        if (args.cookware !== undefined || args.addCookware !== undefined || args.removeCookware !== undefined) {
          dp.cookware = mergeListUpdate(dp.cookware, args.cookware, args.addCookware, args.removeCookware);
        }
        if (args.cookingPreferences !== undefined || args.addCookingPreferences !== undefined || args.removeCookingPreferences !== undefined) {
          dp.cookingPreferences = mergeListUpdate(dp.cookingPreferences, args.cookingPreferences, args.addCookingPreferences, args.removeCookingPreferences);
        }
        if (args.flavorProfile !== undefined || args.addFlavorProfile !== undefined || args.removeFlavorProfile !== undefined) {
          dp.flavorProfile = mergeListUpdate(dp.flavorProfile, args.flavorProfile, args.addFlavorProfile, args.removeFlavorProfile);
        }
        if (args.memories !== undefined || args.addMemories !== undefined || args.removeMemories !== undefined) {
          dp.memories = mergeListUpdate(dp.memories, args.memories, args.addMemories, args.removeMemories);
        }
        if (args.avoidIngredients !== undefined || args.addAvoidIngredients !== undefined || args.removeAvoidIngredients !== undefined) {
          dp.avoidIngredients = mergeListUpdate(dp.avoidIngredients, args.avoidIngredients, args.addAvoidIngredients, args.removeAvoidIngredients);
        }
        if (args.pantrySeasonings !== undefined || args.addPantrySeasonings !== undefined || args.removePantrySeasonings !== undefined) {
          dp.pantrySeasonings = mergeListUpdate(dp.pantrySeasonings || DEFAULT_PANTRY_SEASONINGS, args.pantrySeasonings, args.addPantrySeasonings, args.removePantrySeasonings);
        }
        if (args.verificationPolicy && typeof args.verificationPolicy === 'object') {
          dp.verificationPolicy = { ...(dp.verificationPolicy || {}), ...args.verificationPolicy };
        }
        if (typeof args.briefIntro === 'string' && args.briefIntro.trim()) {
          this.state.briefIntro = args.briefIntro.trim();
        }
        if (args.location && typeof args.location === 'object') {
          const city = String(args.location.city || '').trim();
          const lat = Number(args.location.lat);
          const lon = Number(args.location.lon);
          if (city && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
            dp.location = { city, lat: Math.round(lat * 10000) / 10000, lon: Math.round(lon * 10000) / 10000 };
          } else if (city) {
            dp.location = { ...(dp.location || {}), city };
          }
        }
        return '已更新饮食档案、偏好与记忆要求，网页已实时同步';
      }
      case 'updateChecklist': {
        const target = args.target;
        const checked = args.checked !== undefined ? Boolean(args.checked) : true;
        const keys = Array.isArray(args.keys) ? args.keys : (args.key ? [args.key] : (args.name ? [args.name] : []));
        if (target === 'clear_procurement') {
          this.state.checkedProcurement = {};
          this.state.checklistUpdatedAt = Date.now();
          return '已清空采购已购勾选';
        }
        const mapByTarget = {
          procurement: 'checkedProcurement',
          inventory: 'checkedInventory',
          prep: 'checkedPrepIngs',
          steps: 'checkedSteps',
        };
        const field = mapByTarget[target];
        if (!field) throw new Error(`无效 target: ${target}`);
        if (!this.state[field]) this.state[field] = {};
        if (!keys.length) throw new Error('updateChecklist 缺少 key 或 keys');
        keys.forEach((k) => { this.state[field][String(k)] = checked; });
        this.state.checklistUpdatedAt = Date.now();
        return `已${checked ? '勾选' : '取消勾选'} ${keys.length} 项（${target}），网页已实时同步`;
      }
      case 'upsertIngredientMeta': {
        const name = String(args.name || '').trim();
        if (!name) throw new Error('upsertIngredientMeta 缺少 name');
        if (!VALID_CATS.has(args.cat)) throw new Error(`无效采购种类 cat: ${args.cat}`);
        if (!this.state.customCatalog) this.state.customCatalog = {};
        const inferred = inferIngredientMeta(name);
        this.state.customCatalog[name] = {
          cat: args.cat,
          perishability: VALID_PERISH.has(args.perishability) ? args.perishability : inferred.perishability,
          tip: args.tip || inferred.tip,
        };
        return `已更新食材「${name}」的采购种类为 ${args.cat}（生鲜度 ${this.state.customCatalog[name].perishability}）`;
      }
      case 'swapIngredient': {
        const fromName = String(args.from || '').trim();
        const toName = String(args.to || '').trim();
        if (!fromName || !toName) throw new Error('swapIngredient 需要 from 和 to');
        let hitMeals = 0;
        this.state.days.forEach((day) => {
          if (args.dayKey && day.dayKey !== args.dayKey) return;
          day.meals.forEach((meal) => {
            if (args.mealId && meal.id !== args.mealId) return;
            if (args.slot && meal.slot !== args.slot) return;
            let touched = false;
            meal.ingredients.forEach((ing) => {
              if (ing.name === fromName) {
                ing.name = toName;
                if (args.newQty) ing.qty = Number(args.newQty);
                if (args.newUnit) ing.unit = args.newUnit;
                touched = true;
              }
            });
            if (touched) {
              hitMeals++;
              const re = new RegExp(fromName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
              meal.name = meal.name.replace(re, toName);
              meal.subtitle = meal.subtitle.replace(re, toName);
              meal.careTip = meal.careTip.replace(re, toName);
              meal.calShort = meal.calShort.map((s) => s.replace(re, toName));
              meal.steps = meal.steps.map((s) => s.replace(re, toName));
            }
          });
        });
        if (hitMeals === 0) throw new Error(`未在目标范围找到食材「${fromName}」`);
        if (args.cat || args.perishability || args.tip) {
          if (!this.state.customCatalog) this.state.customCatalog = {};
          const inferred = inferIngredientMeta(toName, this.state.customCatalog);
          this.state.customCatalog[toName] = {
            cat: VALID_CATS.has(args.cat) ? args.cat : inferred.cat,
            perishability: VALID_PERISH.has(args.perishability) ? args.perishability : inferred.perishability,
            tip: args.tip || inferred.tip,
          };
        }
        return `将「${fromName}」全局/定向替换为「${toName}」（联动更新 ${hitMeals} 餐菜名、步骤与采购单）`;
      }
      case 'upsertDish':
      case 'updateRecipe': {
        const mealId = args.mealId;
        let targetMeal = null;
        for (const day of this.state.days) {
          const found = day.meals.find((m) => m.id === mealId || (args.dayKey === day.dayKey && args.slot === m.slot));
          if (found) { targetMeal = found; break; }
        }
        if (!targetMeal) throw new Error(`未找到餐次 ${mealId || (args.dayKey + '-' + args.slot)}`);
        const normalizedRef = validateDishUpdate(targetMeal, args, this.state.dietaryProfile);
        if (args.name) targetMeal.name = args.name;
        if (args.calShort) targetMeal.calShort = args.calShort;
        if (args.subtitle !== undefined) targetMeal.subtitle = args.subtitle;
        if (args.careTip !== undefined) targetMeal.careTip = args.careTip;
        if (args.vessel) targetMeal.vessel = args.vessel;
        if (args.prepHint !== undefined) targetMeal.prepHint = args.prepHint;
        if (Array.isArray(args.ingredients)) targetMeal.ingredients = args.ingredients;
        if (Array.isArray(args.steps)) targetMeal.steps = args.steps;
        if (Array.isArray(args.indications)) targetMeal.indications = args.indications;
        if (args.appendStep) targetMeal.steps.push(args.appendStep);
        if (args.addIngredient) targetMeal.ingredients.push(args.addIngredient);
        if (args.metaBadge) targetMeal.metaBadge = args.metaBadge;
        if (normalizedRef) targetMeal.xhsRef = normalizedRef;
        return `已更新餐次「${targetMeal.name}」的食谱与做法，关联采购清单已重算`;
      }
      case 'upsertIndication': {
        const { briefIntro, ...indFields } = args;
        const id = indFields.id || ('ind-' + Date.now());
        const existing = this.state.indications.find((x) => x.id === id);
        if (existing) {
          Object.assign(existing, { ...indFields, id });
        } else {
          this.state.indications.push({
            id,
            active: indFields.active !== false,
            label: indFields.label || '新增饮食方向',
            shortDot: indFields.shortDot || '定制',
            dotColor: indFields.dotColor || '#2F6F5E',
            mood: indFields.mood || 'noon',
            guideline: indFields.guideline || '已按个人需求定制饮食准则。',
            forbiddenKeywords: Array.isArray(indFields.forbiddenKeywords) ? indFields.forbiddenKeywords : [],
          });
        }
        if (typeof briefIntro === 'string' && briefIntro.trim()) this.state.briefIntro = briefIntro.trim();
        return `已更新饮食方向「${indFields.label || id}」，顶部简介与规则检查已同步`;
      }
      case 'toggleIndication': {
        const ind = this.state.indications.find((x) => x.id === args.id);
        if (!ind) throw new Error(`未找到适应症 ${args.id}`);
        ind.active = args.active !== undefined ? !!args.active : !ind.active;
        return `已${ind.active ? '启用' : '关闭'}适应症「${ind.label}」`;
      }
      case 'removeIndication': {
        const idx = this.state.indications.findIndex((x) => x.id === args.id);
        if (idx === -1) throw new Error(`未找到适应症 ${args.id}`);
        const [removed] = this.state.indications.splice(idx, 1);
        return `已移除适应症「${removed.label}」`;
      }
      default:
        throw new Error(`未知操作类型: ${type}`);
    }
  }

  undo() {
    if (!this.undoStack.length) return { ok: false, error: '没有可撤销的历史记录' };
    this.redoStack.push(this._clone(this.state));
    this.state = this.undoStack.pop();
    this.derived = this.computeDerivedGraph(this.state);
    this.lastCascadeReport = {
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      version: this.state.version,
      summary: ['↩ 已撤销上一步变更并回滚全局图谱'],
      procurementChanges: [],
      warningCount: this.derived.warnings.length,
    };
    this._persist();
    return { ok: true, stateVersion: this.state.version };
  }

  redo() {
    if (!this.redoStack.length) return { ok: false, error: '没有可重做的记录' };
    this.undoStack.push(this._clone(this.state));
    this.state = this.redoStack.pop();
    this.derived = this.computeDerivedGraph(this.state);
    this.lastCascadeReport = {
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      version: this.state.version,
      summary: ['↪ 已重做变更并恢复全局图谱'],
      procurementChanges: [],
      warningCount: this.derived.warnings.length,
    };
    this._persist();
    return { ok: true, stateVersion: this.state.version };
  }

  resetToDefault() {
    this._pushUndo();
    this.state = this._clone(this.defaultState);
    this.derived = this.computeDerivedGraph(this.state);
    this.lastCascadeReport = {
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour12: false }),
      version: 1,
      summary: ['🔄 已恢复「佳佳家的饭」默认菜单与存货'],
      procurementChanges: [],
      warningCount: this.derived.warnings.length,
    };
    this._persist();
    return { ok: true, stateVersion: this.state.version };
  }
}
