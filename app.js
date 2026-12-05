(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IG = 'https://www.instagram.com/wordraxlab/';

  /* ------------------------------------------------------------------ data */
  const META = {"janissary":{"w":288,"h":219,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"roman":{"w":288,"h":223,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":5,"ms":150},"hit":{"n":6,"ms":150}}},"viking":{"w":297,"h":217,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"english":{"w":302,"h":217,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"mongol":{"w":285,"h":217,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"samurai":{"w":276,"h":216,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"arab":{"w":295,"h":218,"anim":{"idle":{"n":3,"ms":300},"attack":{"n":6,"ms":150},"victory":{"n":6,"ms":150},"hit":{"n":6,"ms":150}}},"african":{"w":205,"h":208,"anim":{"idle":{"n":2,"ms":400},"attack":{"n":6,"ms":250},"victory":{"n":2,"ms":250},"hit":{"n":6,"ms":120}}}};

  const CHARS = [
    { id: 'janissary', name: 'Yeniçeri', title: 'Osmanlı Öncüsü', origin: 'Osmanlı İmparatorluğu', color: '#E53935', quote: '"Fear none, defend the realm!"', arena: 'throne_room' },
    { id: 'roman', name: 'Lejyoner', title: 'Centurion Lejyoner', origin: 'Roma İmparatorluğu', color: '#E0407F', quote: '"Veni, vidi, vici!"', arena: 'colosseum' },
    { id: 'viking', name: 'Viking', title: 'Kuzeyli Berserker', origin: 'İskandinavya', color: '#29A3E6', quote: '"Victory or Valhalla!"', arena: 'pirate_ship' },
    { id: 'english', name: 'Şövalye', title: 'Haçlı Şövalye', origin: 'İngiltere Krallığı', color: '#A86BE0', quote: '"By faith and sharp steel!"', arena: 'village' },
    { id: 'mongol', name: 'Moğol', title: 'Bozkır Atlı Okçusu', origin: 'Moğol İmparatorluğu', color: '#F58A1F', quote: '"The open sky knows no master!"', arena: 'warcamp' },
    { id: 'samurai', name: 'Samuray', title: 'Gölge Ronin', origin: 'Feodal Japonya', color: '#1FB5A3', quote: '"Death before dishonor!"', arena: 'forest' },
    { id: 'arab', name: 'Muhafız', title: 'Çöl Kılıç Muhafızı', origin: 'Arap Halifeliği', color: '#D4AF37', quote: '"As swift as the desert storm!"', arena: 'olympus' },
    { id: 'african', name: 'Zulu Şefi', title: 'Mızraklı Savaşçı', origin: 'Afrika Krallıkları', color: '#F0602D', quote: '"The lion never bows!"', arena: 'colosseum' },
  ];
  const byId = Object.fromEntries(CHARS.map(c => [c.id, c]));

  const LEAGUES = [
    { n: 1, name: 'AMATÖR', elo: '0 – 199', arena: 'Büyülü Orman', img: 'forest', color: '#B8B8B8' },
    { n: 2, name: 'ÇAYLAK', elo: '200 – 499', arena: 'Savaşçı Köyü', img: 'village', color: '#38A6FF' },
    { n: 3, name: 'BRONZ', elo: '500 – 999', arena: 'Savaş Kampı', img: 'warcamp', color: '#E08A4B' },
    { n: 4, name: 'GÜMÜŞ', elo: '1000 – 1799', arena: 'Korsan Gemisi', img: 'pirate_ship', color: '#D7E1F5' },
    { n: 5, name: 'ALTIN', elo: '1800 – 2499', arena: 'Büyük Kolezyum', img: 'colosseum', color: '#FFD54A' },
    { n: 6, name: 'ELMAS', elo: '2500 – 3199', arena: 'Taht Salonu', img: 'throne_room', color: '#00E5FF' },
    { n: 7, name: 'PRO', elo: '3200+', arena: 'Zeus Zirvesi', img: 'olympus', color: '#C77DFF' },
  ];

  const QUESTIONS = [
    { cat: 'VOCABULARY', t: 'Synonym of "brave"?', o: ['Timid', 'Courageous', 'Lazy', 'Polite'], a: 1 },
    { cat: 'VOCABULARY', t: 'Opposite of "ancient"?', o: ['Modern', 'Old', 'Huge', 'Rare'], a: 0 },
    { cat: 'VOCABULARY', t: '"Exhausted" means…', o: ['Very tired', 'Very happy', 'Very hungry', 'Very angry'], a: 0 },
    { cat: 'GRAMMAR', t: 'She ___ to school every day.', o: ['go', 'goes', 'going', 'gone'], a: 1 },
    { cat: 'GRAMMAR', t: 'I have lived here ___ 2019.', o: ['for', 'since', 'from', 'at'], a: 1 },
    { cat: 'GRAMMAR', t: 'If it rains, we ___ at home.', o: ['stayed', 'will stay', 'would stay', 'staying'], a: 1 },
    { cat: 'IDIOMS', t: '"Break the ice" means…', o: ['Start a chat', 'Freeze water', 'Cancel plans', 'Win a game'], a: 0 },
    { cat: 'IDIOMS', t: '"A piece of cake" means…', o: ['Very easy', 'A dessert', 'Very small', 'A gift'], a: 0 },
    { cat: 'PHRASAL VERBS', t: '"Give up" means…', o: ['Stop trying', 'Give a gift', 'Stand up', 'Look up'], a: 0 },
    { cat: 'PHRASAL VERBS', t: '"Look after" means…', o: ['Search for', 'Take care of', 'Follow', 'Admire'], a: 1 },
    { cat: 'SPELLING', t: 'Which one is spelled correctly?', o: ['Recieve', 'Receive', 'Receeve', 'Riceive'], a: 1 },
    { cat: 'SPELLING', t: 'Which one is spelled correctly?', o: ['Definately', 'Definitely', 'Definitly', 'Defenitely'], a: 1 },
  ];

  /* ------------------------------------------------------------- sprites */
  // One rAF loop drives every .spr element: background strip stepping.
  const sprites = new Set();
  function setSprite(el, id, anim, opts = {}) {
    const m = META[id], a = m.anim[anim];
    el.dataset.c = id; el.dataset.a = anim;
    el.style.backgroundImage = `url(assets/sprites/${id}_${anim}.png)`;
    el.style.backgroundSize = `${a.n * 100}% 100%`;
    el.style.aspectRatio = `${m.w} / ${m.h}`;
    el._t0 = performance.now(); el._once = !!opts.once; el._then = opts.then;
    sprites.add(el);
    draw(el, el._t0);
  }
  function draw(el, now) {
    const a = META[el.dataset.c].anim[el.dataset.a];
    let f = Math.floor((now - el._t0) / a.ms);
    if (el._once && f >= a.n) {
      const then = el._then; el._once = false; el._then = null;
      if (then) { then(); return; }
      f = a.n - 1;
    }
    if (REDUCED) f = 0;
    f = el._once ? Math.min(f, a.n - 1) : f % a.n;
    const x = a.n > 1 ? (f / (a.n - 1)) * 100 : 0;
    if (el._fx !== x) { el.style.backgroundPosition = `${x}% 0`; el._fx = x; }
  }
  // play an anim once, then return to idle
  const playOnce = (el, anim, then) => setSprite(el, el.dataset.c, anim, { once: true, then: () => { setSprite(el, el.dataset.c, 'idle'); then && then(); } });
  (function loop(now) { sprites.forEach(el => el.isConnected ? draw(el, now) : sprites.delete(el)); requestAnimationFrame(loop); })(performance.now());
  document.querySelectorAll('.spr[data-c]').forEach(el => setSprite(el, el.dataset.c, el.dataset.a || 'idle'));

  /* ------------------------------------------------------------- sound */
  let soundOn = false, ac = null;
  const sndBtn = $('#sound');
  sndBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    sndBtn.setAttribute('aria-pressed', soundOn);
    sndBtn.textContent = soundOn ? '🔊 Ses açık' : '🔇 Ses kapalı';
    if (soundOn && !ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (soundOn) blip([660, 880], .08);
  });
  function blip(freqs, dur = .07, type = 'square', vol = .05) {
    if (!soundOn || !ac) return;
    freqs.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * dur;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur);
    });
  }
  const SFX = {
    select: () => blip([1200], .05), correct: () => blip([659, 784, 1046, 1318], .07),
    wrong: () => blip([220, 160], .12, 'sawtooth', .04), tick: () => blip([1000], .03, 'square', .025),
    hit: () => blip([180, 120, 90], .06, 'sawtooth', .06), win: () => blip([523, 659, 784, 1046, 1318], .1), lose: () => blip([392, 330, 262, 196], .15),
  };

  /* ------------------------------------------------------------- nav */
  const burger = $('.nav__burger'), links = $('.nav__links');
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

  /* ------------------------------------------------------------- hero loop */
  (function hero() {
    const A = $('.hero__a'), B = $('.hero__b'), hpB = $('#heroHpB'), ok = $('#heroOk'), pop = $('#heroPop');
    let hp = 100;
    const cycle = () => {
      ok.classList.add('on');
      setTimeout(() => {
        A.classList.add('lunge');
        playOnce(A, 'attack', () => A.classList.remove('lunge'));
        setTimeout(() => {
          hp = Math.max(0, hp - 34); hpB.style.width = hp + '%';
          B.classList.remove('shake'); void B.offsetWidth; B.classList.add('shake');
          pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
          playOnce(B, 'hit');
        }, 350);
      }, 500);
      setTimeout(() => {
        ok.classList.remove('on');
        if (hp <= 0) { playOnce(A, 'victory'); setTimeout(() => { hp = 100; hpB.style.width = '100%'; }, 1200); }
      }, 2200);
    };
    if (!REDUCED) { setTimeout(cycle, 900); setInterval(cycle, 3600); }
  })();

  /* ------------------------------------------------------------- roster */
  (function roster() {
    const grid = $('#rosterGrid'), spr = $('#scSpr'), bg = $('#scBg'), sc = $('#showcase');
    let cur = 'janissary', anim = 'idle';
    const moveBtns = [...document.querySelectorAll('.showcase__moves button')];
    CHARS.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `<button class="rcard" role="option" aria-selected="false" style="--c:${c.color}"><div class="spr"></div><span><b>${c.name}</b><small>${c.origin}</small></span></button>`;
      const btn = li.firstChild;
      setSprite(btn.querySelector('.spr'), c.id, 'idle');
      btn.addEventListener('click', () => select(c.id));
      btn.addEventListener('mouseenter', () => setSprite(btn.querySelector('.spr'), c.id, 'attack'));
      btn.addEventListener('mouseleave', () => setSprite(btn.querySelector('.spr'), c.id, 'idle'));
      grid.appendChild(li);
    });
    function setAnim(a) {
      anim = a; moveBtns.forEach(b => b.classList.toggle('on', b.dataset.anim === a));
      setSprite(spr, cur, a);
    }
    function select(id) {
      cur = id; const c = byId[id];
      grid.querySelectorAll('.rcard').forEach((b, i) => b.setAttribute('aria-selected', CHARS[i].id === id));
      bg.style.backgroundImage = `url(assets/arenas/${c.arena}.png)`;
      sc.style.setProperty('--c', c.color);
      $('#scName').textContent = c.name; $('#scTitle').textContent = c.title;
      $('#scOrigin').textContent = c.origin.toLocaleUpperCase('tr'); $('#scQuote').textContent = c.quote;
      setSprite(spr, id, 'victory', { once: true, then: () => setAnim('idle') });
      moveBtns.forEach(b => b.classList.toggle('on', b.dataset.anim === 'idle'));
    }
    moveBtns.forEach(b => b.addEventListener('click', () => setAnim(b.dataset.anim)));
    select('janissary');
  })();

  /* ------------------------------------------------------------- leagues */
  $('#leagues').innerHTML = LEAGUES.map(l => `
    <article class="league" style="--c:${l.color};--img:url(assets/arenas/${l.img}.png)">
      <span class="league__n">${l.n}</span>
      <h3>${l.name}</h3>
      <p>${l.arena}</p>
      <small>${l.elo} ELO</small>
    </article>`).join('');

  /* ------------------------------------------------------------- demo game */
  (function game() {
    const ROUNDS = 5, TIME = 10;
    const S = { sel: $('#gSelect'), bat: $('#gBattle'), res: $('#gResult') };
    const pick = $('#gPick'), start = $('#gStart');
    const A = $('#gA'), B = $('#gB'), pop = $('#gPop');
    let me = null, foe = null, qs = [], qi = 0, hpA = 100, hpB = 100, timer = null, tLeft = 0, locked = true, correct = 0, fastest = 99;

    CHARS.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `<button aria-pressed="false" aria-label="${c.name}"><div class="spr"></div>${c.name.toLocaleUpperCase('tr')}</button>`;
      const b = li.firstChild; setSprite(b.querySelector('.spr'), c.id, 'idle');
      b.addEventListener('click', () => {
        me = c.id; SFX.select();
        pick.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
        setSprite(b.querySelector('.spr'), c.id, 'victory', { once: true, then: () => setSprite(b.querySelector('.spr'), c.id, 'idle') });
        start.disabled = false; start.textContent = `▶ ${c.name} ile başla`;
      });
      pick.appendChild(li);
    });

    const show = k => Object.entries(S).forEach(([n, el]) => el.hidden = n !== k);
    const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
    const popup = (txt, side) => {
      pop.textContent = txt; pop.style.left = side === 'B' ? '55%' : '25%';
      pop.classList.remove('show'); void pop.offsetWidth; pop.classList.add('show');
    };
    const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
    const hud = () => { $('#gHpA').style.width = hpA + '%'; $('#gHpB').style.width = hpB + '%'; };

    function begin() {
      foe = shuffle(CHARS.filter(c => c.id !== me))[0].id;
      qs = shuffle(QUESTIONS).slice(0, ROUNDS); qi = 0; hpA = hpB = 100; correct = 0; fastest = 99;
      $('#gArena').style.backgroundImage = `url(assets/arenas/${byId[foe].arena}.png)`;
      $('#gNameA').textContent = byId[me].name.toLocaleUpperCase('tr') + ' (SEN)';
      $('#gNameB').textContent = byId[foe].name.toLocaleUpperCase('tr');
      setSprite(A, me, 'idle'); setSprite(B, foe, 'idle'); hud();
      show('bat'); ask();
    }
    function ask() {
      const q = qs[qi]; locked = false; tLeft = TIME;
      $('#gRound').textContent = `${qi + 1}/${ROUNDS}`;
      $('#gCat').textContent = q.cat; $('#gText').textContent = q.t;
      $('#gOpts').innerHTML = q.o.map((o, i) => `<button data-i="${i}"><b>${'ABCD'[i]}</b>${o}</button>`).join('');
      $('#gOpts').querySelectorAll('button').forEach(b => b.addEventListener('click', () => answer(+b.dataset.i)));
      const t0 = performance.now();
      clearInterval(timer);
      timer = setInterval(() => {
        const el = (performance.now() - t0) / 1000; tLeft = Math.max(0, TIME - el);
        $('#gTimer').textContent = Math.ceil(tLeft);
        const bar = $('#gTimeBar'); bar.style.width = (tLeft / TIME * 100) + '%';
        bar.style.background = tLeft > 5 ? 'var(--green)' : tLeft > 2.5 ? 'var(--yellow)' : 'var(--pink)';
        if (Math.ceil(tLeft) !== Math.ceil(tLeft + .1) && tLeft < 3.5) SFX.tick();
        if (tLeft <= 0) answer(-1);
      }, 100);
    }
    function answer(i) {
      if (locked) return; locked = true; clearInterval(timer);
      const q = qs[qi], btns = [...$('#gOpts').children];
      btns.forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
      if (i === q.a) {
        const used = TIME - tLeft; fastest = Math.min(fastest, used); correct++;
        const dmg = Math.round(14 + tLeft * 2.2);  // speed = damage
        SFX.correct(); A.classList.add('lunge');
        playOnce(A, 'attack', () => A.classList.remove('lunge'));
        setTimeout(() => { hpB = Math.max(0, hpB - dmg); hud(); SFX.hit(); shake(B); playOnce(B, 'hit'); popup(`-${dmg}${tLeft > 6 ? ' CRITICAL!' : ''}`, 'B'); }, 380);
      } else {
        const dmg = 22;
        SFX.wrong(); B.classList.add('lunge');
        playOnce(B, 'attack', () => B.classList.remove('lunge'));
        setTimeout(() => { hpA = Math.max(0, hpA - dmg); hud(); SFX.hit(); playOnce(A, 'hit'); popup(i < 0 ? 'TIME UP!' : `-${dmg}`, 'A'); }, 380);
      }
      setTimeout(next, 2100);
    }
    function next() {
      qi++;
      if (hpA <= 0 || hpB <= 0 || qi >= ROUNDS) return end();
      ask();
    }
    function end() {
      const win = hpB < hpA;
      const ko = hpA <= 0 || hpB <= 0;
      playOnce(win ? A : B, 'victory');
      win ? SFX.win() : SFX.lose();
      setTimeout(() => {
        $('#gKo').textContent = ko ? 'K.O.' : (win ? 'VICTORY!' : 'GAME OVER');
        $('#gKo').style.color = win ? 'var(--yellow)' : 'var(--pink)';
        const fast = fastest < 99 ? ` En hızlı cevabın <b>${fastest.toFixed(1)} sn</b>.` : '';
        $('#gRes').innerHTML = win
          ? `<b>${byId[me].name}</b> arenadan galip çıktı! ${correct}/${qs.length} doğru.${fast} Gerçek rakiplere hazırsın.`
          : `<b>${byId[foe].name}</b> bu sefer kazandı. ${correct}/${qs.length} doğru.${fast} Bir tur daha?`;
        show('res');
      }, 1400);
    }
    start.addEventListener('click', () => { if (me) { SFX.select(); begin(); } });
    $('#gAgain').addEventListener('click', () => { show('sel'); });

    // pause the timer when the demo scrolls out of view? keep simple: stop when tab hidden
    document.addEventListener('visibilitychange', () => { if (document.hidden && !locked) answer(-1); });
  })();
})();
