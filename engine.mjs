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
  '低脂芝士片':   { cat: 'dairy_soy', perishability: 'low',    tip: '选高钙低钠奶酪片，夹入法式吐司水汽焖融顺滑补钙' },
  '鲜蓝莓':       { cat: 'root',      perishability: 'medium', tip: '挑果粉完整饱满的蓝莓，吃前再洗防变软' },
  '淡味动物黄油': { cat: 'dairy_soy', perishability: 'low',    tip: '动物发酵淡味黄油，每次切5g小薄片低温增香' },
  '乌塌菜':       { cat: 'leafy',     perishability: 'high',   tip: '江南冬令塌棵菜，霜打后味甜，优先前两天软焖吃完' },
  '杭白菜':       { cat: 'leafy',     perishability: 'high',   tip: '挑菜帮洁白脆嫩的小株杭白菜，厨房纸包裹竖放冷藏锁鲜' },
  '霜打菠菜':     { cat: 'leafy',     perishability: 'high',   tip: '挑矮脚红根冬菠菜，富含镁元素，烹前速焯20秒去草酸' },
  '春菜':         { cat: 'leafy',     perishability: 'high',   tip: '挑叶片翠绿无黄边的嫩春菜，富含天然莴苣素晚间安神助眠' },
  '杭州香芹':     { cat: 'leafy',     perishability: 'medium', tip: '挑细杆翠绿杭州本芹，折弯即断少老筋，清香脆嫩' },
  '荷兰豆':       { cat: 'leafy',     perishability: 'high',   tip: '挑扁平翠绿嫩荚，下锅前撕净两侧老筋软焖易咽' },
  '西兰花':       { cat: 'root',      perishability: 'medium', tip: '挑花球紧实深绿的西兰花，剪小朵软焯去硬梗' },
  '胡萝卜':       { cat: 'root',      perishability: 'low',    tip: '挑表皮光滑中等粗细胡萝卜，富含抗炎抗氧化β-胡萝卜素' },
  '老南瓜':       { cat: 'root',      perishability: 'low',    tip: '挑橙红厚肉粉糯老南瓜，清蒸或打温奶浓羹香甜绵密低 GI' },
  '白萝卜':       { cat: 'root',      perishability: 'low',    tip: '挑沉甸甸水分足的白萝卜，炖水波蛋汤或做清汤暖锅底' },
  '铁棍山药':     { cat: 'root',      perishability: 'low',    tip: '挑须毛浓密表皮带紫斑的温县铁棍山药，粉糯慢碳养胃' },
  '冬笋净肉':     { cat: 'root',      perishability: 'medium', tip: '买剥好鲜冬笋或带壳冬笋，冷水加少许盐一次焯透装盒泡清水冷藏' },
  '儿菜':         { cat: 'root',      perishability: 'low',    tip: '杭州冬令娃娃菜芽，挑芽苞紧实翠绿的，削去外筋切薄片软焖回甘' },
  '熟红番茄':     { cat: 'root',      perishability: 'medium', tip: '挑蒂头舒展捏着微软的沙瓤红番茄，划十字烫去外皮熬浓汁' },
  '彩椒':         { cat: 'root',      perishability: 'medium', tip: '红黄甜彩椒各半颗，切小丁软炒增甜不辣嗓' },
  '兰州鲜百合':   { cat: 'fungi',     perishability: 'medium', tip: '挑瓣大洁白无黑斑的甜百合，清心润肺安神，冷藏保鲜袋装好' },
  '鲜香菇':       { cat: 'fungi',     perishability: 'medium', tip: '挑菌盖厚实卷边的鲜香菇，吊清汤与扒杭白菜提鲜' },
  '白玉菇':       { cat: 'fungi',     perishability: 'medium', tip: '菌柄洁白通透，滑嫩易嚼，适合煲番茄牛肉与清鸡汤' },
  '口蘑':         { cat: 'fungi',     perishability: 'high',   tip: '挑菌盖洁白未开伞的鲜口蘑，黄油水汽微焖鲜汁丰盈' },
  '干黑木耳':     { cat: 'fungi',     perishability: 'low',    tip: '选肉厚小碗耳，温水泡发至绵软切细丝入菜' },
  '去皮鸡琵琶腿': { cat: 'protein',   perishability: 'high',   tip: '厨房剪沿骨3秒剥去整张鸡皮减少一半油脂，肉质滑嫩富含色氨酸' },
  '海鲈鱼':       { cat: 'protein',   perishability: 'high',   tip: '请摊主去鳞鳃内脏黑膜并切适口块，富含抗炎Omega-3，平底锅10分钟煎焖' },
  '免浆黑鱼片':   { cat: 'protein',   perishability: 'high',   tip: '盒装冷鲜无刺乌鱼片，雪平锅微泡余温浸熟滑嫩高蛋白，免蒸省时' },
  '鲜虾仁':       { cat: 'protein',   perishability: 'high',   tip: '买鲜活基围虾现剥或冷鲜大青虾仁，挑净虾线按200g分装冷冻/冷藏' },
  '牛里脊':       { cat: 'protein',   perishability: 'medium', tip: '挑无筋膜嫩牛里脊或吊龙，逆纹薄切裹少许淀粉锁水滑嫩不塞牙' },
  '猪里脊':       { cat: 'protein',   perishability: 'medium', tip: '纯瘦猪里脊，一部分切细丝蛋清上浆，一部分剁细末烧内酯豆腐' },
  '冷冻瘦肉片':   { cat: 'protein',   perishability: 'low',    tip: '冰箱冷冻室现有黑盒装瘦肉片，随取随煲冬笋百叶与周日刷刷锅' },
  '老豆腐':       { cat: 'dairy_soy', perishability: 'medium', tip: '北豆腐切薄块慢炖吸饱乌塌菜清甜汤汁' },
  '内酯嫩豆腐':   { cat: 'dairy_soy', perishability: 'high',   tip: '盒装绢豆腐入口即化，优质低脂植物蛋白与大豆异黄酮抗炎' },
  '杭州软百叶':   { cat: 'dairy_soy', perishability: 'medium', tip: '挑薄软湿润的杭州鲜百叶（千张），打小松结或切细丝慢煲至绵柔' },
  '黄豆':         { cat: 'dairy_soy', perishability: 'low',    tip: '非转基因干黄豆，供破壁豆浆机一键打细腻温豆浆' },
  '藜麦杂粮米':   { cat: 'condiment', perishability: 'low',    tip: '三色藜麦与糙米大米混配，低GI抗炎全谷物，电饭锅软煮易消化' },
  '南充保宁陈醋': { cat: 'condiment', perishability: 'low',    tip: '四川南充四大名醋之一，麦曲醇香柔和，调低糖鱼香与清鲜蘸碟灵魂' },
  '老坛免辣酸萝卜':{ cat: 'condiment', perishability: 'low',   tip: '选川东免辣老坛泡萝卜，切薄片熬清鲜微酸鱼汤生津开胃' },
  '大红袍红油豆瓣':{ cat: 'condiment', perishability: 'low',   tip: '仅挑底部1/3小勺发酵酱体、彻底撇净红油，免辣提酱香' },
  '无盐干虾皮':   { cat: 'condiment', perishability: 'low',    tip: '选淡干无盐虾皮，清汤与蒸水蛋天然吊鲜利器' },
  '鲜柠檬':       { cat: 'condiment', perishability: 'low',    tip: '取鲜柠檬汁去腥软化鸡腿排肉质，清香解腻' },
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

