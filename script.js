(() => {
  const card = document.getElementById("card");
  if (!card) return;

  const quoteEl = document.getElementById("quote");

  const seedPool = [
    { style: "哲学", text: "你以为在找答案，其实是在选择问题。" },
    { style: "哲学", text: "意义不是被发现的，是被承担的。" },
    { style: "哲学", text: "慢一点，才能听见内心的噪音从哪来。" },
    { style: "哲学", text: "你无法控制风，但可以调整帆。" },
    { style: "哲学", text: "真相往往不刺耳，刺耳的是自我解释。" },

    { style: "毒舌", text: "别把犹豫当深思，你只是在拖延。" },
    { style: "毒舌", text: "你不是没时间，你是没把它放在优先级里。" },
    { style: "毒舌", text: "灵感不是等来的，是你先动手才配有的。" },
    { style: "毒舌", text: "别再优化不存在的细节，先做出一个能用的。" },
    { style: "毒舌", text: "你想要的不是完美，你想要的是不被评价。" },

    { style: "幽默", text: "今天的计划很完美，唯一的问题是我在场。" },
    { style: "幽默", text: "灵感来了：先喝口水，假装自己在思考。" },
    { style: "幽默", text: "我不焦虑，我只是脑子开了 47 个标签页。" },
    { style: "幽默", text: "把难题拆小一点，小到它不好意思再吓你。" },
    { style: "幽默", text: "如果卡住了，就先写一句‘TODO：变聪明’。" },

    { style: "极简", text: "删掉一半。" },
    { style: "极简", text: "先做，再说。" },
    { style: "极简", text: "换个角度。" },
    { style: "极简", text: "只做一件事。" },
    { style: "极简", text: "从第一步开始。" },
  ];

  const makeInspirationPool = (target = 10000) => {
    const styles = /** @type {const} */ (["哲学", "毒舌", "幽默", "极简"]);

    const dict = {
      哲学: {
        a: ["你", "我", "我们", "此刻", "所谓答案", "恐惧", "自由", "选择", "沉默", "时间"],
        b: ["不是终点", "不是借口", "不是奖励", "只是镜子", "是一种承担", "是一种练习", "是一种方向"],
        c: ["而是起点", "也可能是陷阱", "但你仍要走", "所以要诚实", "所以要温柔", "所以要清醒"],
        t: [
          "{a}{b}，{c}。",
          "当你开始{v}，你就已经在改变。",
          "把{n}说清楚，比把{n}说大更重要。",
          "你无法控制{n2}，但可以选择你的{n3}。",
        ],
        v: ["倾听", "命名", "承认", "放下", "前进", "暂停", "选择"],
        n: ["问题", "欲望", "边界", "代价", "意义"],
        n2: ["风", "他人的眼光", "过去", "结果"],
        n3: ["姿态", "步伐", "方向", "回应"],
      },
      毒舌: {
        a: ["别", "别再", "别总", "先", "就"],
        b: ["犹豫", "纠结", "自我感动", "优化细节", "找借口", "等完美", "空想"],
        c: ["当成努力", "当成深思", "当成准备", "当成安全感"],
        t: [
          "{a}把{b}{c}。",
          "你不是没灵感，你是没动手。",
          "如果你连{n}都不敢交付，就别谈{n2}。",
          "少一点{n3}，多一点{n4}。",
        ],
        n: ["草稿", "第一版", "可用版本"],
        n2: ["惊艳", "高级", "天才"],
        n3: ["幻想", "担心", "比较"],
        n4: ["提交", "验证", "迭代", "完成"],
      },
      幽默: {
        a: ["灵感", "计划", "自律", "效率", "专注"],
        b: ["来了", "很满", "在线", "掉线", "被我关了"],
        t: [
          "{a}{b}：请先喝口水，假装自己在思考。",
          "如果卡住了，先把它写成‘{todo}’。",
          "我不是拖延，我是在做情绪{n}。",
          "把难题拆小一点，小到它不好意思继续吓你。",
        ],
        todo: ["TODO：变聪明", "TODO：把锅甩给未来的我", "TODO：先跑起来再说"],
        n: ["管理", "收纳", "保鲜"],
      },
      极简: {
        t: [
          "删掉一半。",
          "先做，再说。",
          "换个角度。",
          "只做一件事。",
          "从第一步开始。",
          "停一下。",
          "就现在。",
          "写下来。",
          "做最小可行。",
          "让它更简单。",
        ],
      },
    };

    const format = (tpl, map) =>
      tpl.replace(/\{(\w+)\}/g, (_, k) => {
        const v = map[k];
        if (Array.isArray(v)) return v[(Math.random() * v.length) | 0];
        return v ?? "";
      });

    const pool = [];
    const seen = new Set();

    for (const it of seedPool) {
      const key = `${it.style}::${it.text}`;
      if (!seen.has(key)) {
        seen.add(key);
        pool.push(it);
      }
    }

    // 生成：四种风格轮转填充，尽量去重直到达到 target
    let guard = 0;
    while (pool.length < target && guard < target * 40) {
      guard++;
      const style = styles[pool.length % styles.length];
      const d = dict[style];
      const tpl = d.t[(Math.random() * d.t.length) | 0];
      const text = format(tpl, d).replace(/\s+/g, " ").trim();
      const key = `${style}::${text}`;
      if (text.length < 2) continue;
      if (seen.has(key)) continue;
      seen.add(key);
      pool.push({ style, text });
    }

    // 兜底：如果某些环境下组合空间不足，允许少量重复填满
    while (pool.length < target) {
      const it = seedPool[pool.length % seedPool.length];
      pool.push(it);
    }

    return pool;
  };

  const inspirationPool = makeInspirationPool(10000);

  const pickRandom = (arr) => arr[(Math.random() * arr.length) | 0];
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  // 正面渐变已固定在 CSS 中（不再随机），避免每次刷新/生成“丑配色”

  const updateQuote = () => {
    if (!quoteEl) return;
    const item = pickRandom(inspirationPool);
    quoteEl.textContent = `“${item.text}”`;
  };

  // 全息投影：光斑位置 + 轻微 3D 倾斜
  const isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  const tiltMax = isCoarsePointer ? 4 : 7; // deg
  const sheenStrength = isCoarsePointer ? 0.35 : 0.55; // position ease

  let raf = 0;
  let latest = null;

  const applyHolo = () => {
    raf = 0;
    if (!latest) return;

    const { x, y } = latest;
    const mx = `${Math.round(x * 100)}%`;
    const my = `${Math.round(y * 100)}%`;
    card.style.setProperty("--mx", mx);
    card.style.setProperty("--my", my);

    const dx = (x - 0.5) * 2;
    const dy = (y - 0.5) * 2;
    const tiltY = dx * tiltMax;
    const tiltX = -dy * tiltMax;
    card.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
  };

  const onPointerMove = (ev) => {
    if (!ev) return;
    const rect = card.getBoundingClientRect();
    const cx = ev.clientX;
    const cy = ev.clientY;
    if (cx == null || cy == null) return;

    const x = clamp((cx - rect.left) / rect.width, 0, 1);
    const y = clamp((cy - rect.top) / rect.height, 0, 1);

    // 轻微“跟随”：把瞬时位置做一点缓动，避免抖动
    if (!latest) {
      latest = { x, y };
    } else {
      latest = {
        x: latest.x + (x - latest.x) * sheenStrength,
        y: latest.y + (y - latest.y) * sheenStrength,
      };
    }

    if (!raf) raf = requestAnimationFrame(applyHolo);
  };

  const resetHolo = () => {
    latest = null;
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "45%");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  };

  const toggle = () => {
    const willFlipToBack = !card.classList.contains("is-flipped");
    card.classList.toggle("is-flipped");
    if (willFlipToBack) {
      updateQuote();
      clearTimeout(autoFlipTimer);
      autoFlipTimer = setTimeout(() => {
        card.classList.remove("is-flipped");
      }, 3000);
    } else {
      clearTimeout(autoFlipTimer);
    }
  };

  let autoFlipTimer = 0;

  card.addEventListener("click", toggle);
  card.addEventListener("pointermove", onPointerMove);
  card.addEventListener("pointerenter", onPointerMove);
  card.addEventListener("pointerleave", resetHolo);

  card.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      toggle();
    }
  });

  resetHolo();
})();