export function getMCPTools() {
  return [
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
      name: 'updateInventory',
      description: '新增或修改冰箱现有存货，自动抵扣采购清单净购分量',
      inputSchema: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          qty: { type: 'number' },
          delta: { type: 'number' },
          unit: { type: 'string' },
        },
        required: ['name'],
      },
    },
    {
      name: 'replanProcurement',
      description: '切换一周采购频次策略并按保鲜度重排批次',
      inputSchema: {
        type: 'object',
        properties: { strategy: { type: 'string', enum: ['once', 'twice', 'thrice'] } },
        required: ['strategy'],
      },
    },
    {
      name: 'setServings',
      description: '调整用餐人数（1-8人），按比例缩放21餐食材用量并重算净采购量',
      inputSchema: {
        type: 'object',
        properties: { count: { type: 'integer', minimum: 1, maximum: 8 } },
        required: ['count'],
      },
    },
    {
      name: 'upsertDish',
      description: '更新指定餐次的菜名、食材、步骤、抗炎贴士与小红书求证来源（所有新增/改菜须先经小红书真实笔记核验并附 xhsRef；原帖烹饪方式与锅具必须与菜品一致，严禁将烤箱/烘烤/空气炸锅做法改为蒸或煎，且 ingredients 份量须与 steps 严格闭合）',
      inputSchema: {
        type: 'object',
        properties: {
          mealId: { type: 'string' },
          name: { type: 'string' },
          careTip: { type: 'string' },
          appendStep: { type: 'string' },
          metaBadge: { type: 'string' },
          xhsRef: {
            type: 'object',
            description: '必填（新增/换菜时）：小红书真实笔记求证来源，严禁编造；须匹配菜品实际烹饪方式与锅具（烤≠蒸≠煎≠电饭煲，禁止把烘烤/烤箱/空气炸锅原帖改成蒸或煎）',
            properties: {
              noteTitle: { type: 'string' },
              author: { type: 'string' },
              likes: { type: 'string' },
              keyTip: { type: 'string' },
              url: { type: 'string' },
            },
            required: ['noteTitle', 'author', 'url'],
          },
        },
        required: ['mealId'],
      },
    },
    {
      name: 'upsertIndication',
      description: '新增或修改近期适应症需求（如持续抗炎、安神助眠等）并联动全局规则巡检',
      inputSchema: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          label: { type: 'string' },
          active: { type: 'boolean' },
          guideline: { type: 'string' },
        },
        required: ['id'],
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
      name: 'applyPatch',
      description: '原子事务批量执行多个图谱修改指令，返回 CascadeDiffReport',
      inputSchema: {
        type: 'object',
        properties: { operations: { type: 'array', items: { type: 'object' } } },
        required: ['operations'],
      },
    },
  ];
}

export class ServerDietGraphEngine {
  constructor({ snapshotPath, liveStatePath }) {
    this.snapshotPath = snapshotPath;
    this.liveStatePath = liveStatePath;
    this.undoStack = [];
    this.redoStack = [];
    this.lastCascadeReport = null;

    const snap = JSON.parse(fs.readFileSync(this.snapshotPath, 'utf8'));
    this.defaultState = this._clone(snap.state);
    this.state = this._loadInitialState();
    this.derived = this.computeDerivedGraph(this.state);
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
    return { state: this._clone(this.state), derived: this._clone(this.derived) };
  }

  query(filter = {}) {
    const res = [];
    this.state.days.forEach((d) => {
      if (filter.dayKey && d.dayKey !== filter.dayKey) return;
      d.meals.forEach((m) => {
        if (filter.slot && m.slot !== filter.slot) return;
        if (filter.indication && !(m.indications || []).includes(filter.indication)) return;
        res.push({ dayKey: d.dayKey, dayCn: d.dayCn, ...m });
      });
    });
    return res;
  }

  computeDerivedGraph(st) {
    const ratio = (st.servings || 2) / (st.baseServings || 2);
    const aggMap = new Map();
    const warnings = [];
    let totalMeals = 0;
    let singleBurnerSafeCount = 0;

    const safeIndications = Array.isArray(st.indications) ? st.indications : [];
    const safeCheckedProc = st.checkedProcurement || {};
    const customCatalog = st.customCatalog || {};
    const activeInds = safeIndications.filter((x) => x && x.active);
    const forbiddenList = activeInds.flatMap((x) =>
      (x.forbiddenKeywords || []).map((kw) => ({ kw, indLabel: x.label })),
    );

    st.days.forEach((day, dIdx) => {
      day.meals.forEach((meal) => {
        totalMeals++;
        const v = meal.vessel || '';
        const hasConflict = v.includes('特氟龙') && v.includes('雪平锅') && v.includes('同时');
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
              usedInMeals: [],
            });
          }
          const entry = aggMap.get(ing.name);
          entry.totalQty = Math.round((entry.totalQty + scaledQty) * 10) / 10;
          if (dIdx < entry.firstDayIdx) entry.firstDayIdx = dIdx;
          entry.usedInMeals.push({
            mealId: meal.id,
            dayCn: day.dayCn,
            slot: meal.slot,
            shortName: (meal.calShort && meal.calShort[0]) || meal.name,
          });
        });
      });
    });

    const invMap = new Map();
    (st.inventory || []).forEach((item) => invMap.set(item.name, item));

    const strategy = st.procurementStrategy || 'twice';
    const batchDefs = strategy === 'once'
      ? [{ key: 'b1', title: '周一 · 全周一次集中买齐', badge: '1次买齐 · 附锁鲜指引', dayRange: [0, 6] }]
      : strategy === 'thrice'
        ? [
            { key: 'b1', title: '周一 · 主采购（周一周二鲜菜 + 耐放基底）', badge: '第1批 · 约52%', dayRange: [0, 1] },
            { key: 'b2', title: '周三 · 补鲜（周三至周五鲜蔬水产）', badge: '第2批 · 约28%', dayRange: [2, 4] },
            { key: 'b3', title: '周六 · 周末极鲜补货（周六周日鲜材）', badge: '第3批 · 约20%', dayRange: [5, 6] },
          ]
        : [
            { key: 'b1', title: '周一 · 主采购（耐放基底 + 周一至周三鲜材）', badge: '第1批 · 约78%', dayRange: [0, 2] },
            { key: 'b2', title: '周四 · 轻补鲜（周四至周日鲜蔬水产豆腐）', badge: '第2批 · 约22%', dayRange: [3, 6] },
          ];

    const batches = batchDefs.map((b) => ({ ...b, items: [], categories: [] }));
    const allIngredientsList = [];
    const coveredByInventory = [];
    let totalBuyItems = 0;
    let checkedBuyItems = 0;

    aggMap.forEach((entry) => {
      const inv = invMap.get(entry.name);
      const invQty = inv ? Number(inv.qty || 0) : 0;
      const netQty = Math.max(0, Math.round((entry.totalQty - invQty) * 10) / 10);
      const record = {
        ...entry,
        invQty,
        netQty,
        invId: inv ? inv.id : null,
        checked: !!safeCheckedProc[entry.name],
      };
      allIngredientsList.push(record);

      if (netQty <= 0) {
        coveredByInventory.push(record);
        return;
      }

      totalBuyItems++;
      if (record.checked) checkedBuyItems++;

      let targetBatchIdx = 0;
      if (strategy === 'twice') {
        if (entry.firstDayIdx >= 3 && entry.perishability !== 'low') {
          targetBatchIdx = 1;
        } else if (entry.firstDayIdx >= 3 && (entry.name === '鸡蛋' || entry.name === '白萝卜')) {
          targetBatchIdx = 1;
        } else if (invQty > 0 && ['去皮鸡琵琶腿', '鸡蛋', '白萝卜'].includes(entry.name)) {
          targetBatchIdx = 1;
        }
      } else if (strategy === 'thrice') {
        if (entry.perishability === 'low' && invQty === 0) {
          targetBatchIdx = 0;
        } else if (entry.firstDayIdx >= 5) {
          targetBatchIdx = 2;
        } else if (entry.firstDayIdx >= 2) {
          targetBatchIdx = 1;
        }
      }
      batches[targetBatchIdx].items.push(record);
    });

    batches.forEach((b) => {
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
        return `用餐人数调整为 ${count} 人份，已按比例重算 21 餐用量与净采购分量`;
      }
      case 'replanProcurement': {
        const strat = ['once', 'twice', 'thrice'].includes(args.strategy) ? args.strategy : 'twice';
        this.state.procurementStrategy = strat;
        const mapName = { once: '1次集中买齐', twice: '2次保鲜采购', thrice: '3次极鲜采购' };
        return `采购策略切换为「${mapName[strat]}」，已按食材生鲜度重新编排采购批次`;
      }
      case 'updateInventory': {
        const name = String(args.name || '').trim();
        if (!name) throw new Error('updateInventory 缺少 name');
        const existing = this.state.inventory.find((x) => x.name === name);
        const delta = args.delta !== undefined ? Number(args.delta) : null;
        if (existing) {
          existing.qty = delta !== null ? Math.max(0, Math.round((existing.qty + delta) * 10) / 10) : Math.max(0, Number(args.qty || 0));
          if (args.note) existing.note = args.note;
          return `更新冰箱存货「${name}」至 ${existing.qty}${existing.unit}，自动重算净采购差额`;
        }
        const qty = Math.max(0, Number(args.qty !== undefined ? args.qty : (delta || 0)));
        const unit = args.unit || 'g';
        this.state.inventory.push({
          id: 'inv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
          name,
          qty,
          unit,
          note: args.note || 'MCP 新增冰箱存货抵扣',
        });
        return `新增冰箱存货「${name}」${qty}${unit}，已自动从采购单抵扣`;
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
        if (args.name) targetMeal.name = args.name;
        if (args.calShort) targetMeal.calShort = args.calShort;
        if (args.subtitle) targetMeal.subtitle = args.subtitle;
        if (args.careTip) targetMeal.careTip = args.careTip;
        if (args.vessel) targetMeal.vessel = args.vessel;
        if (args.prepHint) targetMeal.prepHint = args.prepHint;
        if (Array.isArray(args.ingredients)) targetMeal.ingredients = args.ingredients;
        if (Array.isArray(args.steps)) targetMeal.steps = args.steps;
        if (args.appendStep) targetMeal.steps.push(args.appendStep);
        if (args.addIngredient) targetMeal.ingredients.push(args.addIngredient);
        if (args.metaBadge) targetMeal.metaBadge = args.metaBadge;
        if (args.xhsRef && typeof args.xhsRef === 'object') targetMeal.xhsRef = args.xhsRef;
        return `已更新餐次「${targetMeal.name}」的食谱与做法，关联采购清单已重算`;
      }
      case 'upsertIndication': {
        const id = args.id || ('ind-' + Date.now());
        const existing = this.state.indications.find((x) => x.id === id);
        if (existing) {
          Object.assign(existing, args);
        } else {
          this.state.indications.push({
            id,
            active: args.active !== false,
            label: args.label || '新增调理需求',
            shortDot: args.shortDot || '定制',
            dotColor: args.dotColor || '#2F6F5E',
            mood: args.mood || 'noon',
            guideline: args.guideline || '已按最新个人需求定制饮食准则。',
            forbiddenKeywords: args.forbiddenKeywords || [],
          });
        }
        if (args.briefIntro) this.state.briefIntro = args.briefIntro;
        return `已更新适应症与调理需求「${args.label || id}」，顶部简介与全局巡检已联动`;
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
      summary: ['🔄 已恢复「佳佳家饮食推荐」小红书核验基准图谱'],
      procurementChanges: [],
      warningCount: this.derived.warnings.length,
    };
    this._persist();
    return { ok: true, stateVersion: this.state.version };
  }
}
