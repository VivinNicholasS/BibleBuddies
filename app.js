(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(successMsg); } catch (e) { showToast('Copied!'); }
    document.body.removeChild(ta);
  }

  // Mobile nav
  const menuBtn = $('#mobile-menu-btn');
  const mobileDrawer = $('#mobile-drawer');
  menuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#mobile-drawer a').forEach(a => a.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  // Daily verse date: always today's date in IST, updating at midnight
  (function dailyDatePill() {
    const pill = $('#daily-date-pill');
    if (!pill) return;
    function update() {
      const today = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
      }).format(new Date());
      pill.textContent = 'Today · ' + today;
    }
    update(); setInterval(update, 60000);
  })();

  // Daily Verse rotation (KJV, NIV, ESV) — 31 verses rotating by IST date,
  // so a new verse really does appear every day (published 29 Dec 2026).
  const dailyVerses = [
    { ref: 'PROVERBS 3:5', theme: "When you can't see the whole road",
      note: "A new verse every day — come back tomorrow for the next one, or share today's encouragement with someone walking through a big decision.",
      KJV: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',
      NIV: 'Trust in the LORD with all your heart and lean not on your own understanding;',
      ESV: 'Trust in the LORD with all your heart, and do not lean on your own understanding.' },
    { ref: 'PSALM 23:1', theme: 'You are looked after',
      note: 'Start today knowing the Shepherd is already ahead of you — share this with someone who feels they are carrying everything alone.',
      KJV: 'The LORD is my shepherd; I shall not want.',
      NIV: 'The LORD is my shepherd, I lack nothing.',
      ESV: 'The LORD is my shepherd; I shall not want.' },
    { ref: 'PHILIPPIANS 4:13', theme: 'Strength for today’s task',
      note: 'Whatever is on your list today, you do not face it in your own strength.',
      KJV: 'I can do all things through Christ which strengtheneth me.',
      NIV: 'I can do all this through him who gives me strength.',
      ESV: 'I can do all things through him who strengthens me.' },
    { ref: 'PSALM 46:1', theme: 'A safe place in trouble',
      note: 'God is not far away when things shake — He is very present. Send this to someone in a storm today.',
      KJV: 'God is our refuge and strength, a very present help in trouble.',
      NIV: 'God is our refuge and strength, an ever-present help in trouble.',
      ESV: 'God is our refuge and strength, a very present help in trouble.' },
    { ref: 'ISAIAH 43:19', theme: 'God is doing a new thing',
      note: 'Do not only look back at last year — watch for the new thing God is springing forth.',
      KJV: 'Behold, I will do a new thing; now it shall spring forth; shall ye not know it?',
      NIV: 'See, I am doing a new thing! Now it springs up; do you not perceive it?',
      ESV: 'Behold, I am doing a new thing; now it springs forth, do you not perceive it?' },
    { ref: 'JOSHUA 1:9', theme: 'Be strong and courageous',
      note: 'Courage today does not mean no fear — it means God goes with you into it.',
      KJV: 'Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.',
      NIV: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the LORD your God will be with you wherever you go.',
      ESV: 'Be strong and courageous. Do not be frightened, and do not be dismayed, for the LORD your God is with you wherever you go.' },
    { ref: 'PSALM 118:24', theme: 'This is the day',
      note: 'Before the day fills up, choose rejoicing — this day itself is God’s gift.',
      KJV: 'This is the day which the LORD hath made; we will rejoice and be glad in it.',
      NIV: 'The LORD has done it this very day; let us rejoice today and be glad.',
      ESV: 'This is the day that the LORD has made; let us rejoice and be glad in it.' },
    { ref: 'LAMENTATIONS 3:22–23', theme: 'Mercies new every morning',
      note: 'Yesterday’s failures do not set today’s portion — His mercies are new this morning.',
      KJV: 'It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.',
      NIV: 'Because of the LORD’s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.',
      ESV: 'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.' },
    { ref: 'PSALM 19:14', theme: 'Words that please God',
      note: 'A good prayer before meetings, messages and family conversations today.',
      KJV: 'Let the words of my mouth, and the meditation of my heart, be acceptable in thy sight, O LORD, my strength, and my redeemer.',
      NIV: 'May these words of my mouth and this meditation of my heart be pleasing in your sight, LORD, my Rock and my Redeemer.',
      ESV: 'Let the words of my mouth and the meditation of my heart be acceptable in your sight, O LORD, my rock and my redeemer.' },
    { ref: 'MATTHEW 11:28', theme: 'Rest for the weary',
      note: 'Jesus’ invitation is not “try harder” — it is “come to me”. Share this with a tired heart.',
      KJV: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
      NIV: 'Come to me, all you who are weary and burdened, and I will give you rest.',
      ESV: 'Come to me, all who labor and are heavy laden, and I will give you rest.' },
    { ref: 'PSALM 121:1–2', theme: 'Help from the hills',
      note: 'Lift your eyes above the problem today — your help comes from the Maker of heaven and earth.',
      KJV: 'I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD, which made heaven and earth.',
      NIV: 'I lift up my eyes to the mountains — where does my help come from? My help comes from the LORD, the Maker of heaven and earth.',
      ESV: 'I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, who made heaven and earth.' },
    { ref: 'ROMANS 8:28', theme: 'God works in all things',
      note: 'Even the parts of this year you would not have chosen are not wasted in God’s hands.',
      KJV: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
      NIV: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
      ESV: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.' },
    { ref: 'PSALM 37:5', theme: 'Commit your way',
      note: 'Hand today’s plans to the LORD first, then walk them out trusting Him.',
      KJV: 'Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.',
      NIV: 'Commit your way to the LORD; trust in him and he will do this:',
      ESV: 'Commit your way to the LORD; trust in him, and he will act.' },
    { ref: 'JOHN 14:27', theme: 'Peace, not fear',
      note: 'Jesus leaves His own peace with you today — a different kind from the world’s.',
      KJV: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.',
      NIV: 'Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.',
      ESV: 'Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid.' },
    { ref: 'PSALM 90:12', theme: 'Number your days',
      note: 'A wise prayer for the year ahead: teach us to use our days well.',
      KJV: 'So teach us to number our days, that we may apply our hearts unto wisdom.',
      NIV: 'Teach us to number our days, that we may gain a heart of wisdom.',
      ESV: 'So teach us to number our days that we may get a heart of wisdom.' },
    { ref: 'ISAIAH 41:10', theme: 'Fear not, I am with thee',
      note: 'God’s right hand holds you today — you do not hold yourself up alone.',
      KJV: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',
      NIV: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.',
      ESV: 'Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand.' },
    { ref: 'PSALM 16:11', theme: 'Fullness of joy',
      note: 'Joy is found in His presence first — make room for Him before the day rushes in.',
      KJV: 'Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.',
      NIV: 'You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.',
      ESV: 'You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore.' },
    { ref: 'GALATIANS 5:22–23', theme: 'Fruit of the Spirit',
      note: 'Pick one fruit to grow on purpose today — love, joy, peace, patience…',
      KJV: 'But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance:',
      NIV: 'But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control.',
      ESV: 'But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control;' },
    { ref: 'PSALM 4:8', theme: 'Sleep in safety',
      note: 'End today the way this verse does — lying down in peace, kept by God.',
      KJV: 'I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.',
      NIV: 'In peace I will lie down and sleep, for you alone, LORD, make me dwell in safety.',
      ESV: 'In peace I will lie down and sleep; for you alone, O LORD, make me dwell in safety.' },
    { ref: 'MATTHEW 6:33', theme: 'Seek first the kingdom',
      note: 'Put God’s kingdom first today, and trust Him with the rest of the list.',
      KJV: 'But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.',
      NIV: 'But seek first his kingdom and his righteousness, and all these things will be given to you as well.',
      ESV: 'But seek first the kingdom of God and his righteousness, and all these things will be added to you.' },
    { ref: 'PSALM 55:22', theme: 'Cast your burden',
      note: 'Name the burden, cast it on the LORD in prayer, and do not pick it back up.',
      KJV: 'Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.',
      NIV: 'Cast your cares on the LORD and he will sustain you; he will never let the righteous be shaken.',
      ESV: 'Cast your burden on the LORD, and he will sustain you; he will never permit the righteous to be moved.' },
    { ref: 'JEREMIAH 29:11', theme: 'Plans to give you hope',
      note: 'God’s plans for you are not an accident — they carry a future and a hope.',
      KJV: 'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.',
      NIV: 'For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, plans to give you hope and a future.',
      ESV: 'For I know the plans I have for you, declares the LORD, plans for welfare and not for evil, to give you a future and a hope.' },
    { ref: 'PSALM 139:14', theme: 'Wonderfully made',
      note: 'You were made carefully and on purpose — carry that into today with gratitude.',
      KJV: 'I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.',
      NIV: 'I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well.',
      ESV: 'I praise you, for I am fearfully and wonderfully made. Wonderful are your works; my soul knows it very well.' },
    { ref: 'HEBREWS 13:5', theme: 'Never left, never forsaken',
      note: 'Contentment grows when we remember Who has promised never to leave.',
      KJV: 'For he hath said, I will never leave thee, nor forsake thee.',
      NIV: 'Because God has said, “Never will I leave you; never will I forsake you.”',
      ESV: 'For he has said, “I will never leave you nor forsake you.”' },
    { ref: 'PSALM 27:14', theme: 'Wait with courage',
      note: 'Waiting is not wasting when the LORD is strengthening your heart in it.',
      KJV: 'Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.',
      NIV: 'Wait for the LORD; be strong and take heart and wait for the LORD.',
      ESV: 'Wait for the LORD; be strong, and let your heart take courage; wait for the LORD!' },
    { ref: 'COLOSSIANS 3:23', theme: 'Work as unto the Lord',
      note: 'Ordinary work today becomes worship when it is done heartily for Him.',
      KJV: 'And whatsoever ye do, do it heartily, as to the Lord, and not unto men;',
      NIV: 'Whatever you do, work at it with all your heart, as working for the Lord, not for human masters,',
      ESV: 'Whatever you do, work heartily, as for the Lord and not for men,' },
    { ref: 'PSALM 107:1', theme: 'Give thanks',
      note: 'Start a gratitude list today — His mercy endureth for ever.',
      KJV: 'O give thanks unto the LORD, for he is good: for his mercy endureth for ever.',
      NIV: 'Give thanks to the LORD, for he is good; his love endures forever.',
      ESV: 'Oh give thanks to the LORD, for he is good, for his steadfast love endures forever!' },
    { ref: '1 THESSALONIANS 5:16–18', theme: 'Rejoice, pray, give thanks',
      note: 'Three small rhythms for today: rejoice, pray, and give thanks in everything.',
      KJV: 'Rejoice evermore. Pray without ceasing. In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',
      NIV: 'Rejoice always, pray continually, give thanks in all circumstances; for this is God’s will for you in Christ Jesus.',
      ESV: 'Rejoice always, pray without ceasing, give thanks in all circumstances; for this is the will of God in Christ Jesus for you.' },
    { ref: 'PSALM 119:105', theme: 'A lamp to my feet',
      note: 'God’s Word lights the next step, even when it does not show the whole road.',
      KJV: 'Thy word is a lamp unto my feet, and a light unto my path.',
      NIV: 'Your word is a lamp for my feet, a light on my path.',
      ESV: 'Your word is a lamp to my feet and a light to my path.' },
    { ref: 'ZEPHANIAH 3:17', theme: 'He rejoices over you',
      note: 'God does not merely tolerate you — He rejoices over you with singing.',
      KJV: 'The LORD thy God in the midst of thee is mighty; he will save, he will rejoice over thee with joy; he will rest in his love, he will joy over thee with singing.',
      NIV: 'The LORD your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.',
      ESV: 'The LORD your God is in your midst, a mighty one who will save; he will rejoice over you with gladness; he will quiet you by his love; he will exult over you with loud singing.' },
    { ref: 'NUMBERS 6:24–26', theme: 'The LORD bless thee',
      note: 'Speak this blessing over your family today, name by name.',
      KJV: 'The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.',
      NIV: 'The LORD bless you and keep you; the LORD make his face shine on you and be gracious to you; the LORD turn his face toward you and give you peace.',
      ESV: 'The LORD bless you and keep you; the LORD make his face to shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace.' }
  ];

  // Pick today's verse by IST date, so it changes at midnight IST for everyone.
  function istDayOfYear(now) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(now).reduce((acc, p) => { acc[p.type] = p.value; return acc; }, {});
    const start = Date.UTC(Number(parts.year), 0, 0);
    const today = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
    return Math.floor((today - start) / 86400000);
  }
  const todaysVerse = dailyVerses[(istDayOfYear(new Date()) - 1) % dailyVerses.length];
  let activeDailyVersion = 'KJV';

  function renderDailyVerse() {
    const textEl = $('#daily-verse-text');
    const refEl = $('#daily-verse-ref');
    if (textEl) textEl.textContent = '“' + todaysVerse[activeDailyVersion] + '”';
    if (refEl) refEl.textContent = todaysVerse.ref + ' · ' + activeDailyVersion;
    const themeEl = $('#daily-verse-theme');
    const noteEl = $('#daily-verse-note');
    if (themeEl) themeEl.textContent = todaysVerse.theme;
    if (noteEl) noteEl.textContent = todaysVerse.note;
  }
  renderDailyVerse();

  $$('#daily-version-pills .version-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const ver = btn.dataset.version;
      if (!todaysVerse[ver]) return;
      activeDailyVersion = ver;
      $$('#daily-version-pills .version-pill').forEach(b => {
        const isSel = b === btn;
        b.classList.toggle('active', isSel);
        b.setAttribute('aria-selected', isSel ? 'true' : 'false');
      });
      renderDailyVerse();
    });
  });

  $('#copy-daily-verse-btn').addEventListener('click', () => {
    copyText('“' + todaysVerse[activeDailyVersion] + '” — ' + todaysVerse.ref + ' · ' + activeDailyVersion,
      'Verse (' + activeDailyVersion + ') copied to clipboard');
  });

  // Reels Data & Cover SVGs
  const reels = [
    {
      id: 'psalm-27-fearless-courage-day-4',
      title: 'Psalm 27: Fearless Courage — Psalms Day 4',
      meta: '29 Dec 2026 · Just posted',
      desc: 'Morning Psalm + Hymn · Psalm 27:1',
      cat: 'psalms-morning',
      bg: '#1c2a4a',
      accent: '#e4ba59',
      tag: 'PSALMS - MORNING',
      url: 'https://www.instagram.com/reel/Dhg9K0evkTW/',
      detail: [
        'Day 4 of Morning Psalms opens with Psalm 27, a prayer for fearless courage when life feels uncertain. If you woke up carrying quiet anxiety or a heavy mind, David’s first words are for you: “The LORD is my light and my salvation; whom shall I fear?” (Psalm 27:1).',
        'David’s one desire is to dwell in the house of the Lord and behold His beauty (Psalm 27:4). In the day of trouble, God hides him in His pavilion and sets him upon a rock (Psalm 27:5) — safety is found in God’s presence, not in the absence of enemies.',
        'So seek His face first. When God says, “Seek ye my face,” David answers, “Thy face, LORD, will I seek” (Psalm 27:8). Courage grows where God’s face is sought before the day’s fears are faced.',
        'The psalm closes with a command and a promise: “Wait on the LORD: be of good courage, and he shall strengthen thine heart” (Psalm 27:14). Wait on the Lord today — He strengthens your heart. The hymn is How Firm a Foundation. Tomorrow is Psalm 46.'
      ],
      verse: '“The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?” — Psalm 27:1 (KJV)',
      question: 'Where do you need courage today — 1. at work, 2. at home, 3. in a decision, or 4. in uncertainty?',
      points: [
        'The Lord is my light and salvation (Psalm 27:1).',
        'One thing I desire: dwell with the Lord (Psalm 27:4).',
        'Seek His face first (Psalm 27:8).',
        'Wait on the Lord; He strengthens your heart (Psalm 27:14).'
      ]
    },
    {
      id: 'growing-seed-parables-day-2',
      title: 'The Growing Seed — Parables Day 2',
      meta: '28 Dec 2026',
      desc: 'Evening Parable · Mark 4:26–29',
      cat: 'parables-evening',
      bg: '#243314',
      accent: '#a8d86e',
      tag: 'PARABLES - EVENING',
      url: 'https://www.instagram.com/reel/DhfqtzKvRB3/',
      detail: [
        'Day 2 of Parables of Jesus is the Growing Seed (Mark 4:26–29): God is working even when you cannot see it. A man scatters seed on the ground, and night and day, whether he sleeps or rises, the seed sprouts and grows — he knows not how (Mark 4:26–27).',
        'The growth is quiet and ordered: first the stalk, then the head, then the full grain in the head (Mark 4:28). God’s kingdom often grows in stages we cannot rush or measure.',
        'When the grain is ripe, the harvest comes and the sickle is put in (Mark 4:29). Hidden work is not absent work — the harvest proves what was happening underground all along.',
        'Plant faithfully, pray patiently, and trust God with the growth you cannot force. Tomorrow is The Weeds Among the Wheat.'
      ],
      verse: '“And should sleep, and rise night and day, and the seed should spring and grow up, he knoweth not how.” — Mark 4:27 (KJV)',
      question: 'Where do you need to trust God’s hidden work today — 1. my family, 2. my faith, 3. my future, or 4. a prayer I’m waiting on?',
      points: [
        'Seed scattered; night and day it grows (Mark 4:26–27).',
        'Stalk, head, then full grain (Mark 4:28).',
        'Harvest comes when the grain is ripe (Mark 4:29).',
        'Plant faithfully; trust God with the growth.'
      ]
    },
    {
      id: 'psalm-23-lord-is-my-shepherd-day-3',
      title: 'Psalm 23: The Lord Is My Shepherd — Psalms Day 3',
      meta: '28 Dec 2026',
      desc: 'Morning Psalm + Hymn · Psalm 23:1',
      cat: 'psalms-morning',
      bg: '#123524',
      accent: '#e4ba59',
      tag: 'PSALMS - MORNING',
      url: 'https://www.instagram.com/reel/DhdF8Mgvqgf/',
      detail: [
        'Day 3 of Morning Psalms opens with Psalm 23, the beloved song of the Shepherd: comfort and provision in every valley. David begins with quiet confidence — “The LORD is my shepherd; I shall not want” (Psalm 23:1).',
        'The Shepherd gives rest in green pastures and beside still waters, and He restores our soul and leads us in the paths of righteousness for His name’s sake (Psalm 23:2–3). He does not only provide; He renews.',
        'Even in the valley of the shadow of death, David fears no evil, for “thou art with me; thy rod and thy staff they comfort me” (Psalm 23:4). The Shepherd’s presence is the comfort, not the absence of the valley.',
        'The psalm closes at a prepared table, with a cup running over, and this promise: “Surely goodness and mercy shall follow me all the days of my life” (Psalm 23:5–6). Trust the Shepherd today — His goodness and mercy follow you. The hymn is King of Love My Shepherd Is. Tomorrow is Psalm 27.'
      ],
      verse: '“The LORD is my shepherd; I shall not want.” — Psalm 23:1 (KJV)',
      question: 'What do you need from the Shepherd today — 1. provision, 2. rest, 3. courage in the valley, or 4. comfort?',
      points: [
        'The Lord is my Shepherd; I shall not want (Psalm 23:1).',
        'He gives rest and restores my soul (Psalm 23:2–3).',
        'In every valley, He is with me (Psalm 23:4).',
        'Goodness and mercy follow me all my days (Psalm 23:6).'
      ]
    },
    {
      id: 'sower-four-soils-parables-day-1',
      title: 'The Sower and the Four Soils — Parables Day 1',
      meta: '27 Dec 2026',
      desc: 'Evening Parable · Matthew 13:19–23',
      cat: 'parables-evening',
      bg: '#2e2413',
      accent: '#8fce62',
      tag: 'PARABLES - EVENING',
      url: 'https://www.instagram.com/reel/DhdF44VvTDQ/',
      detail: [
        'Day 1 of Parables of Jesus opens with the Sower and the Four Soils (Matthew 13). Same seed, four hearts — Jesus asks, which soil are you? The seed is God’s word; the soil is our heart.',
        'On the path, the seed is snatched away before it can take root (Matthew 13:19). On rocky ground, it springs up with joy but has no root, and withers when trouble comes (Matthew 13:20–21). Among thorns, it is choked by the cares of this world and the deceitfulness of riches (Matthew 13:22).',
        'But seed in good soil hears the word, understands it, and bears fruit — some a hundredfold, some sixty, some thirty (Matthew 13:23). The difference is never the seed; it is the heart that receives it.',
        'Tend your heart daily: clear the thorns, break up the hard ground, and build deep roots through prayer and Scripture, so God’s word grows and bears fruit in you. Tomorrow is The Growing Seed.'
      ],
      verse: '“But he that received seed into the good ground is he that heareth the word, and understandeth it; which also beareth fruit, and bringeth forth, some an hundredfold, some sixty, some thirty.” — Matthew 13:23 (KJV)',
      question: 'Which soil describes your heart today — 1. Path, 2. Rocky, 3. Thorny, or 4. Good soil?',
      points: [
        'The Path — seed snatched away (Matthew 13:19).',
        'Rocky Ground — joy, but no root (Matthew 13:20–21).',
        'Among Thorns — choked by worry and wealth (Matthew 13:22).',
        'Good Soil — hears, understands, bears fruit (Matthew 13:23).'
      ]
    },
    {
      id: 'psalm-16-security-joy-purpose-day-2',
      title: 'Psalm 16: Security, Joy & Purpose — Psalms Day 2',
      meta: '27 Dec 2026',
      desc: 'Morning Psalm + Hymn · Psalm 16:11',
      cat: 'psalms-morning',
      bg: '#07332f',
      accent: '#e4ba59',
      tag: 'PSALMS - MORNING',
      url: 'https://www.instagram.com/reel/DhXUPecMF1b/',
      detail: [
        'Day 2 of Morning Psalms opens with Psalm 16, a morning prayer for security, joy and purpose in God’s presence. David begins, “Preserve me, O God: for in thee do I put my trust” (Psalm 16:1), and calls the Lord his portion and his cup (Psalm 16:5).',
        'The psalm turns away from empty idols and sorrows multiplied by chasing other gods (Psalm 16:4). Instead, David sets the Lord always before him; because He is at his right hand, he shall not be moved (Psalm 16:8).',
        'That nearness fills the heart with gladness and the whole being with rejoicing (Psalm 16:9). Security does not come from having every answer, but from knowing the Lord is near and faithful.',
        'The reel closes with the promise of Psalm 16:11: “Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.” Set the Lord before you today, refuse empty idols, and walk His path of life with joy. Tomorrow is Psalm 23.'
      ],
      verse: '“Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.” — Psalm 16:11 (KJV)',
      question: 'What do you need most this morning — 1. security, 2. joy, 3. purpose, or 4. guidance?',
      points: [
        'God is our refuge and portion (Psalm 16:1, 5).',
        'Turn away from empty idols (Psalm 16:4).',
        'Set the Lord always before you (Psalm 16:8).',
        'In His presence is fulness of joy (Psalm 16:11).'
      ]
    },
    {
      id: 'from-manger-to-empty-tomb-2026',
      title: 'From Manger to Empty Tomb',
      meta: '26 Dec 2026',
      desc: 'The Life of Jesus · Christmas Timeline',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhX8Xl1vwgW/',
      detail: [
        'This Christmas week, pause before the manger — and trace the entire life of Jesus in a few seconds. From the Birth to the Resurrection, every step in this timeline tells one unbroken story of love, sacrifice and hope.',
        'The journey begins with the Birth, the Baptism and the Calling of the Disciples, then moves through the Sermon on the Mount and the Healing of the Sick — Jesus teaching, calling and restoring as He went.',
        'Then the road turns toward Jerusalem: the Triumphal Entry, the Last Supper, Gethsemane, Via Golgotha and the Crucifixion. The manger was never the end of the story; it was the beginning of grace.',
        'It ends where our hope begins — the Resurrection and the empty tomb. Save this visual to revisit in your quiet time, and send it to one person who needs this reminder today.'
      ],
      verse: '“I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live.” — John 11:25 (KJV)',
      question: 'Which of these 11 moments speaks to your heart most right now — the Birth, the Baptism, Calling Disciples, Sermon on the Mount, Healing the Sick, Triumphal Entry, Last Supper, Gethsemane, Via Golgotha, Crucifixion, or Resurrection?',
      points: [
        'The Birth, Baptism and Calling Disciples.',
        'Sermon on the Mount and Healing the Sick.',
        'Triumphal Entry, Last Supper and Gethsemane.',
        'Via Golgotha, the Crucifixion and the Resurrection.'
      ]
    },
    {
      id: 'psalm-4-peace-in-the-night-day-1',
      title: 'Psalm 4: Peace in the Night — Morning Psalm Day 1',
      meta: '26 Dec 2026',
      desc: 'Morning Psalm + Hymn · Psalm 4:8',
      cat: 'psalms-morning',
      bg: '#07332f',
      accent: '#e4ba59',
      tag: 'PSALMS - MORNING',
      url: 'https://www.instagram.com/reel/DhXTDBEszPH/',
      detail: [
        'Day 1 of Morning Psalms opens with Psalm 4, a night prayer for peace and restful sleep when we feel stressed. David calls on God as his righteous defender and asks Him to hear his prayer (Psalm 4:1).',
        'The psalm reminds us that the Lord has set apart the godly for Himself and hears when we call to Him (Psalm 4:3). Instead of letting anger or worry rule the night, David tells us to search our hearts, be silent, offer right sacrifices and trust in the Lord (Psalm 4:4–5).',
        'God fills the heart with greater gladness than harvest abundance (Psalm 4:7). That gladness does not depend on circumstances; it comes from knowing the Lord is near and faithful.',
        'The reel closes with the promise of Psalm 4:8: “I will both lay me down in peace, and sleep: for thou, Lord, only makest me dwell in safety.” Name your worries in prayer, leave them with Him, and rest in His peace. Tomorrow is Day 2, Psalm 16.'
      ],
      verse: '“I will both lay me down in peace, and sleep: for thou, Lord, only makest me dwell in safety.” — Psalm 4:8 (KJV)',
      question: 'What do you need most tonight — 1. peace, 2. restful sleep, 3. gladness, or 4. safety?',
      points: [
        'God hears when we call (Psalm 4:3).',
        'Search your heart and trust in the Lord (Psalm 4:4–5).',
        'God fills the heart with gladness (Psalm 4:7).',
        'He alone makes us dwell in safety (Psalm 4:8).'
      ]
    },
    {
      id: 'why-jesus-born-bethlehem-2026',
      title: 'Why was Jesus born in Bethlehem?',
      meta: '25 Dec 2026 · 207 views',
      desc: 'The Birth of Jesus · Luke 2:1–20',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhX8YMUvPin/',
      detail: [
        'Why was Jesus born in Bethlehem? The name itself is a clue: Bethlehem means “House of Bread” — and the One born there would later say, “I am the bread of life” (John 6:35). This one-page study walks through the birth of Jesus in Luke 2:1–20.',
        'Mary and Joseph travelled from Nazareth to Bethlehem for the census, and there Jesus was born and laid in a manger, because there was no guest room available for them (Luke 2:4–7). God kept His promise in a humble, unexpected way — just as Micah had foretold that the ruler would come from Bethlehem (Micah 5:2).',
        'Nearby, shepherds heard the angel’s good news of great joy for all the people: “Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord” (Luke 2:10–11). They hurried to find the baby, then returned glorifying and praising God (Luke 2:16, 20).',
        'The reel invites us to slow down from the holiday rush, make room for Jesus, and share His love and peace today — beginning with the angels’ song: “Glory to God in the highest heaven, and on earth peace to those on whom his favor rests” (Luke 2:14).'
      ],
      verse: '“Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.” — Luke 2:14 (NIV)',
      question: 'Which speaks to you most — 1. God keeps His promises in humble ways, 2. the good news is for all people, 3. Bethlehem, House of Bread, points to Jesus the Bread of Life, or 4. slowing down to worship Him?',
      points: [
        'Bethlehem means “House of Bread” (John 6:35).',
        'Jesus was born and laid in a manger (Luke 2:7).',
        'Good news of great joy for all the people (Luke 2:10–11).',
        'Glory to God, and peace on earth (Luke 2:14).'
      ]
    },
    {
      id: 'merry-christmas-everyone-2026',
      title: 'Merry Christmas Everyone!',
      meta: '25 Dec 2026 · 297 Views',
      desc: 'Christmas Day reel · Luke 2:11',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhWlzKGSL3w/',
      detail: [
        'Merry Christmas everyone! This joyful animated reel opens with fireworks bursting into a sparkling Christmas tree, then Santa and his reindeer flying over a snowy village — a bright Christmas greeting from Bible Buddies to you and your family.',
        'Its caption carries the wish: “Woven in gold, wrapped in silver, illuminated by Christmas magic. May your Christmas sparkle with love, peace and joy.” Behind every light and decoration, the true light of Christmas is Jesus: “The true light that gives light to everyone was coming into the world” (John 1:9).',
        'That is why we celebrate: “Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord” (Luke 2:11). The love, peace and joy we wish one another flow from Him — love shown first by God (1 John 4:10) and joy and peace given as we trust in Him (Romans 15:13).',
        'So wherever you are watching from, receive this greeting with faith: Merry Christmas! May your home sparkle with His love, your heart rest in His peace, and your family overflow with His joy today and always.'
      ],
      verse: '“Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord.” — Luke 2:11 (NIV)',
      question: 'What does Christmas sparkle with most for you — 1. love, 2. peace, 3. joy, or 4. hope?',
      points: [
        'Jesus is the true light of Christmas (John 1:9).',
        'A Saviour is born: the Messiah, the Lord (Luke 2:11).',
        'God loved us first (1 John 4:10).',
        'Joy and peace as we trust in Him (Romans 15:13).'
      ]
    },
    {
      id: 'merry-christmas-2026',
      title: 'Merry Christmas!',
      meta: '25 Dec 2026 · Christmas Day post',
      desc: 'Luke 2:10–11',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/p/DhWYvbxyA4A/',
      detail: [
        'Merry Christmas from Bible Buddies! This Christmas Day post carries a simple wish: “May the magic of Christmas fill every heart with love and every home with happiness.”',
        'Behind the wonder of the season is the angel’s good news to the shepherds: “I bring you good news of great joy that will be for all the people. Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord” (Luke 2:10–11). Christmas joy begins with Jesus.',
        'The love we celebrate at Christmas is God’s love shown first to us: “This is love: not that we loved God, but that he loved us and sent his Son as an atoning sacrifice for our sins” (1 John 4:10). That love fills hearts and then overflows into our homes and to our neighbours (1 John 4:11, 19).',
        'So today, receive His peace and share His joy: may the God of hope fill you with all joy and peace as you trust in Him this Christmas (Romans 15:13). Merry Christmas!'
      ],
      verse: '“I bring you good news of great joy that will be for all the people. Today in the town of David a Saviour has been born to you; he is the Messiah, the Lord.” — Luke 2:10–11 (NIV)',
      question: 'What are you praying for most this Christmas — 1. love in your heart, 2. happiness at home, 3. peace, or 4. hope?',
      points: [
        'Good news of great joy for all the people (Luke 2:10).',
        'A Saviour is born: the Messiah, the Lord (Luke 2:11).',
        'God loved us first and sent His Son (1 John 4:10).',
        'Joy and peace from the God of hope (Romans 15:13).'
      ]
    },
    {
      id: 'amen-god-bless-you-abundantly',
      title: 'Amen! God Bless You Abundantly',
      meta: '24 Dec 2026 · Christmas Eve post',
      desc: 'Christmas Eve blessing',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/p/DhUkgzDzfNK/',
      detail: [
        'On Christmas Eve, this short Bible Buddies post says it simply: “Amen! God bless you abundantly.” It is a blessing spoken over every reader as we wait to celebrate the birth of Jesus.',
        '“Amen” means “so be it” — a word of agreement and trust. When God’s promises are declared, His people answer Amen, resting in the truth that He keeps His word (2 Corinthians 1:20).',
        'The greatest blessing of Christmas is Jesus Himself, born in Bethlehem as Saviour, Christ the Lord (Luke 2:11). Through Him, God’s grace and peace come to all who receive Him (John 1:16–17).',
        'So receive this Christmas Eve blessing with faith: may the Lord bless you and keep you, and fill your home with His peace this Christmas (Numbers 6:24–26).'
      ],
      verse: '“The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you.” — Numbers 6:24–25 (NIV)',
      question: 'What blessing are you thanking God for this Christmas Eve — 1. Jesus our Saviour, 2. family, 3. God’s provision, or 4. peace in your heart?',
      points: [
        'Amen: God’s promises are “Yes” in Christ (2 Corinthians 1:20).',
        'Jesus is born: a Saviour, Christ the Lord (Luke 2:11).',
        'Grace upon grace through Jesus Christ (John 1:16).',
        'The Lord bless you and keep you (Numbers 6:24).'
      ]
    },
    {
      id: 'this-is-christmas-this-is-the-reason',
      title: 'This is Christmas. This is the Reason.',
      meta: '24 Dec 2026 · ~147 views',
      desc: 'Luke 2:11',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhUb8g6uRsC/',
      detail: [
        'This is Christmas — and this is the reason. Behind the lights, the tree and the celebration stands a Saviour: “For there is born to you this day a Savior, who is Christ the Lord” (Luke 2:11).',
        'The angel’s announcement to the shepherds was not about a festival, but about a person. The child born in Bethlehem is Christ the Lord — God’s promised King and rescuer, come to save His people (Luke 2:8–14; Matthew 1:21).',
        'That is why the cross stands beside the tree in this reel. Jesus was not only born; He was born to save us. The baby in the manger grew up to give His life for our sins and rise again, so that we could have peace with God (John 3:16; Romans 5:1, 8).',
        'Christmas joy is real because God’s love is real. The tree reminds us of the party, but the cross reminds us why we celebrate: light has come into the darkness, and His name is Jesus (John 1:4–5, 14).',
        'Share this message with someone who needs light this Christmas, and let the reason for the season fill your home with peace, gratitude and hope.'
      ],
      verse: '“For there is born to you this day a Savior, who is Christ the Lord.” — Luke 2:11',
      question: 'What does Christmas mean to you most — 1. Jesus our Saviour, 2. peace, 3. family, or 4. giving?',
      points: [
        'A Saviour is born: Christ the Lord (Luke 2:11).',
        'Born to save: “He will save his people from their sins” (Matthew 1:21).',
        'The cross is the reason: God shows His love for us in Christ’s death (Romans 5:8).',
        'Light in the darkness: the Word became flesh and dwelt among us (John 1:14).'
      ]
    },
    {
      id: 'mary-mother-of-jesus',
      title: 'Mary: Mother of Jesus',
      meta: '23 Dec 2026 · ~508 views',
      desc: 'Luke 1–2 · John 2 & 19',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhSyxlWPYCL/',
      detail: [
        'Mary said “yes” before she had all the answers — and history changed forever. This one-page Bible study follows Mary, the mother of Jesus, from a quiet village in Nazareth to standing courageously at the foot of the cross (Luke 1–2; John 2 & 19).',
        'When the angel Gabriel announced that she would conceive and bear a son named Jesus, Mary asked how this could be, then answered in humble obedience: “I am the Lord’s servant. May your word to me be fulfilled” (Luke 1:26–38). Her song of praise, the Magnificat, magnifies God for His mercy and faithfulness (Luke 1:46–55).',
        'Mary treasured what she saw and heard, pondering it in her heart — after the shepherds visited the newborn Jesus (Luke 2:19) and again when the twelve-year-old Jesus was found in the temple (Luke 2:51). Hers was a reflective faith that stored up God’s word in every season.',
        'At the wedding in Cana, Mary brought the need to Jesus and told the servants, “Do whatever he tells you” (John 2:3–5) — trusting His word even before the miracle. And at the cross, she stood near Jesus in His suffering, where He entrusted her to the beloved disciple’s care (John 19:25–27).',
        'Humble obedience, reflective faith, steadfast love and trust in God’s word: Mary’s life shows what it looks like to believe God in the announcement, in the waiting, and in the sorrow. Which lesson speaks to you most today?'
      ],
      verse: '“I am the Lord’s servant. May your word to me be fulfilled.” — Luke 1:38 (NIV)',
      question: 'Which lesson from Mary speaks to you most — 1. humble obedience, 2. reflective faith, 3. steadfast love, or 4. trusting God’s word?',
      points: [
        'Humble obedience: “May your word to me be fulfilled” (Luke 1:38).',
        'Reflective faith: Mary treasured and pondered these things in her heart (Luke 2:19, 51).',
        'Trusting God’s word: “Do whatever he tells you” (John 2:5).',
        'Steadfast love: Mary stood near the cross of Jesus (John 19:25).'
      ]
    },
    {
      id: 'two-days-until-christmas',
      title: '2 Days Until Christmas!',
      meta: '23 Dec 2026 · 725 views',
      desc: 'Luke 2:11',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhRj6deObtL/',
      detail: [
        'With two days to go until Christmas, this short countdown reel points us back to the heart of the season: the greatest gift was not placed under a tree — He was laid in a manger (Luke 2:7).',
        'On the night Jesus was born, an angel brought the shepherds “good tidings of great joy, which shall be to all people” (Luke 2:10). The good news was not for a select few; it was for all people, then and now.',
        'The angel’s message is the verse at the centre of this reel: “For unto you is born this day in the city of David a Saviour, which is Christ the Lord” (Luke 2:11). Jesus was born in Bethlehem, the city of David, just as Micah had foretold centuries earlier (Micah 5:2).',
        'He is called Saviour because He came to save His people from their sins (Matthew 1:21), and Christ the Lord because He is God’s promised, anointed King. The baby in the manger is both a gift to receive and a Lord to worship.',
        'As Christmas draws near, may your home be filled with His peace, your heart with His joy, and your family with His love. Take a moment today to thank God for the gift of Jesus.'
      ],
      verse: '“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.” — Luke 2:11 (KJV)',
      question: 'What are you most thankful for this Christmas — 1. Jesus, our Saviour, 2. family together, 3. God’s provision, or 4. peace in your heart?',
      points: [
        'The greatest gift was laid in a manger, not placed under a tree (Luke 2:7).',
        'The angel’s good tidings of great joy are for all people (Luke 2:10).',
        'Jesus was born in Bethlehem, the city of David (Luke 2:11; Micah 5:2).',
        'He is Saviour and Christ the Lord (Luke 2:11; Matthew 1:21).'
      ]
    },
    {
      id: 'joseph-earthly-father',
      title: 'Joseph: Earthly Father of Jesus',
      meta: '22 Dec 2026 · 310 views',
      desc: 'Matthew 1–2 · Luke 2',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhQN8opvJvL/',
      detail: [
        'Joseph never speaks a single recorded word in the Bible — yet his quiet obedience changed history. This one-page Bible study looks at Joseph, the earthly father of Jesus, a righteous and obedient guardian in Matthew 1–2 and Luke 2.',
        'His name comes from the Hebrew Yosef, meaning “May He Add” or “God Will Increase”. A descendant of King David (Matthew 1:1–16), Joseph was entrusted with raising the promised Messiah — a humble carpenter given an extraordinary responsibility (Matthew 13:55).',
        'When he learned Mary was with child, Joseph was righteous yet merciful: unwilling to make her a public example, he planned to put her away quietly (Matthew 1:19). Then God spoke to him in a dream, and Joseph obeyed without delay — he took Mary as his wife and named the child Jesus (Matthew 1:20–25).',
        'His obedience kept protecting the family. Warned in a dream, Joseph rose by night and fled with Mary and Jesus to Egypt, escaping Herod (Matthew 2:13–15), and later brought them back and settled in Nazareth (Matthew 2:19–23). He also led his family in worship, going up to Jerusalem for the Passover (Luke 2:41).',
        'Joseph teaches us to let mercy guide justice, to obey God without delay or debate, to protect those entrusted to us, and to stay humble in unseen work. Quiet faithfulness, done day after day, is never small in God’s hands.'
      ],
      verse: '“Then Joseph being raised from sleep did as the angel of the Lord had bidden him, and took unto him his wife.” — Matthew 1:24 (KJV)',
      question: 'Which lesson from Joseph speaks to you most — 1. mercy with justice, 2. prompt obedience, 3. protecting those entrusted to you, or 4. humility in unseen work?',
      points: [
        'Righteous and merciful — Joseph would not shame Mary (Matthew 1:19).',
        'Prompt obedience — he did as the angel commanded (Matthew 1:24).',
        'Protector and provider — he fled to Egypt and brought the family home safely (Matthew 2:13–23).',
        'Humble and faithful — a carpenter who led his family in worship (Matthew 13:55; Luke 2:41).'
      ]
    },
    {
      id: 'christmas-timeline',
      title: 'The First Christmas Timeline',
      meta: '21 Dec 2026 · 3.4K views',
      desc: 'Luke 2 & Matthew 1',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: 'https://www.instagram.com/reel/DhNpKYFP9mE/',
      detail: [
        'Every step from Nazareth to Bethlehem was guided by God’s hand — even when the road looked uncertain. The first Christmas did not happen by chance: each step was planned by God long before, and each person had to trust Him one step at a time.',
        'It began in Nazareth, where the angel Gabriel visited Mary with astonishing news: she would conceive and bear a son, and call His name Jesus (Luke 1:26–38). Mary’s answer was simple faith — “Be it unto me according to thy word.”',
        'Joseph, troubled and unsure, was reassured by God in a dream: “Fear not to take unto thee Mary thy wife: for that which is conceived in her is of the Holy Ghost” (Matthew 1:18–25). Joseph obeyed, trusting God’s word over his own understanding.',
        'Then came the long journey. Because of the Roman census, Mary and Joseph travelled to Bethlehem, the city of David — exactly where the prophet Micah had said the Ruler of Israel would be born (Micah 5:2). There, in humble surroundings, Jesus was born and laid in a manger (Luke 2:1–7).',
        'If your current season feels confusing or heavy, remember how the first Christmas unfolded: God was working behind every step, every detour, and every quiet act of obedience. He is guiding your steps today too.'
      ],
      verse: '“And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger.” — Luke 2:7 (KJV)',
      question: 'Which step speaks to you most — 1. Gabriel’s announcement, 2. Joseph’s dream, 3. the journey to Bethlehem, or 4. the manger?',
      points: [
        'Gabriel announces the good news to Mary (Luke 1:26–38).',
        'Joseph receives God’s reassurance in a dream (Matthew 1:18–25).',
        'Mary and Joseph journey to Bethlehem, where Jesus is born and laid in a manger (Luke 2:1–7).',
        'Which step speaks to you most — the announcement, the dream, the journey, or the manger?'
      ]
    },
    {
      id: 'abraham',
      title: "3 Reminders from Abraham's Life",
      meta: '20 Dec 2026 · 1.5K views',
      desc: 'Hebrews 11:8 · Genesis 12–25 · James 2:23',
      cat: 'genesis',
      bg: '#f7efd9',
      accent: '#0e223d',
      tag: 'FATHER OF FAITH',
      url: "https://www.instagram.com/reel/DhLEVlIPlXk/",
      detail: [
        "Abraham is called the father of faith — not because his life was easy, but because he kept trusting God through every season of it. This reel shares three reminders from his story for anyone walking by faith today.",
        "First, trust the Guide, not the map. When God called Abraham to leave his country, he obeyed and went out, not knowing where he was going (Hebrews 11:8; Genesis 12:1–4). Faith does not need the whole route explained — it needs confidence in the One who leads.",
        "Second, mistakes do not cancel God's promises. Abraham stumbled more than once, yet God's covenant with him stood firm (Genesis 15; Genesis 17). Our detours do not have the final word over God's faithfulness.",
        "Third, surrender what you love most. On Mount Moriah, Abraham placed Isaac on the altar, trusting that God would provide — and God did, with a ram in the thicket (Genesis 22:1–14). Abraham named the place Jehovah-jireh: the LORD will provide.",
        "Whatever step of faith is in front of you today, Abraham's life says the same thing three ways: God can be trusted."
      ],
      verse: "“By faith Abraham, when he was called to go out into a place which he should after receive for an inheritance, obeyed; and he went out, not knowing whither he went.” — Hebrews 11:8 (KJV)",
      question: "Which reminder do you need most today — 1. stepping out in faith, 2. grace after mistakes, or 3. surrender?",
      points: [
        '1. Trust the Guide, not the map — Abraham obeyed before knowing where he was going (Hebrews 11:8).',
        '2. Mistakes do not cancel God’s promises — God’s faithfulness outlasted Abraham’s detours.',
        '3. Surrender what you love most — God provides the ram in the thicket (Genesis 22:14).'
      ]
    },
    {
      id: 'prophecies',
      title: '4 Christmas Prophecies Fulfilled in Jesus',
      meta: '19 Dec 2026 · 433 views',
      desc: 'Genesis 3:15 · Isaiah 7:14 · Micah 5:2 · Isaiah 9:6',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#e4ba59',
      tag: 'CHRISTMAS',
      url: "https://www.instagram.com/reel/DhIflk-Pt5J/",
      detail: [
        "Hundreds of years before Bethlehem, God wrote the Christmas story in advance — and kept every single promise. This reel looks at four Old Testament prophecies that were fulfilled in Jesus.",
        "In the Garden of Eden, after the fall, God promised that the seed of the woman would crush the serpent's head (Genesis 3:15). In the fullness of time, God sent forth His Son, born of a woman (Galatians 4:4).",
        "Through Isaiah, God promised a virgin-born son called Immanuel — God with us (Isaiah 7:14). Matthew tells us this was fulfilled in Jesus: “they shall call his name Emmanuel, which being interpreted is, God with us” (Matthew 1:22–23).",
        "Micah named the very town: “But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel” (Micah 5:2) — and Jesus was born in Bethlehem (Luke 2:4–7).",
        "And Isaiah saw the child Himself: “For unto us a child is born, unto us a son is given… and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace” (Isaiah 9:6). Christmas is proof that God keeps His word."
      ],
      verse: "“For unto us a child is born, unto us a son is given… and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.” — Isaiah 9:6 (KJV)",
      question: "Which prophecy amazes you most — 1. Genesis 3:15, 2. Isaiah 7:14, 3. Micah 5:2, or 4. Isaiah 9:6?",
      points: [
        'Genesis 3:15 — Promised seed who crushes evil (Galatians 4:4).',
        'Isaiah 7:14 — Virgin-born Immanuel, God with us (Matthew 1:23).',
        'Micah 5:2 — Born in little Bethlehem (Luke 2:4–7).',
        'Isaiah 9:6 — Wonderful Counsellor & Prince of Peace.'
      ]
    },
    {
      id: 'redsea',
      title: 'God Walks You Through the Sea',
      meta: '17 Dec 2026 · 267 views',
      desc: 'Exodus 14 · Isaiah 43:19',
      cat: 'prayer',
      bg: '#144c63',
      accent: '#f7d58b',
      tag: 'HE PARTED IT',
      url: "https://www.instagram.com/reel/DhDc5syv-jt/",
      detail: [
        "Stop praying only for God to remove the sea — sometimes the miracle is watching Him walk you through it. This reel is for anyone standing between a problem behind them and an impossible sea in front of them.",
        "Israel stood trapped: Pharaoh's army behind, the Red Sea ahead. Moses told the people, “Fear ye not, stand still, and see the salvation of the LORD” (Exodus 14:13). Then God parted the waters, and Israel walked through on dry ground (Exodus 14:21–22).",
        "God did not airlift them over the sea. He made a road through the middle of it — and the very waters that threatened them became the place of their deliverance.",
        "The same God promises, “Behold, I will do a new thing… I will even make a way in the wilderness, and rivers in the desert” (Isaiah 43:19). Your sea is not the end of your story."
      ],
      verse: "“Fear ye not, stand still, and see the salvation of the LORD, which he will shew to you to day.” — Exodus 14:13 (KJV)",
      question: "What sea are you facing — 1. fear, 2. waiting, 3. a closed door, or 4. something else?",
      points: [
        'Sometimes God does not remove the sea — He parts it so you walk through on dry ground.',
        'Stand still and see the salvation of the LORD (Exodus 14:13).'
      ]
    },
    {
      id: 'moses8',
      title: '8 Lessons from Moses',
      meta: '15 Dec 2026 · 1.8K views',
      desc: 'For when you feel unqualified',
      cat: 'study',
      bg: '#5c3c1e',
      accent: '#f3d085',
      tag: '8 LESSONS',
      url: "https://www.instagram.com/reel/Dg-TRBSPxem/",
      detail: [
        "Moses told God he wasn't qualified — and still led a nation to freedom. This reel shares eight lessons from Moses for anyone who feels too weak, too slow of speech, or too ordinary for what God is asking.",
        "At the burning bush, Moses argued with God: “Who am I, that I should go unto Pharaoh?” God's answer was not a list of Moses' strengths, but a promise: “Certainly I will be with thee” (Exodus 3:11–12). God's presence, not our résumé, is the qualification.",
        "God asked Moses, “What is that in thine hand?” (Exodus 4:2). A simple shepherd's staff, surrendered to God, became the instrument of miracles. God loves to use ordinary things placed in His hands.",
        "Moses' story also teaches persistence through setbacks, intercession for others, and finishing well even when we only see the promise from a distance (Deuteronomy 34:1–5). Feeling unqualified is often exactly where God's calling begins."
      ],
      verse: "“And he said, Certainly I will be with thee.” — Exodus 3:12 (KJV)",
      question: "Which lesson do you need — 1. God is with me, 2. use what is in my hand, 3. don't give up, or 4. pray for others?",
      points: [
        'God calls ordinary, reluctant people and says “Certainly I will be with thee” (Exodus 3:12).',
        'What is in your hand? God uses simple staff-sized obedience.'
      ]
    },
    {
      id: 'waiting6',
      title: '6 Waiting Stories, One Faithful God',
      meta: '13 Dec 2026 · 284 views',
      desc: 'Psalm 130:5',
      cat: 'prayer',
      bg: '#1b3554',
      accent: '#e4ba59',
      tag: "GOD'S TIMING",
      url: "https://www.instagram.com/reel/Dg0ACK6Pk9f/",
      detail: [
        "Different people. Different seasons. Same faithful God. This reel looks at six waiting stories in the Bible — Abraham, Hannah, Joseph, David, Daniel and Ruth — and the God who kept every promise in His time.",
        "Abraham waited decades for Isaac. Hannah wept and prayed for a child before Samuel was born (1 Samuel 1). Joseph waited through pit and prison. David was anointed king long before he wore the crown. Daniel waited in exile, and Ruth waited in loss before redemption came.",
        "None of their waiting seasons were wasted. God was preparing people, places and timing that they could not see — and He was faithful in every single story.",
        "If you are waiting today, you are in good company. “I wait for the LORD, my soul doth wait, and in his word do I hope” (Psalm 130:5). Delay is not denial when God is the one keeping the calendar."
      ],
      verse: "“I wait for the LORD, my soul doth wait, and in his word do I hope.” — Psalm 130:5 (KJV)",
      question: "Which waiting story speaks to you — 1. Abraham, 2. Hannah, 3. Joseph, 4. David, 5. Daniel, or 6. Ruth?",
      points: [
        'Abraham, Hannah, Joseph, David, Daniel, Ruth — six waiting seasons, one covenant-keeping God.',
        '“I wait for the LORD, my soul doth wait, and in his word do I hope.” (Psalm 130:5)'
      ]
    },
    {
      id: 'miracles',
      title: 'The Same Jesus, Still Doing Miracles',
      meta: '11 Dec 2026 · 432 views',
      desc: 'He sees, He acts, He restores',
      cat: 'prayer',
      bg: '#f2ead9',
      accent: '#c45531',
      tag: 'JESUS MIRACLES',
      url: "https://www.instagram.com/reel/Dg0AHnzvO18/",
      detail: [
        "He didn't stop doing miracles when the Gospels ended. The same Jesus who calmed storms, healed the sick and raised the dead is alive and at work today.",
        "In the Gospels, Jesus saw people with compassion before He acted with power. He saw the widow, the leper, the blind and the broken — and He restored them. He still sees, He still acts, He still restores.",
        "“Jesus Christ the same yesterday, and to day, and for ever” (Hebrews 13:8). His character has not changed, His power has not faded, and His heart toward you has not cooled.",
        "Bring Him the need you have been carrying quietly. The Jesus of the Bible is the Jesus of today."
      ],
      verse: "“Jesus Christ the same yesterday, and to day, and for ever.” — Hebrews 13:8 (KJV)",
      question: "What miracle are you trusting Jesus for — 1. healing, 2. provision, 3. restoration, or 4. a breakthrough?",
      points: [
        'He saw the need with compassion, showed His power in love, and brought lasting hope.',
        'Jesus Christ the same yesterday, and to day, and for ever (Hebrews 13:8).'
      ]
    },
    {
      id: 'joseph',
      title: "Joseph's Forgotten Pause",
      meta: '9 Dec 2026 · 260 views',
      desc: 'Genesis 37–41 · Delay is not denial',
      cat: 'genesis',
      bg: '#18304d',
      accent: '#e4ba59',
      tag: 'PIT → PALACE',
      url: "https://www.instagram.com/reel/Dgu2eymPDCS/",
      detail: [
        "Send this to someone stuck in a waiting season: what looks like a delay is never a denial with God. Joseph's story moves from promise to pit, prison, pause — and finally palace.",
        "Joseph received dreams from God as a young man (Genesis 37), then was sold by his brothers, falsely accused, and forgotten in prison. Even the cupbearer he helped forgot him for two full years (Genesis 40:23; 41:1).",
        "But God was using every hidden year to prepare character strong enough for the calling. When Pharaoh dreamed, Joseph was ready — and in one day he moved from prison to palace (Genesis 41).",
        "Joseph could later say, “Ye thought evil against me; but God meant it unto good” (Genesis 50:20). Your forgotten pause may be God's preparation room."
      ],
      verse: "“But as for you, ye thought evil against me; but God meant it unto good.” — Genesis 50:20 (KJV)",
      question: "Where are you right now — 1. the promise, 2. the pit, 3. the pause, or 4. the palace?",
      points: [
        'Promise → Pit → Prison → Pause → Palace.',
        'God used every hidden year to prepare character strong enough for the calling.'
      ]
    },
    {
      id: 'fruits9',
      title: '9 Fruits of the Spirit',
      meta: '7 Dec 2026 · 416 views',
      desc: 'Galatians 5:22–23',
      cat: 'study',
      bg: '#13463d',
      accent: '#f0c76e',
      tag: 'GALATIANS 5:22',
      url: "https://www.instagram.com/reel/Dgps4ODPBdy/",
      detail: [
        "Be honest — out of all nine fruits of the Spirit, which one is God stretching in you the most right now? Paul lists them in Galatians 5:22–23: love, joy, peace, longsuffering, gentleness, goodness, faith, meekness and temperance.",
        "These are called the fruit of the Spirit, not the works of the flesh — they grow as we abide in Christ and walk in the Spirit, not by straining in our own strength (Galatians 5:16, 25).",
        "Notice it is one fruit with nine flavours: the Spirit produces the whole character of Jesus in us, not just the parts we find easy. The fruit we lack most often shows where God is pruning and growing us.",
        "Against such there is no law. Ask the Holy Spirit today to grow His fruit in the exact place you feel weakest."
      ],
      verse: "“But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance: against such there is no law.” — Galatians 5:22–23 (KJV)",
      question: "Which fruit is God growing in you — love, joy, peace, patience, gentleness, goodness, faith, meekness, or self-control?",
      points: [
        'Love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance — nine facets of one Spirit-filled life.'
      ]
    },
    {
      id: 'disciple',
      title: 'Disciple vs Apostle',
      meta: '5 Dec 2026 · 806 views',
      desc: 'What is the difference?',
      cat: 'study',
      bg: '#123a31',
      accent: '#e4ba59',
      tag: 'STUDY CHART',
      url: "https://www.instagram.com/reel/DgkjUxwvrjT/",
      detail: [
        "All apostles were disciples — but not all disciples were apostles. This study reel explains the difference between two words we often use as if they mean the same thing.",
        "A disciple (Greek: mathetes) is a learner — a follower who sits at the feet of a teacher and becomes like him. Jesus called many disciples, and His final commission was to make disciples of all nations (Matthew 28:19).",
        "An apostle (Greek: apostolos) is one who is sent out — a commissioned messenger. Jesus chose twelve apostles from among His disciples and sent them to preach and heal (Luke 6:13; Mark 3:14).",
        "Every believer is called to be a disciple first: learning, following, obeying. From that place of following, God sends us out with His message. Which one are you growing in today?"
      ],
      verse: "“And when it was day, he called unto him his disciples: and of them he chose twelve, whom also he named apostles.” — Luke 6:13 (KJV)",
      question: "Did you know the difference — 1. yes, clearly, 2. roughly, or 3. this is new to me?",
      points: [
        'Disciple (mathetes): a learner/follower of Jesus.',
        'Apostle (apostolos): a sent-out messenger commissioned by Christ.'
      ]
    },
    {
      id: 'disciples13',
      title: "13 Disciples? Lessons from Jesus' Followers",
      meta: '3 Dec 2026 · 825 views',
      desc: 'Doubters, hotheads and quiet servants',
      cat: 'study',
      bg: '#233044',
      accent: '#e4ba59',
      tag: '12 + PAUL',
      url: "https://www.instagram.com/reel/DgfZwHEPf1F/",
      detail: [
        "Jesus didn't pick flawless people — He picked doubters, hotheads and quiet servants. This reel looks at the twelve apostles, and Paul, and the lessons their ordinary lives teach us.",
        "Peter was impulsive, Thomas doubted, Matthew was a tax collector, Simon was a zealot, and James and John wanted fire from heaven. Yet Jesus called them, trained them, and changed the world through them.",
        "Paul, who once persecuted the church, became the apostle to the Gentiles by grace (1 Corinthians 15:9–10). If God could use them, He can use you.",
        "Grace does not look for perfect people; it makes ordinary followers bold. Your background is not a barrier to God's calling."
      ],
      verse: "“But by the grace of God I am what I am: and his grace which was bestowed upon me was not in vain.” — 1 Corinthians 15:10 (KJV)",
      question: "Which follower do you relate to — 1. Peter, 2. Thomas, 3. Matthew, 4. John, or 5. Paul?",
      points: [
        'Jesus chose fishermen, tax collectors, doubters, and zealots — reminding us grace makes ordinary followers bold.'
      ]
    },
    {
      id: 'pray9',
      title: '9 Reasons to Keep Praying',
      meta: '1 Dec 2026 · 3.9K views',
      desc: 'God still answers',
      cat: 'prayer',
      bg: '#281d38',
      accent: '#f3cf7a',
      tag: 'KEEP PRAYING',
      url: "https://www.instagram.com/reel/DgaQKFFvKEF/",
      detail: [
        "If you've been tempted to stop praying lately, pause and read all nine of these. God still answers prayer — and Scripture is full of witnesses.",
        "Elijah prayed and rain stopped and started (James 5:17–18). Hannah prayed through tears and received Samuel (1 Samuel 1). Hezekiah prayed and God added fifteen years to his life (2 Kings 20). Daniel prayed and angels were sent (Daniel 10).",
        "The early church prayed and prison doors opened for Peter (Acts 12). Paul prayed and sang in prison, and an earthquake set captives free (Acts 16). Again and again, prayer moved what people could not.",
        "Your whispered prayer is heard by the same God. Do not stop now — the answer may be closer than you think."
      ],
      verse: "“The effectual fervent prayer of a righteous man availeth much.” — James 5:16 (KJV)",
      question: "Which prayer story encourages you — 1. Elijah, 2. Hannah, 3. Hezekiah, 4. Daniel, or 5. the early church?",
      points: [
        'Elijah, Hannah, Hezekiah, Daniel, Paul, the Early Church — nine witnesses that God hears every whispered prayer.'
      ]
    },
    {
      id: 'december',
      title: 'Hello, December',
      meta: '30 Nov 2026 · 4K views',
      desc: 'A blessing for the new month',
      cat: 'christmas',
      bg: '#0e223d',
      accent: '#ffffff',
      tag: 'BLESSING',
      url: "https://www.instagram.com/reel/DgY5oD5yzBQ/",
      detail: [
        "Hello, December! A new month, and the month we celebrate the greatest gift ever given — Emmanuel, God with us.",
        "December can be busy and noisy, but it is also an invitation to slow down and wonder again at the manger: God became flesh and dwelt among us (John 1:14).",
        "May this month bring quiet wonder, peace around your family table, and fresh awe at Jesus — the reason for the season. May your home be filled with His presence and your heart with His peace.",
        "“For unto you is born this day in the city of David a Saviour, which is Christ the Lord” (Luke 2:11). Merry Christmas from Bible Buddies!"
      ],
      verse: "“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.” — Luke 2:11 (KJV)",
      question: "What are you praying for this December — 1. peace, 2. family, 3. healing, or 4. a fresh start?",
      points: [
        'May December bring quiet wonder, peace around your family table, and fresh awe at Emmanuel — God with us.'
      ]
    }
,
    {
      id: "women-of-bible",
      title: "10 Women of the Bible",
      meta: "29 Nov 2026 · 2.1K views",
      desc: "Your season isn't wasted",
      cat: "study",
      bg: "#0e223d",
      accent: "#e4ba59",
      tag: "10 WOMEN",
      url: "https://www.instagram.com/reel/DgVGiv7PJyM/",
      detail: [
        "Your season isn't wasted — God is still writing your testimony. This reel looks at ten women of the Bible whose stories show that God works through waiting, wilderness, and unlikely beginnings.",
        "Sarah learned that nothing is too hard for the LORD when Isaac was born in her old age (Genesis 18:14; 21:1–2). Hagar met God in the wilderness and called Him the God who sees her (Genesis 16:13). Rahab's past did not disqualify her — she is named in the family line of Jesus (Joshua 2; Matthew 1:5).",
        "Hannah poured out her soul in prayer and God answered with Samuel (1 Samuel 1). Ruth's loyalty led her to redemption (Ruth 1:16–17), Esther's courage saved her people (Esther 4:14), and Mary trusted God's word at the annunciation (Luke 1:38).",
        "Whatever season you are in — waiting like Sarah, unseen like Hagar, or praying like Hannah — the same God is writing your story too."
      ],
      verse: "“Is any thing too hard for the LORD?” — Genesis 18:14 (KJV)",
      question: "Which woman's story speaks to you — 1. Sarah, 2. Hagar, 3. Rahab, 4. Hannah, or 5. Ruth?",
      points: [
        "Sarah — nothing is too hard for God (Genesis 18:14).",
        "Hagar — God sees you in the wilderness (Genesis 16:13).",
        "Rahab — your past doesn't disqualify you (Matthew 1:5).",
        "Hannah — God answers heartfelt prayer (1 Samuel 1)."
      ]
    },
    {
      id: "jeremiah-2911",
      title: "God's Plans for You — Jeremiah 29:11",
      meta: "27 Nov 2026 · 1.7K views",
      desc: "Jeremiah 29:11 · Hope & future",
      cat: "prayer",
      bg: "#144c63",
      accent: "#f7d58b",
      tag: "HOPE & FUTURE",
      url: "https://www.instagram.com/reel/DgRFk8rvU8f/",
      detail: [
        "Disappointment can make us wonder if God has forgotten us. Through the prophet Jeremiah, God spoke to His people in exile in Babylon — people who felt their story was over — and assured them it was not.",
        "“For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end” (Jeremiah 29:11). Even in a place they never chose, God's plans for them were good.",
        "God also invited them to seek Him with all their heart, promising, “ye shall find me” (Jeremiah 29:12–13). His plans unfold as we draw near to Him, even before circumstances change.",
        "Your present chapter is not the whole book. The God who held Israel's future in exile holds yours too — plans of peace, hope, and a future."
      ],
      verse: "“For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.” — Jeremiah 29:11 (KJV)",
      question: "What do you need most today — 1. peace, 2. hope, 3. direction, or 4. patience to wait?",
      points: [
        "God spoke hope to exiles in Babylon (Jeremiah 29).",
        "His thoughts toward you are peace, not evil (v.11).",
        "Seek Him with all your heart and find Him (v.13)."
      ]
    },
    {
      id: "biblical-feasts",
      title: "The 7 Biblical Feasts",
      meta: "27 Nov 2026 · 6.2K views",
      desc: "Leviticus 23 · All point to Jesus",
      cat: "study",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "7 FEASTS",
      url: "https://www.instagram.com/reel/DgP8-I9vPTS/",
      detail: [
        "In Leviticus 23, God gave Israel seven appointed feasts — and every one of them points to Jesus. This reel walks through all seven and where they are fulfilled.",
        "The four spring feasts were fulfilled at Christ's first coming: Passover, when Jesus our Passover Lamb was sacrificed (1 Corinthians 5:7); Unleavened Bread, picturing His sinless burial; Firstfruits, fulfilled in His resurrection as “the firstfruits of them that slept” (1 Corinthians 15:20); and Pentecost, when the Holy Spirit was poured out (Acts 2).",
        "The three autumn feasts still await their full fulfilment: Trumpets, the Day of Atonement, and Tabernacles — pointing ahead to Christ's return, final atonement, and God dwelling with His people forever (Revelation 21:3).",
        "The feasts are not random rituals; they are God's calendar of redemption, written centuries in advance. Jesus is the centre of every one."
      ],
      verse: "“For even Christ our passover is sacrificed for us.” — 1 Corinthians 5:7 (KJV)",
      question: "Which feast amazed you most — 1. Passover, 2. Firstfruits, 3. Pentecost, or 4. Tabernacles?",
      points: [
        "4 spring feasts fulfilled in Jesus (Leviticus 23).",
        "Passover — Christ our Passover Lamb (1 Cor 5:7).",
        "Firstfruits — His resurrection (1 Cor 15:20).",
        "3 autumn feasts await fulfilment."
      ]
    },
    {
      id: "proverbs-3",
      title: "Trust in the LORD — Proverbs 3:5–6",
      meta: "25 Nov 2026 · 1.1K views",
      desc: "Proverbs 3:5–6 · Trust Him fully",
      cat: "prayer",
      bg: "#281d38",
      accent: "#f3cf7a",
      tag: "TRUST HIM",
      url: "https://www.instagram.com/reel/DgL7_kPvqI5/",
      detail: [
        "When the road ahead is unclear, Proverbs gives us one of the Bible's most loved promises: trust in the LORD with all your heart, and He will direct your paths.",
        "“Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths” (Proverbs 3:5–6). Whole-hearted trust means not leaning on our own limited view of things.",
        "Acknowledging God in all our ways — work, family, decisions, and delays — invites His guidance into every part of life, not just the spiritual parts.",
        "You don't need to see the whole path today. Trust the Guide, acknowledge Him in the next step, and He will make the way straight."
      ],
      verse: "“Trust in the LORD with all thine heart; and lean not unto thine own understanding.” — Proverbs 3:5 (KJV)",
      question: "Where do you need God's direction — 1. family, 2. work, 3. health, or 4. a big decision?",
      points: [
        "Trust with all your heart (Proverbs 3:5).",
        "Don't lean on your own understanding.",
        "Acknowledge Him in all your ways (v.6).",
        "He shall direct your paths."
      ]
    },
    {
      id: "ten-commandments",
      title: "The 10 Commandments",
      meta: "25 Nov 2026 · 120K views",
      desc: "Exodus 20 · God's timeless rules",
      cat: "study",
      bg: "#5c3c1e",
      accent: "#f3d085",
      tag: "EXODUS 20",
      url: "https://www.instagram.com/reel/DgKzWB1v6SU/",
      detail: [
        "Are the Ten Commandments timeless rules — or a mirror for the heart? Given by God to Moses on Mount Sinai (Exodus 20), they show us both who God is and who we are.",
        "The first four commandments teach us to love God: no other gods, no idols, honour His name, and remember the Sabbath (Exodus 20:3–11). The last six teach us to love others: honour parents, and do not murder, commit adultery, steal, lie, or covet (Exodus 20:12–17).",
        "Jesus summed up the whole law in two commands — love God with all your heart, and love your neighbour as yourself (Matthew 22:37–40). The commandments are love, written in stone.",
        "The law also shows us our need of a Saviour, for none of us has kept it perfectly (Romans 3:23; Galatians 3:24). That is why Jesus came — to fulfil the law and give us new hearts."
      ],
      verse: "“Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind.” — Matthew 22:37 (KJV)",
      question: "Which commandment challenges you most — 1. putting God first, 2. honouring parents, 3. truthfulness, or 4. contentment?",
      points: [
        "1–4: loving God (Exodus 20:3–11).",
        "5–10: loving others (Exodus 20:12–17).",
        "Jesus summed them up in two loves (Matt 22:37–40).",
        "The law mirrors our need of a Saviour."
      ]
    },
    {
      id: "twelve-tribes",
      title: "The 12 Tribes of Israel",
      meta: "23 Nov 2026 · 80K views",
      desc: "Genesis 49 · Twelve tribes",
      cat: "genesis",
      bg: "#18304d",
      accent: "#e4ba59",
      tag: "12 TRIBES",
      url: "https://www.instagram.com/reel/DgFgDiFv7e7/",
      detail: [
        "One family, twelve callings. On his deathbed, Jacob blessed his twelve sons, and each blessing became the destiny of a tribe of Israel (Genesis 49). Tap save — you'll want this list.",
        "Reuben was the firstborn; Simeon was marked by zeal; Levi was set apart for the priesthood, serving in the temple (Numbers 18). Judah received the kingship — “the sceptre shall not depart from Judah” (Genesis 49:10) — and from Judah's line came King David, and ultimately Jesus.",
        "Dan would judge his people, Naphtali was like a deer let loose, Gad would overcome, Asher would bring royal dainties, Issachar was strong for labour, and Zebulun dwelt by the sea (Genesis 49:13–21).",
        "Joseph was a fruitful bough by a well, blessed above all (Genesis 49:22–26), and Benjamin, the youngest, was a ravenous wolf (Genesis 49:27). Twelve different sons, twelve different callings — one covenant family."
      ],
      verse: "“The sceptre shall not depart from Judah, nor a lawgiver from between his feet, until Shiloh come.” — Genesis 49:10 (KJV)",
      question: "Which tribe's blessing speaks to you — 1. Judah, 2. Levi, 3. Joseph, or 4. Benjamin?",
      points: [
        "Jacob blessed 12 sons in Genesis 49.",
        "Levi — priesthood; Judah — kingship and Jesus' line.",
        "Joseph — fruitfulness; Benjamin — the youngest.",
        "One family, twelve callings."
      ]
    },
    {
      id: "lost-sheep",
      title: "He Left the 99 — The Lost Sheep",
      meta: "21 Nov 2026 · 507 views",
      desc: "Luke 15:1–7 · He seeks the one",
      cat: "prayer",
      bg: "#f7efd9",
      accent: "#0e223d",
      tag: "HE LEFT THE 99",
      url: "https://www.instagram.com/reel/DgAWf1WPld2/",
      detail: [
        "What kind of shepherd leaves ninety-nine sheep to search for one? The kind Jesus described in Luke 15 — because to Him, the one who is lost matters.",
        "“What man of you, having an hundred sheep, if he lose one of them, doth not leave the ninety and nine in the wilderness, and go after that which is lost, until he find it?” (Luke 15:4). He searches until He finds — He does not give up.",
        "And when He finds it, He lays it on His shoulders rejoicing, and calls His friends to celebrate (Luke 15:5–6). Heaven rejoices over one sinner who repents (Luke 15:7).",
        "If you feel far from God today, this parable is for you. The Good Shepherd is seeking you, and He will carry you home."
      ],
      verse: "“Likewise joy shall be in heaven over one sinner that repenteth, more than over ninety and nine just persons, which need no repentance.” — Luke 15:7 (KJV)",
      question: "Who needs this reminder — 1. me, 2. a family member, 3. a friend, or 4. someone who drifted away?",
      points: [
        "The shepherd seeks the one lost sheep (Luke 15:4).",
        "He searches until He finds it.",
        "He carries it home rejoicing (v.5).",
        "Heaven rejoices over one who repents (v.7)."
      ]
    },
    {
      id: "isaac-rebekah",
      title: "Isaac & Rebekah — A Love Story God Wrote",
      meta: "20 Nov 2026 · 554 views",
      desc: "Genesis 24 · God guides the way",
      cat: "genesis",
      bg: "#f2ead9",
      accent: "#c45531",
      tag: "GENESIS 24",
      url: "https://www.instagram.com/reel/Df9xsSJvnqy/",
      detail: [
        "Some love stories are written by God Himself. Genesis 24 tells how Abraham sent his servant to find a wife for Isaac — and how God guided every step.",
        "The servant prayed for a sign at the well: the right woman would offer water to him and his camels (Genesis 24:12–14). Before he finished praying, Rebekah came and did exactly that (Genesis 24:15–20).",
        "Rebekah chose to go, saying “I will go” (Genesis 24:58), and Isaac met her in the field at evening. He took her as his wife, loved her, and was comforted after his mother Sarah's death (Genesis 24:67).",
        "God still guides those who seek Him in prayer. The servant's testimony stands: “I being in the way, the LORD led me” (Genesis 24:27)."
      ],
      verse: "“I being in the way, the LORD led me to the house of my master's brethren.” — Genesis 24:27 (KJV)",
      question: "What do you love most here — 1. the servant's prayer, 2. Rebekah's kindness, 3. her courage to go, or 4. God's timing?",
      points: [
        "Abraham's servant prayed at the well (Gen 24:12–14).",
        "Rebekah offered water to man and camels (v.15–20).",
        "“I will go” — her courageous yes (v.58).",
        "Isaac loved her and was comforted (v.67)."
      ]
    },
    {
      id: "inri",
      title: "What Does INRI Mean?",
      meta: "19 Nov 2026 · 38K views",
      desc: "John 19:19–22 · Jesus, King",
      cat: "study",
      bg: "#0e223d",
      accent: "#e4ba59",
      tag: "INRI",
      url: "https://www.instagram.com/reel/Df7M3Ucv5vl/",
      detail: [
        "You've seen these four letters above the cross in paintings and churches — INRI. But what do they actually mean?",
        "When Jesus was crucified, Pilate wrote a title and put it on the cross: “JESUS OF NAZARETH THE KING OF THE JEWS” (John 19:19). It was written in Hebrew, Greek, and Latin, so everyone could read it (John 19:20).",
        "INRI is the Latin abbreviation: Iesus Nazarenus Rex Iudaeorum — Jesus of Nazareth, King of the Jews. The chief priests asked Pilate to change it, but he refused: “What I have written I have written” (John 19:22).",
        "Meant as mockery, the sign told the truth. The crucified Jesus truly is the King — not only of the Jews, but of all who believe."
      ],
      verse: "“And Pilate wrote a title, and put it on the cross. And the writing was, JESUS OF NAZARETH THE KING OF THE JEWS.” — John 19:19 (KJV)",
      question: "Did you know INRI's meaning — 1. yes, 2. partly, or 3. this is new to me?",
      points: [
        "INRI = Iesus Nazarenus Rex Iudaeorum.",
        "“Jesus of Nazareth, King of the Jews” (John 19:19).",
        "Written in Hebrew, Greek and Latin (v.20).",
        "Pilate refused to change it (v.22)."
      ]
    },
    {
      id: "sarah-legacy",
      title: "Sarah's Legacy — Genesis 23",
      meta: "18 Nov 2026 · 480 views",
      desc: "Genesis 23 · A life of faith",
      cat: "genesis",
      bg: "#144c63",
      accent: "#f7d58b",
      tag: "GENESIS 23",
      url: "https://www.instagram.com/reel/Df4oBooPo6o/",
      detail: [
        "Sarah lived 127 years — the only woman in the Bible whose age at death is recorded (Genesis 23:1). Her life was a journey of faith from Ur to Canaan, through waiting, laughter, and promise fulfilled.",
        "When Sarah died at Hebron, Abraham mourned and wept for her (Genesis 23:2). Then he purchased the cave of Machpelah from Ephron the Hittite as a burial place — the first piece of the promised land Abraham actually owned (Genesis 23:16–20).",
        "That cave became the family tomb: Abraham, Isaac, Rebekah, Leah, and Jacob were all buried there (Genesis 49:31). Sarah's burial place was a down payment on God's promise of the land.",
        "Hebrews remembers her faith: “Through faith also Sara herself received strength to conceive seed… because she judged him faithful who had promised” (Hebrews 11:11). Her legacy is faith that outlives her."
      ],
      verse: "“Through faith also Sara herself received strength to conceive seed, and was delivered of a child when she was past age, because she judged him faithful who had promised.” — Hebrews 11:11 (KJV)",
      question: "What stands out — 1. her 127 years, 2. Abraham's love, 3. the cave of Machpelah, or 4. her faith?",
      points: [
        "Sarah died at 127 years (Genesis 23:1).",
        "Abraham bought the cave of Machpelah (v.16–20).",
        "First owned piece of the promised land.",
        "Remembered for faith (Hebrews 11:11)."
      ]
    },
    {
      id: "abraham-isaac-test",
      title: "Abraham & Isaac — The Ultimate Test",
      meta: "16 Nov 2026 · 454 views",
      desc: "Genesis 22 · God will provide",
      cat: "genesis",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "GENESIS 22",
      url: "https://www.instagram.com/reel/Dfzeem-PSJ9/",
      detail: [
        "It is one of the hardest chapters in the Bible. God asked Abraham to offer Isaac — the son of promise, waited for over decades — as a burnt offering on Mount Moriah (Genesis 22:1–2).",
        "Abraham obeyed, telling his servants, “I and the lad will go yonder and worship, and come again to you” (Genesis 22:5). When Isaac asked where the lamb was, Abraham answered in faith: “My son, God will provide himself a lamb” (Genesis 22:8).",
        "At the last moment, the angel of the LORD stopped Abraham's hand, and a ram was found caught in a thicket — offered in Isaac's place (Genesis 22:11–13). Abraham called the place Jehovah-jireh: “In the mount of the LORD it shall be seen” (Genesis 22:14).",
        "This story points forward to another Father who gave His only Son, and another Lamb God provided — Jesus (John 1:29). God will provide."
      ],
      verse: "“And Abraham said, My son, God will provide himself a lamb for a burnt offering.” — Genesis 22:8 (KJV)",
      question: "What speaks to you — 1. Abraham's obedience, 2. Isaac's trust, 3. God's provision, or 4. the picture of Jesus?",
      points: [
        "God tested Abraham with Isaac (Genesis 22:1–2).",
        "“God will provide himself a lamb” (v.8).",
        "A ram in the thicket instead (v.13).",
        "Jehovah-jireh — the LORD will provide (v.14)."
      ]
    },
    {
      id: "men-of-god",
      title: "Men of God — From Adam to Paul",
      meta: "15 Nov 2026 · 778 views",
      desc: "12 men, one faithful God",
      cat: "study",
      bg: "#281d38",
      accent: "#f3cf7a",
      tag: "MEN OF GOD",
      url: "https://www.instagram.com/reel/Dfw5oX9vfhC/",
      detail: [
        "From Adam to Paul, the Bible tells the story of ordinary men used by an extraordinary God. This reel journeys through twelve of them.",
        "Adam, Noah who built the ark by faith (Hebrews 11:7), Abraham the father of faith, Isaac, Jacob, and Joseph who forgave his brothers. Moses who led Israel out of Egypt, Joshua who led them in, and David, a man after God's own heart (Acts 13:22).",
        "Solomon asked for wisdom, Daniel stood firm in exile, and Paul — once a persecutor — became the apostle to the Gentiles by grace (1 Corinthians 15:10).",
        "None of them was perfect. All of them were used. The same God who worked through them is at work in your life today."
      ],
      verse: "“I have found David the son of Jesse, a man after mine own heart, which shall fulfil all my will.” — Acts 13:22 (KJV)",
      question: "Whose story inspires you — 1. Noah, 2. Abraham, 3. Moses, 4. David, or 5. Paul?",
      points: [
        "Adam to Paul — 12 men of God.",
        "Noah built by faith (Hebrews 11:7).",
        "David, a man after God's heart (Acts 13:22).",
        "Paul, transformed by grace (1 Cor 15:10)."
      ]
    },
    {
      id: "trinity",
      title: "The Trinity — One God, Three Persons",
      meta: "14 Nov 2026 · 3.9K views",
      desc: "Father, Son & Holy Spirit",
      cat: "study",
      bg: "#5c3c1e",
      accent: "#f3d085",
      tag: "THE TRINITY",
      url: "https://www.instagram.com/reel/DfuU57NvUlk/",
      detail: [
        "One God, three Persons — Father, Son, and Holy Spirit. The Trinity is a mystery, but Scripture reveals it clearly from beginning to end.",
        "At creation, God said, “Let us make man in our image” (Genesis 1:26), and the Spirit of God moved upon the waters (Genesis 1:2). At Jesus' baptism, the Son stood in the Jordan, the Spirit descended like a dove, and the Father's voice spoke from heaven (Matthew 3:16–17).",
        "Jesus commanded baptism “in the name of the Father, and of the Son, and of the Holy Ghost” (Matthew 28:19) — one name, three Persons. And He promised the Spirit would come to dwell in believers (John 14:16–17).",
        "The Trinity means God is love within Himself, and invites us into that love: the Father sends the Son, the Son saves us, and the Spirit lives in us."
      ],
      verse: "“Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.” — Matthew 28:19 (KJV)",
      question: "Where do you see the Trinity clearest — 1. creation, 2. Jesus' baptism, 3. the Great Commission, or 4. Pentecost?",
      points: [
        "“Let us make man in our image” (Gen 1:26).",
        "Father, Son and Spirit at Jesus' baptism (Matt 3:16–17).",
        "One name: Father, Son, Holy Ghost (Matt 28:19).",
        "The Spirit dwells in believers (John 14:16–17)."
      ]
    },
    {
      id: "genesis-21",
      title: "Genesis 21 — God Keeps His Promise",
      meta: "13 Nov 2026 · 1.9K views",
      desc: "Genesis 21 · Isaac is born",
      cat: "genesis",
      bg: "#18304d",
      accent: "#e4ba59",
      tag: "GENESIS 21",
      url: "https://www.instagram.com/reel/DfrwCr_vq7p/",
      detail: [
        "After decades of waiting, Genesis 21 opens with one of the happiest sentences in Scripture: “the LORD visited Sarah as he had said, and the LORD did unto Sarah as he had spoken” (Genesis 21:1). Isaac, the promised son, was born.",
        "Sarah laughed with joy this time: “God hath made me to laugh, so that all that hear will laugh with me” (Genesis 21:6). God's promises may take time, but they never fail.",
        "The chapter also shows God's care for Hagar and Ishmael in the wilderness — He opened her eyes to a well of water and promised to make Ishmael a great nation (Genesis 21:17–20). God sees the forgotten too.",
        "It ends with Abraham's treaty with Abimelech at Beersheba, where Abraham planted a grove and called on the name of the LORD, the everlasting God (Genesis 21:33). Promise kept, people cared for, God worshipped."
      ],
      verse: "“And Sarah said, God hath made me to laugh, so that all that hear will laugh with me.” — Genesis 21:6 (KJV)",
      question: "What encourages you — 1. Isaac's birth, 2. Sarah's laughter, 3. God's care for Hagar, or 4. the Beersheba treaty?",
      points: [
        "Isaac born as God promised (Genesis 21:1–2).",
        "Sarah's laughter of joy (v.6).",
        "God provided a well for Hagar (v.19).",
        "Abraham worshipped at Beersheba (v.33)."
      ]
    },
    {
      id: "names-of-god",
      title: "The Names of God",
      meta: "12 Nov 2026 · 321K views",
      desc: "Jehovah-Jireh · Rapha · Shalom",
      cat: "study",
      bg: "#f7efd9",
      accent: "#0e223d",
      tag: "NAMES OF GOD",
      url: "https://www.instagram.com/reel/DfpKvbrPuSr/",
      detail: [
        "God reveals who He is through His names. Each name in Scripture is a promise for a different need — save this list for the day you need it.",
        "He is Jehovah-Jireh, the LORD who provides (Genesis 22:14); Jehovah-Rapha, the LORD who heals (Exodus 15:26); Jehovah-Shalom, the LORD our peace (Judges 6:24); and Jehovah-Shammah, the LORD who is there (Ezekiel 48:35).",
        "He is Jehovah-Nissi, our banner of victory (Exodus 17:15); Jehovah-Raah, our Shepherd (Psalm 23:1); and Jehovah-Tsidkenu, the LORD our righteousness (Jeremiah 23:6).",
        "He is Elohim, the Creator (Genesis 1:1); El Shaddai, God Almighty (Genesis 17:1); and Adonai, our Lord and Master. Whatever you face today, God has a name for it — call on Him."
      ],
      verse: "“The LORD is my shepherd; I shall not want.” — Psalm 23:1 (KJV)",
      question: "Which name do you need today — 1. Jireh (provider), 2. Rapha (healer), 3. Shalom (peace), or 4. Raah (shepherd)?",
      points: [
        "Jehovah-Jireh — provider (Gen 22:14).",
        "Jehovah-Rapha — healer (Exodus 15:26).",
        "Jehovah-Shalom — peace (Judges 6:24).",
        "El Shaddai — God Almighty (Gen 17:1)."
      ]
    },
    {
      id: "sodom-escape",
      title: "Escape from Sodom — Don't Look Back",
      meta: "9 Nov 2026 · 581 views",
      desc: "Genesis 19 · Don't look back",
      cat: "genesis",
      bg: "#f2ead9",
      accent: "#c45531",
      tag: "GENESIS 19",
      url: "https://www.instagram.com/reel/Dfh91tpvCtH/",
      detail: [
        "When God judged Sodom, He sent angels to rescue Lot and his family — but the rescue came with a command: “Escape for thy life; look not behind thee” (Genesis 19:17).",
        "Lot lingered, so the angels took him by the hand and brought him out, “the LORD being merciful unto him” (Genesis 19:16). God's mercy pulls us out of places we are too attached to leave.",
        "But Lot's wife looked back, and became a pillar of salt (Genesis 19:26). Jesus Himself warned, “Remember Lot's wife” (Luke 17:32) — a warning against longing for the life God rescued us from.",
        "If God has brought you out, don't look back. Your future with Him is better than anything behind you."
      ],
      verse: "“Escape for thy life; look not behind thee, neither stay thou in all the plain; escape to the mountain, lest thou be consumed.” — Genesis 19:17 (KJV)",
      question: "What do you need to leave behind — 1. an old habit, 2. a place, 3. a relationship, or 4. regret?",
      points: [
        "Angels rescued Lot from Sodom (Gen 19:15–16).",
        "“Look not behind thee” (v.17).",
        "Lot's wife looked back (v.26).",
        "“Remember Lot's wife” (Luke 17:32)."
      ]
    },
    {
      id: "genesis-18",
      title: "Is Anything Too Hard for the LORD? — Genesis 18",
      meta: "7 Nov 2026 · 469 views",
      desc: "Genesis 18 · Nothing too hard",
      cat: "genesis",
      bg: "#0e223d",
      accent: "#e4ba59",
      tag: "GENESIS 18",
      url: "https://www.instagram.com/reel/DfcWImFvvTM/",
      detail: [
        "Three visitors came to Abraham's tent, and one of them was the LORD Himself. They brought a promise that sounded impossible: Sarah, old and past childbearing, would have a son within the year (Genesis 18:10).",
        "Sarah laughed within herself at the thought (Genesis 18:12). God's reply is one of the great questions of Scripture: “Is any thing too hard for the LORD?” (Genesis 18:14).",
        "The same chapter shows Abraham interceding for Sodom, pleading with God again and again for the righteous in the city (Genesis 18:23–33) — a picture of bold, persistent prayer.",
        "Your impossible situation is not impossible for God. Bring it to Him, and keep praying like Abraham."
      ],
      verse: "“Is any thing too hard for the LORD? At the time appointed I will return unto thee, according to the time of life, and Sarah shall have a son.” — Genesis 18:14 (KJV)",
      question: "What feels impossible right now — 1. a promise delayed, 2. a family need, 3. healing, or 4. someone's salvation?",
      points: [
        "The LORD visited Abraham's tent (Gen 18:1–10).",
        "Sarah laughed at the promise (v.12).",
        "“Is any thing too hard for the LORD?” (v.14).",
        "Abraham interceded for Sodom (v.23–33)."
      ]
    },
    {
      id: "genesis-17",
      title: "New Names, New Promise — Genesis 17",
      meta: "5 Nov 2026 · 341 views",
      desc: "Genesis 17 · Abraham & Sarah",
      cat: "genesis",
      bg: "#144c63",
      accent: "#f7d58b",
      tag: "GENESIS 17",
      url: "https://www.instagram.com/reel/DfXMkAyP3Bg/",
      detail: [
        "When Abram was ninety-nine years old, God appeared to him as El Shaddai, God Almighty, and renewed His covenant (Genesis 17:1–2). With the covenant came new names — and a new identity.",
        "Abram became Abraham, “a father of many nations” (Genesis 17:5), and Sarai became Sarah, promised to be “a mother of nations” (Genesis 17:15–16) — before either of them saw any evidence. God names us by our destiny, not our past.",
        "God promised that Sarah herself would bear a son, Isaac, through whom the covenant would continue (Genesis 17:19, 21). Abraham fell on his face and laughed — yet he obeyed.",
        "Circumcision was given as the sign of the covenant (Genesis 17:11), and Abraham obeyed that very day (Genesis 17:23). Faith receives the promise, and obedience walks it out."
      ],
      verse: "“Neither shall thy name any more be called Abram, but thy name shall be Abraham; for a father of many nations have I made thee.” — Genesis 17:5 (KJV)",
      question: "What speaks to you — 1. the new names, 2. Isaac promised, 3. El Shaddai, or 4. Abraham's obedience?",
      points: [
        "God appeared as El Shaddai (Gen 17:1).",
        "Abram → Abraham, Sarai → Sarah (v.5, 15).",
        "Isaac promised through Sarah (v.19).",
        "Circumcision, the covenant sign (v.11)."
      ]
    },
    {
      id: "el-roi",
      title: "El Roi — The God Who Sees Me",
      meta: "3 Nov 2026 · 445 views",
      desc: "Genesis 16 · Hagar",
      cat: "prayer",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "GOD SEES ME",
      url: "https://www.instagram.com/reel/DfSDClgPRjj/",
      detail: [
        "Hagar was an Egyptian servant who fled into the wilderness, feeling used, overlooked and alone. There, by a spring of water, the angel of the LORD found her — God went looking for the one everyone else had pushed aside (Genesis 16:7).",
        "God spoke to her by name, listened to her trouble, and gave her a promise about her son Ishmael, that he would become a great multitude (Genesis 16:10–11). In her amazement, Hagar gave God a name: El Roi, “Thou God seest me” (Genesis 16:13).",
        "The place was called Beer-lahai-roi, the well of the living One who sees. Whatever wilderness you are in today, you are not invisible to God — He sees you, knows your name, and has not forgotten you."
      ],
      verse: "“Thou God seest me: for she said, Have I also here looked after him that seeth me?” — Genesis 16:13 (KJV)",
      question: "When do you most need to remember God sees you — 1. when you feel forgotten, 2. when you are hurting, 3. when you are waiting, or 4. every day?",
      points: [
        "Hagar fled into the wilderness, feeling overlooked (Genesis 16:6–7).",
        "God found her, called her by name, and gave her a promise (Genesis 16:8–11).",
        "Hagar named Him El Roi — “Thou God seest me” (Genesis 16:13)."
      ]
    },
    {
      id: "count-the-stars",
      title: "Count the Stars — Genesis 15",
      meta: "1 Nov 2026 · 555 views",
      desc: "Genesis 15 · God's covenant with Abram",
      cat: "genesis",
      bg: "#281d38",
      accent: "#f3cf7a",
      tag: "COUNT THE STARS",
      url: "https://www.instagram.com/reel/DfM5aaoPr-r/",
      detail: [
        "Abram had God's promise, but still no child. Honestly, he brought his questions to God: what will You give me, seeing I go childless? (Genesis 15:2). God did not rebuke his honesty — He answered it.",
        "God brought Abram outside and said, “Look now toward heaven, and tell the stars, if thou be able to number them… So shall thy seed be” (Genesis 15:5). Abram believed the LORD, and God counted it to him for righteousness (Genesis 15:6).",
        "Then God made a covenant with Abram, promising the land to his descendants (Genesis 15:18). When the promise looks impossible, look up — the God who made the stars keeps His word."
      ],
      verse: "“And he believed in the LORD; and he counted it to him for righteousness.” — Genesis 15:6 (KJV)",
      question: "What helps you trust God's promise — 1. remembering His past faithfulness, 2. His Word, 3. prayer, or 4. looking at creation?",
      points: [
        "Abram brought his honest questions to God (Genesis 15:2–3).",
        "God promised descendants like the stars (Genesis 15:5).",
        "Abram believed, and it was counted as righteousness (Genesis 15:6).",
        "God sealed the covenant and promised the land (Genesis 15:18)."
      ]
    },
    {
      id: "abram-rescues-lot",
      title: "Abram Rescues Lot — Genesis 14",
      meta: "30 Oct 2026 · 403 views",
      desc: "Genesis 14 · Rescue and Melchizedek",
      cat: "genesis",
      bg: "#5c3c1e",
      accent: "#f3d085",
      tag: "THE RESCUE",
      url: "https://www.instagram.com/reel/DfHv0f1vC5m/",
      detail: [
        "When kings captured Sodom, Abram's nephew Lot was taken prisoner with all his goods (Genesis 14:12). Abram did not hesitate — he armed his 318 trained servants, pursued the kings by night, and brought back Lot, his goods, and all the people (Genesis 14:14–16).",
        "On his return, Melchizedek, king of Salem and priest of the most high God, brought out bread and wine and blessed Abram: “Blessed be Abram of the most high God, possessor of heaven and earth” (Genesis 14:18–19). Abram gave him a tenth of all.",
        "Then Abram refused the king of Sodom's offer of the spoils, so no one could say, “I have made Abram rich” (Genesis 14:22–23). Faith rescues others, honours God, and will not be bought."
      ],
      verse: "“Blessed be Abram of the most high God, possessor of heaven and earth.” — Genesis 14:19 (KJV)",
      question: "Which part speaks to you — 1. Abram's courage, 2. Melchizedek's blessing, 3. Abram's generosity, or 4. refusing the spoils?",
      points: [
        "Lot was captured when Sodom fell (Genesis 14:12).",
        "Abram rescued him with 318 trained men (Genesis 14:14–16).",
        "Melchizedek blessed Abram, and Abram gave a tenth (Genesis 14:18–20).",
        "Abram refused Sodom's spoils (Genesis 14:22–23)."
      ]
    },
    {
      id: "abram-lot-part-ways",
      title: "Abram & Lot Part Ways — Genesis 13",
      meta: "28 Oct 2026 · 543 views",
      desc: "Genesis 13 · Sight versus faith",
      cat: "genesis",
      bg: "#18304d",
      accent: "#e4ba59",
      tag: "CHOOSE WISELY",
      url: "https://www.instagram.com/reel/DfCmN8-Pris/",
      detail: [
        "Abram and Lot had both become so rich in livestock that the land could not support them together, and strife broke out between their herdsmen (Genesis 13:5–7). Abram, the elder, chose peace: “Let there be no strife… for we be brethren” (Genesis 13:8).",
        "Generously, Abram let Lot choose first. Lot lifted up his eyes and chose the well-watered plain of Jordan by sight — but it led him toward Sodom, a city exceedingly wicked (Genesis 13:10–13).",
        "After Lot departed, God told Abram to lift up his eyes in every direction: all the land he saw would be given to him and his seed forever, as numerous as the dust of the earth (Genesis 13:14–16). Abram built an altar to the LORD (Genesis 13:18). Choose by faith, not just by sight."
      ],
      verse: "“Let there be no strife, I pray thee, between me and thee… for we be brethren.” — Genesis 13:8 (KJV)",
      question: "How do you make big choices — 1. by what looks best, 2. by prayer, 3. by God's Word, or 4. by wise counsel?",
      points: [
        "Strife grew between Abram's and Lot's herdsmen (Genesis 13:7).",
        "Abram chose peace and let Lot choose first (Genesis 13:8–9).",
        "Lot chose by sight, toward Sodom (Genesis 13:10–13).",
        "God promised Abram the land and seed like dust (Genesis 13:14–16)."
      ]
    },
    {
      id: "call-of-abram",
      title: "The Call of Abram — Genesis 12",
      meta: "26 Oct 2026 · 231 views",
      desc: "Genesis 12 · Leave and follow",
      cat: "genesis",
      bg: "#f7efd9",
      accent: "#0e223d",
      tag: "THE CALL",
      url: "https://www.instagram.com/reel/De1xsMSPEe5/",
      detail: [
        "God called Abram to leave everything familiar: “Get thee out of thy country, and from thy kindred, and from thy father's house, unto a land that I will shew thee” (Genesis 12:1). With the call came a promise — a great nation, a great name, and blessing for all families of the earth (Genesis 12:2–3).",
        "Abram obeyed and journeyed to Canaan. At Shechem and again near Bethel, he built altars and called on the name of the LORD (Genesis 12:6–8) — worship marked every step of the journey.",
        "Yet even Abram stumbled: famine drove him to Egypt, where fear led him to say Sarai was his sister (Genesis 12:10–13). God still protected His promise. The journey of faith begins with one obedient step."
      ],
      verse: "“And I will make of thee a great nation, and I will bless thee, and make thy name great; and thou shalt be a blessing.” — Genesis 12:2 (KJV)",
      question: "What is God asking you to leave behind — 1. comfort, 2. fear, 3. old habits, or 4. doubt?",
      points: [
        "God called Abram to leave the familiar (Genesis 12:1).",
        "The promise: a great nation and blessing to all (Genesis 12:2–3).",
        "Abram built altars and worshipped at Bethel (Genesis 12:8).",
        "Famine and fear tested him in Egypt (Genesis 12:10–13)."
      ]
    },
    {
      id: "tower-of-babel",
      title: "The Tower of Babel — Genesis 11",
      meta: "24 Oct 2026 · 785 views",
      desc: "Genesis 11 · Languages confused",
      cat: "genesis",
      bg: "#f2ead9",
      accent: "#c45531",
      tag: "BABEL",
      url: "https://www.instagram.com/reel/De4XHVdEnBo/",
      detail: [
        "After the flood, the whole earth had one language. Settling in the plain of Shinar, people said, “Let us build us a city and a tower, whose top may reach unto heaven; and let us make us a name” (Genesis 11:4). Pride wanted glory without God.",
        "The LORD came down and confused their language, so they could not understand one another, and scattered them across the earth (Genesis 11:7–8). The city was called Babel, because there the LORD confounded the language of all the earth (Genesis 11:9).",
        "Yet the chapter does not end in confusion. It closes with the family line of Shem, leading down to Abram (Genesis 11:10–32) — God's plan of blessing was still moving forward. Human pride scatters; God's purpose stands."
      ],
      verse: "“Therefore is the name of it called Babel; because the LORD did there confound the language of all the earth.” — Genesis 11:9 (KJV)",
      question: "What does Babel warn us about — 1. pride, 2. building our own name, 3. ignoring God, or 4. all of these?",
      points: [
        "One language, one proud plan: a tower to heaven (Genesis 11:1–4).",
        "God confused their language (Genesis 11:7).",
        "The people were scattered over the earth (Genesis 11:8–9).",
        "Shem's line leads onward to Abram (Genesis 11:10–32)."
      ]
    },
    {
      id: "table-of-nations",
      title: "Table of Nations — Genesis 10",
      meta: "22 Oct 2026 · 3K views",
      desc: "Genesis 10 · Shem, Ham and Japheth",
      cat: "genesis",
      bg: "#0e223d",
      accent: "#e4ba59",
      tag: "THE NATIONS",
      url: "https://www.instagram.com/reel/DezOpBVkjmZ/",
      detail: [
        "Genesis 10 is often called the Table of Nations. It traces how the families of Noah's three sons — Shem, Ham and Japheth — spread out and filled the earth after the flood (Genesis 10:1, 32).",
        "Japheth's descendants settled toward the coastlands, Ham's line included Cush, Egypt and Canaan, and from Shem came the line that would lead to Abraham (Genesis 10:2–31). Every nation on earth traces back to one family.",
        "This chapter reminds us that all peoples share one origin and one Creator. As Paul later said, God “hath made of one blood all nations of men for to dwell on all the face of the earth” (Acts 17:26)."
      ],
      verse: "“These are the families of the sons of Noah, after their generations, in their nations: and by these were the nations divided in the earth after the flood.” — Genesis 10:32 (KJV)",
      question: "Which son's line would you like to explore — 1. Shem, 2. Ham, 3. Japheth, or 4. all three?",
      points: [
        "Noah's sons: Shem, Ham and Japheth (Genesis 10:1).",
        "Their families spread into the nations (Genesis 10:32).",
        "Shem's line leads toward Abraham (Genesis 10:21–31).",
        "All nations share one origin (Acts 17:26)."
      ]
    },
    {
      id: "rainbow-covenant",
      title: "The Rainbow Covenant — Genesis 9",
      meta: "20 Oct 2026 · 392 views",
      desc: "Genesis 9 · God's covenant sign",
      cat: "genesis",
      bg: "#144c63",
      accent: "#f7d58b",
      tag: "RAINBOW PROMISE",
      url: "https://www.instagram.com/reel/DeuFECBEmrR/",
      detail: [
        "After the flood, God blessed Noah and his sons and made a covenant — not only with them, but with every living creature that came out of the ark (Genesis 9:1, 9–10).",
        "God promised that never again would a flood destroy the earth, and He set His bow in the cloud as the sign of the covenant: “I do set my bow in the cloud, and it shall be for a token of a covenant between me and the earth” (Genesis 9:13).",
        "Every rainbow is a reminder that God remembers His promise. When storms pass and colours fill the sky, heaven is preaching: God keeps His word."
      ],
      verse: "“I do set my bow in the cloud, and it shall be for a token of a covenant between me and the earth.” — Genesis 9:13 (KJV)",
      question: "What does the rainbow remind you of — 1. God's promise, 2. His mercy, 3. a fresh start, or 4. His faithfulness?",
      points: [
        "God blessed Noah and his sons (Genesis 9:1).",
        "The covenant includes every living creature (Genesis 9:9–10).",
        "Never again a flood to destroy the earth (Genesis 9:11).",
        "The rainbow is the covenant sign (Genesis 9:13)."
      ]
    },
    {
      id: "god-remembered-noah",
      title: "God Remembered Noah — Genesis 8",
      meta: "18 Oct 2026 · 648 views",
      desc: "Genesis 8 · Waters recede",
      cat: "genesis",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "GOD REMEMBERED",
      url: "https://www.instagram.com/reel/Deo7ci4kp03/",
      detail: [
        "“And God remembered Noah” (Genesis 8:1). After months inside the ark, God sent a wind over the earth and the waters began to recede. The waiting was not forgotten waiting — God was at work.",
        "Noah sent out a raven, then a dove. The dove returned with an olive leaf in her mouth, a small green sign that dry ground and new life were near (Genesis 8:8–11). Patiently, Noah waited until God told him to come out (Genesis 8:15–16).",
        "Noah's first act on dry ground was worship: he built an altar and offered sacrifices, and God promised that seedtime and harvest would not cease (Genesis 8:20–22). After every storm, gratitude is the right first step."
      ],
      verse: "“And God remembered Noah, and every living thing, and all the cattle that was with him in the ark.” — Genesis 8:1 (KJV)",
      question: "Which moment encourages you — 1. God remembered Noah, 2. the olive leaf, 3. waiting for God's word, or 4. the altar of thanks?",
      points: [
        "God remembered Noah and sent a wind (Genesis 8:1).",
        "The dove returned with an olive leaf (Genesis 8:11).",
        "Noah waited for God's instruction to leave (Genesis 8:15–16).",
        "He built an altar and worshipped (Genesis 8:20)."
      ]
    },
    {
      id: "hero-traits",
      title: "7 Powerful Traits to Live By",
      meta: "17 Oct 2026 · Photo post",
      desc: "Build, pray, fight, love",
      cat: "kids",
      bg: "#f2ead9",
      accent: "#c45531",
      tag: "BIBLE HEROES",
      url: "https://www.instagram.com/p/DemVhzsEocx/",
      detail: [
        "The Bible is full of real people who did amazing things with God's help — and we can learn their hero-qualities for our lives today. This post shares seven powerful traits to live by every single day.",
        "Build like Noah, who got to work on the ark when God gave him a big, tricky job (Genesis 6:22). Pray like Hannah, who poured out her heart to God and would not give up (1 Samuel 1:10–20). Fight like David, who faced Goliath with God's courage even though he was small (1 Samuel 17).",
        "Be courageous like Esther, who risked her life to save her people (Esther 4:16). Lead like Moses, guiding God's people with humility (Numbers 12:3). Be faithful like Ruth, whose loyalty and love became part of Jesus' own family story (Ruth 1:16–17).",
        "But the most important trait of all — the one that makes everything else special — is to love like Jesus. He shows us how to love everyone, every single day. He is our biggest hero of all."
      ],
      verse: "“A new commandment I give unto you, That ye love one another; as I have loved you, that ye also love one another.” — John 13:34 (KJV)",
      question: "Which hero do you want to be like — 1. Noah, 2. Hannah, 3. David, 4. Esther, 5. Moses, 6. Ruth, or 7. Jesus?",
      points: [
        "Build like Noah — obey God, even on big jobs (Genesis 6:22).",
        "Pray like Hannah — never stop talking to God (1 Samuel 1).",
        "Fight like David — God's courage beats every giant (1 Samuel 17).",
        "Love like Jesus — the greatest trait of all (John 13:34)."
      ]
    },
    {
      id: "the-great-flood",
      title: "The Great Flood — Genesis 7",
      meta: "15 Oct 2026 · 2.7K views",
      desc: "Genesis 7 · Two by two",
      cat: "genesis",
      bg: "#281d38",
      accent: "#f3cf7a",
      tag: "TWO BY TWO",
      url: "https://www.instagram.com/reel/DehL9okkpHy/",
      detail: [
        "When the ark was ready, God told Noah to bring his family and the animals inside — two by two, male and female, of every kind, so life would be preserved on the earth (Genesis 7:1–3, 8–9). Imagine the sound of all those animals marching in!",
        "Then the rain fell for forty days and forty nights, and the fountains of the deep broke open (Genesis 7:11–12). But inside the ark, Noah's family was safe — because the LORD Himself shut the door (Genesis 7:16).",
        "The flood shows both God's judgement on evil and His mercy to those who trust Him. The same God who shut Noah in still keeps His people safe today."
      ],
      verse: "“And they went in unto Noah into the ark, two and two of all flesh, wherein is the breath of life.” — Genesis 7:15 (KJV)",
      question: "Which part do you love most — 1. the animals two by two, 2. God shutting the door, 3. Noah's obedience, or 4. God's protection?",
      points: [
        "Animals came two by two into the ark (Genesis 7:8–9, 15).",
        "Rain fell forty days and forty nights (Genesis 7:12).",
        "The LORD shut Noah in (Genesis 7:16).",
        "God preserved life through the flood (Genesis 7:23)."
      ]
    },
    {
      id: "noah-and-the-ark",
      title: "Noah & the Ark — Genesis 6",
      meta: "14 Oct 2026 · 877 views",
      desc: "Genesis 6 · Build the ark",
      cat: "genesis",
      bg: "#5c3c1e",
      accent: "#f3d085",
      tag: "BUILD THE ARK",
      url: "https://www.instagram.com/reel/DeevCvsz4xt/",
      detail: [
        "By Noah's time, the wickedness of man was great in the earth, and every imagination of the heart was only evil continually (Genesis 6:5). God grieved over what humanity had become — yet in the darkness, one man stood out.",
        "“But Noah found grace in the eyes of the LORD.” Noah was a just man, perfect in his generations, and he walked with God (Genesis 6:8–9). God told him to build an ark of gopher wood, with rooms, a window and a door, to save his family and the animals (Genesis 6:14–21).",
        "Noah did everything God commanded, even though he had never seen such a flood (Genesis 6:22). Obedience before understanding — that is the faith God honours."
      ],
      verse: "“But Noah found grace in the eyes of the LORD.” — Genesis 6:8 (KJV)",
      question: "What stands out to you — 1. Noah found grace, 2. Noah walked with God, 3. building by faith, or 4. complete obedience?",
      points: [
        "Human wickedness grieved God (Genesis 6:5–6).",
        "Noah found grace and walked with God (Genesis 6:8–9).",
        "God gave the ark's design and purpose (Genesis 6:14–21).",
        "Noah obeyed all God commanded (Genesis 6:22)."
      ]
    },
    {
      id: "adam-to-noah",
      title: "Adam to Noah — Genesis 5 Family Tree",
      meta: "12 Oct 2026 · 366K views",
      desc: "Genesis 5 · Ten generations",
      cat: "genesis",
      bg: "#18304d",
      accent: "#e4ba59",
      tag: "FAMILY TREE",
      url: "https://www.instagram.com/reel/DeZeqnIkgoL/",
      detail: [
        "Genesis 5 traces ten generations from Adam to Noah: Adam, Seth, Enosh, Kenan, Mahalalel, Jared, Enoch, Methuselah, Lamech and Noah. Each name carries a story, and together they show God's promise passing from father to son.",
        "Enoch stands out in the list: “Enoch walked with God: and he was not; for God took him” (Genesis 5:24). His son Methuselah lived 969 years — the longest life recorded in the Bible (Genesis 5:27).",
        "The chapter ends with Lamech naming his son Noah, saying, “This same shall comfort us concerning our work and toil of our hands” (Genesis 5:29). Behind every family tree, God is quietly writing His plan of salvation."
      ],
      verse: "“And Enoch walked with God: and he was not; for God took him.” — Genesis 5:24 (KJV)",
      question: "Who fascinates you most — 1. Adam, 2. Enoch, 3. Methuselah, or 4. Noah?",
      points: [
        "Ten generations from Adam to Noah (Genesis 5).",
        "Enoch walked with God and was taken (Genesis 5:24).",
        "Methuselah lived 969 years (Genesis 5:27).",
        "Noah was named in hope of comfort (Genesis 5:29)."
      ]
    },
    {
      id: "cain-and-abel",
      title: "Cain & Abel — Genesis 4",
      meta: "10 Oct 2026 · 1.4K views",
      desc: "Genesis 4 · Two offerings",
      cat: "genesis",
      bg: "#f7efd9",
      accent: "#0e223d",
      tag: "TWO BROTHERS",
      url: "https://www.instagram.com/reel/DePLd7UEh-H/",
      detail: [
        "Adam and Eve's sons brought offerings to God: Cain from the fruit of the ground, and Abel the firstlings of his flock (Genesis 4:3–4). God respected Abel and his offering, but not Cain's — and Cain became very angry.",
        "God lovingly warned Cain: “Sin lieth at the door. And unto thee shall be his desire, and thou shalt rule over him” (Genesis 4:7). But Cain ignored the warning, rose up against Abel in the field, and killed him (Genesis 4:8).",
        "When God asked, “Where is Abel thy brother?” Cain answered, “Am I my brother's keeper?” (Genesis 4:9). Yet grace still spoke: God later gave Adam and Eve another son, Seth, and in his days people began to call on the name of the LORD (Genesis 4:25–26)."
      ],
      verse: "“If thou doest well, shalt thou not be accepted? and if thou doest not well, sin lieth at the door.” — Genesis 4:7 (KJV)",
      question: "What lesson hits you — 1. give God your best, 2. master your anger, 3. heed God's warning, or 4. care for your brother?",
      points: [
        "Cain and Abel brought different offerings (Genesis 4:3–5).",
        "God warned Cain that sin was crouching (Genesis 4:7).",
        "Cain killed Abel and asked, “Am I my brother's keeper?” (Genesis 4:8–9).",
        "Seth was born, and people called on the LORD (Genesis 4:25–26)."
      ]
    },
    {
      id: "the-fall",
      title: "The Fall — Genesis 3",
      meta: "8 Oct 2026 · 917 views",
      desc: "Genesis 3 · The promise in the garden",
      cat: "genesis",
      bg: "#f2ead9",
      accent: "#c45531",
      tag: "THE FALL",
      url: "https://www.instagram.com/reel/DeMmp8Hks-B/",
      detail: [
        "In the garden, the serpent questioned God's word — “Yea, hath God said…?” (Genesis 3:1). Eve saw that the forbidden fruit looked good, took it, ate, and gave to Adam, who also ate (Genesis 3:6). In that moment, sin and death entered the world.",
        "Shame and hiding followed, and God pronounced consequences for the serpent, the woman and the man (Genesis 3:14–19). Yet even in judgement, God spoke hope: the seed of the woman would bruise the serpent's head (Genesis 3:15) — the first promise of a Saviour.",
        "Then God made coats of skins and clothed Adam and Eve (Genesis 3:21) — mercy covering their shame. The story of redemption begins right where humanity fell."
      ],
      verse: "“And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.” — Genesis 3:15 (KJV)",
      question: "What speaks to you — 1. the serpent's lie, 2. the consequences, 3. God's promise, or 4. God's mercy in clothing them?",
      points: [
        "The serpent questioned God's word (Genesis 3:1–5).",
        "Adam and Eve ate and hid in shame (Genesis 3:6–8).",
        "God promised the seed who would crush evil (Genesis 3:15).",
        "God clothed them with coats of skins (Genesis 3:21)."
      ]
    },
    {
      id: "in-the-garden",
      title: "In the Garden — Genesis 2",
      meta: "6 Oct 2026 · 713 views",
      desc: "Genesis 2 · Eden and the helper",
      cat: "genesis",
      bg: "#0e223d",
      accent: "#e4ba59",
      tag: "EDEN",
      url: "https://www.instagram.com/reel/DeKB3TuEmF1/",
      detail: [
        "God formed man from the dust of the ground and breathed into his nostrils the breath of life, and man became a living soul (Genesis 2:7). We are dust, yet filled with God's own breath — made for fellowship with Him.",
        "God planted a garden in Eden and placed the man there to dress it and keep it, with freedom to eat of every tree except the tree of the knowledge of good and evil (Genesis 2:8–17). Work, worship and trust belonged together from the beginning.",
        "Seeing that it was not good for man to be alone, God made a helper suitable for him, and Adam joyfully named her Woman (Genesis 2:18–23). Marriage was God's good gift before sin ever entered the world."
      ],
      verse: "“And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.” — Genesis 2:7 (KJV)",
      question: "Which part do you love — 1. the breath of life, 2. the garden of Eden, 3. the tree of life, or 4. the helper God made?",
      points: [
        "Man was formed from dust and God's breath (Genesis 2:7).",
        "God planted Eden and gave man its care (Genesis 2:8–15).",
        "One tree was forbidden (Genesis 2:16–17).",
        "God made a helper suitable for Adam (Genesis 2:18–23)."
      ]
    },
    {
      id: "genesis-1",
      title: "Genesis 1 — God Creates the World",
      meta: "4 Oct 2026 · Photo post",
      desc: "Genesis 1 · Creation",
      cat: "genesis",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "CREATION",
      url: "https://www.instagram.com/p/DeGWszdEuSz/",
      detail: [
        "In the beginning God created the heaven and the earth (Genesis 1:1). This colourful post celebrates the first chapter of the Bible — the story of how God made everything, day by day, and called it good.",
        "God spoke light into darkness, separated sky and sea, and filled the earth with plants, sun, moon and stars. Then came birds in the sky, fish in the sea, and animals of every kind on the land (Genesis 1:3–25).",
        "Finally, God made people in His own image — the crown of His creation — and blessed them (Genesis 1:26–28). On the seventh day, God rested and made the day holy (Genesis 2:2–3).",
        "Every sunrise, every animal, every star reminds us: we have a Creator who made the world with purpose and love — and He made you on purpose too."
      ],
      verse: "“In the beginning God created the heaven and the earth.” — Genesis 1:1 (KJV)",
      question: "Which creation day is your favourite — 1. light, 2. sky and sea, 3. land and plants, 4. sun and stars, 5. birds and fish, or 6. animals and people?",
      points: [
        "Day 1–3: light, sky, sea, land and plants (Genesis 1:3–13).",
        "Day 4: sun, moon and stars (Genesis 1:14–19).",
        "Day 5–6: birds, fish, animals — and people in God's image (Genesis 1:20–31).",
        "Day 7: God rested and blessed the day (Genesis 2:2–3)."
      ]
    },
    {
      id: "walking-with-jesus-kids",
      title: "Walking with Jesus — Kids Sing-Along",
      meta: "23 Jul 2026 · 397 views",
      desc: "Kids worship sing-along",
      cat: "kids",
      bg: "#144c63",
      accent: "#f7d58b",
      tag: "KIDS SING-ALONG",
      url: "https://www.instagram.com/reel/DbKfzBkzES6/",
      detail: [
        "Sing along, kids! This joyful song is all about walking with Jesus every day — at home, at school, and wherever you go. Jesus loves to be with you, and He is the best friend you will ever have.",
        "The Bible says, “Enoch walked with God” (Genesis 5:24), and Jesus promised His friends, “Lo, I am with you alway, even unto the end of the world” (Matthew 28:20). That means Jesus walks with you too!",
        "So clap your hands, sing out loud, and remember: every step you take, Jesus is right beside you. Share this song with a friend who needs a smile today."
      ],
      verse: "“Lo, I am with you alway, even unto the end of the world.” — Matthew 28:20 (KJV)",
      question: "Where will you walk with Jesus today — 1. at home, 2. at school, 3. with friends, or 4. everywhere?",
      points: [
        "A joyful sing-along about walking with Jesus.",
        "Enoch walked with God (Genesis 5:24).",
        "Jesus promises to be with us always (Matthew 28:20)."
      ]
    },
    {
      id: "kids-worship-song",
      title: "Bible Buddies Kids Worship Song",
      meta: "13 Jul 2026 · 369 views",
      desc: "Kids praise sing-along",
      cat: "kids",
      bg: "#13463d",
      accent: "#f0c76e",
      tag: "KIDS WORSHIP",
      url: "https://www.instagram.com/reel/Dauy777zWN5/",
      detail: [
        "It's praise time, Bible Buddies! This sing-along worship song helps kids lift their voices and thank Jesus with happy hearts. Sing it loud, sing it proud — God loves to hear children praise Him.",
        "The Bible says, “Out of the mouth of babes and sucklings thou hast perfected praise” (Matthew 21:16). Your song matters to God, no matter how small you are.",
        "Gather the family, press play, and worship together. “Let every thing that hath breath praise the LORD” (Psalm 150:6) — that includes you!"
      ],
      verse: "“Let every thing that hath breath praise the LORD. Praise ye the LORD.” — Psalm 150:6 (KJV)",
      question: "How will you praise Jesus today — 1. singing, 2. clapping, 3. dancing, or 4. all of these?",
      points: [
        "A happy sing-along praise song for kids.",
        "God delights in children's praise (Matthew 21:16).",
        "Everything that has breath should praise the LORD (Psalm 150:6)."
      ]
    },
    {
      id: "kids-bible-sing-along",
      title: "Kids Bible Sing-Along",
      meta: "5 Jul 2026 · 291 views",
      desc: "Animated kids Bible song",
      cat: "kids",
      bg: "#281d38",
      accent: "#f3cf7a",
      tag: "SING-ALONG",
      url: "https://www.instagram.com/reel/DaZ5Tviz6ox/",
      detail: [
        "Welcome to Bible Buddies, kids! This animated sing-along is a fun way to learn about God through music. Sing the words, watch the pictures, and let the Bible come alive in your heart.",
        "Songs help us remember God's truth. The Bible tells us to sing to the LORD a new song and declare His glory (Psalm 96:1–3) — and that's exactly what this little song does.",
        "Parents, sing along with your children and talk about the Bible story afterwards. Little songs can plant big seeds of faith that grow for a lifetime."
      ],
      verse: "“O sing unto the LORD a new song: sing unto the LORD, all the earth.” — Psalm 96:1 (KJV)",
      question: "What do you like best — 1. the singing, 2. the animation, 3. the Bible story, or 4. singing with family?",
      points: [
        "An animated Bible sing-along for young kids.",
        "Singing helps children remember God's truth.",
        "Sing unto the LORD a new song (Psalm 96:1)."
      ]
    }
  ];

  function makeCoverSvg(reel) {
    const light = reel.bg === '#f7efd9' || reel.bg === '#f2ead9';
    return `
      <svg viewBox="0 0 320 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="400" fill="${reel.bg}" />
        <circle cx="265" cy="58" r="56" fill="${reel.accent}" opacity="0.14" />
        <circle cx="48" cy="340" r="68" fill="${reel.accent}" opacity="0.1" />
        <rect x="22" y="22" width="276" height="356" rx="18" fill="none" stroke="${reel.accent}" stroke-opacity="0.32" stroke-width="1.5" />
        <rect x="40" y="46" width="132" height="26" rx="13" fill="${reel.accent}" fill-opacity="0.2" />
        <text x="54" y="63" font-family="sans-serif" font-size="11" font-weight="700" letter-spacing="1.2" fill="${reel.accent}">${reel.tag}</text>
        <foreignObject x="38" y="102" width="244" height="175">
          <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Georgia,serif;font-size:24px;line-height:1.25;font-weight:700;color:${light ? '#0e223d' : '#ffffff'};">
            ${reel.title}
          </div>
        </foreignObject>
        <text x="38" y="314" font-family="sans-serif" font-size="12.5" font-weight="600" fill="${light ? '#52627a' : '#d5e0ef'}">${reel.desc.slice(0, 34)}</text>
        <text x="38" y="352" font-family="sans-serif" font-size="11.5" font-weight="700" fill="${reel.accent}">@bible_buddies.official</text>
      </svg>
    `;
  }

  $('#featured-reel-thumb').innerHTML = makeCoverSvg(reels[0]);

  function openModal(html) {
    $('#modal-body').innerHTML = html;
    $('#reader-modal').classList.add('open');
  }

  $('#modal-close-btn').addEventListener('click', () => $('#reader-modal').classList.remove('open'));
  $('#reader-modal').addEventListener('click', (e) => {
    if (e.target === $('#reader-modal')) $('#reader-modal').classList.remove('open');
  });

  // Animated detail popup — site-wide pattern (27 Dec 2026): when a folder,
  // heading or card has more details, they pop up here instead of expanding
  // inline or scrolling the page down to a panel below.
  let detailPopupState = null;
  function openDetailPopup(opts) {
    const backdrop = $('#detail-popup');
    const dialog = $('#detail-popup-dialog');
    const body = $('#detail-popup-body');
    if (!backdrop || !body) return;
    if (detailPopupState) closeDetailPopup({ instant: true, restoreFocus: false });
    const inner = document.createElement('div');
    inner.className = 'detail-popup-body-inner';
    if (opts.headerHtml) {
      const header = document.createElement('div');
      header.innerHTML = opts.headerHtml;
      inner.appendChild(header);
    }
    let placeholder = null;
    if (opts.node) {
      placeholder = document.createComment('detail-popup-placeholder');
      opts.node.parentNode.insertBefore(placeholder, opts.node);
      opts.node.hidden = false;
      opts.node.style.display = '';
      inner.appendChild(opts.node);
    }
    if (opts.html) {
      const wrap = document.createElement('div');
      wrap.innerHTML = opts.html;
      inner.appendChild(wrap);
    }
    body.innerHTML = '';
    body.appendChild(inner);
    dialog.classList.toggle('wide', !!opts.wide);
    detailPopupState = { node: opts.node || null, placeholder, trigger: opts.trigger || null };
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => backdrop.classList.add('open'));
    const closeBtn = $('#detail-popup-close-btn');
    if (closeBtn) closeBtn.focus();
  }
  function closeDetailPopup(opts) {
    opts = opts || {};
    const backdrop = $('#detail-popup');
    if (!backdrop || backdrop.hidden || !detailPopupState) return;
    const state = detailPopupState;
    detailPopupState = null;
    const finish = () => {
      backdrop.hidden = true;
      backdrop.classList.remove('open', 'closing');
      if (state.node && state.placeholder && state.placeholder.parentNode) {
        state.node.hidden = true;
        state.placeholder.parentNode.insertBefore(state.node, state.placeholder);
        state.placeholder.remove();
      }
      $('#detail-popup-body').innerHTML = '';
      if (!$('#reader-modal').classList.contains('open') && $('#reel-category-modal').hidden) {
        document.body.style.overflow = '';
      }
      if (opts.restoreFocus !== false && state.trigger && document.contains(state.trigger)) state.trigger.focus();
    };
    if (opts.instant) { finish(); return; }
    backdrop.classList.remove('open');
    backdrop.classList.add('closing');
    setTimeout(finish, 180);
  }
  $('#detail-popup-close-btn').addEventListener('click', () => closeDetailPopup());
  $('#detail-popup').addEventListener('click', (e) => {
    if (e.target === $('#detail-popup')) closeDetailPopup();
    const link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (link) closeDetailPopup({ instant: true, restoreFocus: false });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#detail-popup').hidden && !$('#reader-modal').classList.contains('open')) {
      closeDetailPopup();
    }
  });

  function openReelModal(reel) {
    openModal(`
      <span class="badge badge-gold">${reel.meta}</span>
      <h2 id="modal-title" style="color:var(--heading);">${reel.title}</h2>
      <p style="color:var(--teal);font-weight:700;font-size:14px;">${reel.desc}</p>
      <p style="margin:10px 0 4px;"><a href="${reel.url || 'https://www.instagram.com/bible_buddies.official/'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">▶ Watch this reel on Instagram ↗</a></p>
      ${(reel.detail || []).map(par => `<p style="color:var(--ink);line-height:1.65;margin:12px 0;">${par}</p>`).join('')}
      ${reel.verse ? `<div style="background:var(--bg);border-left:4px solid var(--gold, #e4ba59);border-radius:10px;padding:14px 16px;margin:16px 0;color:var(--ink);font-style:italic;">${reel.verse}</div>` : ''}
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:18px;margin:16px 0;">
        <strong style="display:block;margin-bottom:10px;color:var(--heading);">Key Bible Breakdown Notes</strong>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;color:var(--ink);">
          ${reel.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      ${reel.question ? `<p style="color:var(--heading);font-weight:700;margin:16px 0;">${reel.question}</p>` : ''}
      <a href="${reel.url || 'https://www.instagram.com/bible_buddies.official/'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View on Instagram ↗</a>
    `);
  }

  $('#open-featured-reel-notes').addEventListener('click', () => openReelModal(reels[0]));
  $('#featured-reel-thumb').addEventListener('click', () => openReelModal(reels[0]));

  const reelCategories = [
    { id: 'study', name: 'Study Guides', blurb: 'One question, one complete list, scripture for every point — save these for study night.' },
    { id: 'genesis', name: 'Genesis', blurb: 'From creation to Joseph — the family stories where it all began.' },
    { id: 'christmas', name: 'Christmas', blurb: 'Prophecies, timelines and the wonder of Emmanuel — God with us.' },
    { id: 'psalms-morning', name: 'Psalms - Morning', blurb: 'Start the day in the Psalms — a morning psalm and hymn to carry into the day.' },
    { id: 'parables-evening', name: 'Parables - Evening', blurb: 'End the day with a parable of Jesus — one story, one heart-check, every evening.' },
    { id: 'prayer', name: 'Prayer & Hope', blurb: 'For waiting seasons, hard days and anyone who needs to keep praying.' },
    { id: 'kids', name: 'Kids', blurb: 'Sing-alongs and worship songs for little hearts.' }
  ];
  let reelQuery = '';
  let reelPopupTrigger = null;
  let reelPopupCloseTimer = null;

  function reelMatches(r) {
    const q = reelQuery.trim().toLowerCase();
    return !q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
  }

  // Inside a category popup each reel is a heading; tapping the heading
  // opens that reel's study notes, with the link to the reel itself.
  function reelHeadingItem(r, i) {
    return `
      <button type="button" class="reel-heading-item reel-heading-pop" data-reel-id="${r.id}" style="--pop-delay:${Math.min(i || 0, 14) * 55}ms" aria-haspopup="dialog">
        <span class="reel-heading-main">
          <span class="reel-heading-title">${r.title}</span>
          <span class="reel-heading-meta">${r.meta} · ${r.desc}</span>
        </span>
        <span class="reel-category-arrow" aria-hidden="true">›</span>
      </button>`;
  }

  // Reels stay hidden until a category heading is tapped; the heading then
  // pops open a popup showing only that category's reels.
  function renderReelCategories() {
    const list = $('#reel-category-list');
    if (!list) return;
    let shown = 0;
    let catsShown = 0;
    const headings = reelCategories.map(c => {
      const items = reels.filter(r => r.cat === c.id && reelMatches(r));
      if (!items.length) return '';
      shown += items.length;
      catsShown += 1;
      return `
        <button type="button" class="reel-category-heading" data-category="${c.id}" aria-haspopup="dialog" aria-expanded="false">
          <span class="reel-category-heading-main">
            <span class="reel-category-name">${c.name}</span>
            <span class="reel-category-count">${items.length} reel${items.length === 1 ? '' : 's'}</span>
            <span class="reel-category-blurb">${c.blurb}</span>
          </span>
          <span class="reel-category-arrow" aria-hidden="true">›</span>
        </button>`;
    }).join('');
    $('#reel-count-label').textContent = reelQuery.trim()
      ? `${shown} matching reel${shown === 1 ? '' : 's'} in ${catsShown} categor${catsShown === 1 ? 'y' : 'ies'} — tap a heading to pop them open`
      : `${reels.length} posts in ${reelCategories.length} categories — tap a heading to pop its reels open`;
    list.innerHTML = headings || `<div class="reel-no-matches">No reels matched "${reelQuery}". Try "Moses", "Abraham", or "Christmas".</div>`;
    $$('.reel-category-heading', list).forEach(btn => {
      btn.addEventListener('click', () => openReelCategory(btn.dataset.category, btn));
    });
  }

  function openReelCategory(catId, trigger) {
    const cat = reelCategories.find(c => c.id === catId);
    const modal = $('#reel-category-modal');
    if (!cat || !modal) return;
    const items = reels.filter(r => r.cat === cat.id && reelMatches(r));
    reelPopupTrigger = trigger || null;
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    $('#reel-popup-title').textContent = cat.name;
    $('#reel-popup-blurb').textContent = cat.blurb;
    $('#reel-popup-count').textContent = `${items.length} reel${items.length === 1 ? '' : 's'} — newest first. Tap a heading to read its study notes and open the reel.`;
    const list = $('#reel-popup-list');
    list.innerHTML = items.map(reelHeadingItem).join('');
    $$('.reel-heading-item', list).forEach(item => {
      item.addEventListener('click', () => {
        const reel = reels.find(r => r.id === item.dataset.reelId);
        if (reel) openReelModal(reel);
      });
    });
    clearTimeout(reelPopupCloseTimer);
    modal.hidden = false;
    // Restart the pop animation even if the popup was just closed.
    modal.classList.remove('open', 'closing');
    void modal.offsetWidth;
    modal.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
    $('#reel-popup-close-btn').focus();
  }

  function closeReelCategory() {
    const modal = $('#reel-category-modal');
    if (!modal || modal.hidden) return;
    modal.classList.add('closing');
    modal.classList.remove('open');
    clearTimeout(reelPopupCloseTimer);
    reelPopupCloseTimer = setTimeout(() => {
      modal.hidden = true;
      modal.classList.remove('closing');
      document.documentElement.style.overflow = '';
      if (reelPopupTrigger) {
        reelPopupTrigger.setAttribute('aria-expanded', 'false');
        reelPopupTrigger.focus();
        reelPopupTrigger = null;
      }
    }, 180);
  }

  $('#reel-popup-close-btn').addEventListener('click', closeReelCategory);
  $('#reel-category-modal').addEventListener('click', (e) => {
    if (e.target === $('#reel-category-modal')) closeReelCategory();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if ($('#reader-modal').classList.contains('open')) {
      $('#reader-modal').classList.remove('open');
    } else {
      closeReelCategory();
    }
  });

  $('#reel-search-input').addEventListener('input', (e) => {
    reelQuery = e.target.value;
    renderReelCategories();
  });

  renderReelCategories();

  // Seasonal tab — updates itself automatically with the season (IST date),
  // so nobody has to edit the site when Christmas ends or a new season begins.
  //   Christmas      1-25 December
  //   New Year       26 December - 31 January
  //   Lent           Ash Wednesday - Holy Saturday (Easter computed by computus)
  //   Easter         Easter Sunday - Pentecost
  //   Life of Jesus  the rest of the year
  const seasonContent = {
    christmas: {
      label: 'Christmas', emoji: '🎄', devotion: 'Start the Christmas devotion',
      eyebrow: 'The Christmas Story in the Bible',
      heading: 'The birth of Christ, <span class="serif-accent">step by step</span>',
      lead: 'Christmas is not just a festival — it is the story of God keeping His promise. Here is how the Bible tells it, from the angel\'s announcement to the wise men\'s worship.',
      note: 'Now showing automatically: Christmas · 1-25 December. This tab updates itself when the season changes.',
      image: 'assets/nativity_bethlehem.jpg',
      imageAlt: 'The birth of Christ — baby Jesus in the manger with Mary and Joseph under the star of Bethlehem',
      verse: '“And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.”',
      cite: 'JOHN 1:14 · KJV',
      cards: [
        ['1 · Luke 1:26–38', 'The angel visits Mary', 'God sent the angel Gabriel to a young woman named Mary in Nazareth: “Thou shalt conceive, and bring forth a son, and shalt call his name Jesus.” Mary answered in faith, “Be it unto me according to thy word.”'],
        ['2 · Matthew 1:18–25', 'Joseph\'s dream', 'Joseph was troubled, but an angel appeared to him in a dream: “Fear not to take unto thee Mary thy wife… she shall bring forth a son, and thou shalt call his name Jesus: for he shall save his people from their sins.”'],
        ['3 · Luke 2:1–5', 'The journey to Bethlehem', 'Caesar Augustus ordered a census, so Joseph and Mary travelled from Nazareth to Bethlehem, the city of David — exactly the little town Micah had named centuries before (Micah 5:2).'],
        ['4 · Luke 2:6–7', 'Born in a manger', 'While they were in Bethlehem, Mary\'s baby was born. She wrapped Him in swaddling clothes and laid Him in a manger, because there was no room for them in the inn. The King of kings arrived in humility.'],
        ['5 · Luke 2:8–20', 'Good news for shepherds', 'That night angels appeared to shepherds in the fields: “For unto you is born this day in the city of David a Saviour, which is Christ the Lord.” The shepherds hurried to see Jesus, then praised God and told everyone.'],
        ['6 · Matthew 2:1–12', 'The wise men worship', 'Wise men from the east followed a star to the child, fell down and worshipped Him, and opened their treasures: gold for a King, frankincense for God, and myrrh pointing to His death for us.']
      ],
      bottom: [
        ['His names', 'Jesus · Immanuel · Christ the Lord', 'Jesus means “the LORD saves” (Matthew 1:21). Immanuel means “God with us” (Matthew 1:23). Isaiah called Him Wonderful Counsellor, Mighty God, Everlasting Father, Prince of Peace (Isaiah 9:6).'],
        ['Why He came', 'To save, to be with us, to bring peace', '“For God so loved the world, that he gave his only begotten Son” (John 3:16). Jesus came to save us from our sins, to dwell with us, and to bring peace on earth (Luke 2:14).'],
        ['A Christmas prayer', 'Thank You, God, for Jesus', '“Father, thank You for sending Your Son at Christmas. Fill our home with His peace, help us trust Your promises, and let our lives shine with His love. In Jesus\' name, Amen.”']
      ]
    },
    newyear: {
      label: 'New Year', emoji: '✨', devotion: 'Start the New Year devotion',
      eyebrow: 'New Year, New Beginning',
      heading: 'Stepping into a new year <span class="serif-accent">with steady faith</span>',
      lead: 'Christmas has passed, and a new year is at the door. “Behold, I will do a new thing” (Isaiah 43:19) — thank God for the year behind you, and step into the year ahead with Him.',
      note: 'Now showing automatically: New Year, New Beginning · 26 December - 31 January. This tab updates itself when the season changes.',
      image: 'assets/hero_family_bible.jpg',
      imageAlt: 'A family reading an open glowing Bible together at the start of a new year',
      verse: '“Behold, I will do a new thing; now it shall spring forth; shall ye not know it?”',
      cite: 'ISAIAH 43:19 · KJV',
      cards: [
        ['1 · Psalm 103:2', 'Thank God for last year', 'Before resolutions, gratitude: “Bless the LORD, O my soul, and forget not all his benefits.” Name the ways God carried your family this year — answered prayers, daily bread, and mercy in hard days.'],
        ['2 · Lamentations 3:22–23', 'Remember His faithfulness', '“It is of the LORD\'s mercies that we are not consumed… great is thy faithfulness.” The God who was faithful in every month behind you will be faithful in every month ahead.'],
        ['3 · 1 John 1:9', 'Start clean', 'A new year is a good time to confess and be forgiven: “If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.” Don\'t carry old guilt into a new year.'],
        ['4 · Jeremiah 29:11', 'Trust His plan', '“For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.” You don\'t need the whole map — you need the Shepherd who holds it.'],
        ['5 · Psalm 90:12', 'Number your days', '“So teach us to number our days, that we may apply our hearts unto wisdom.” Choose one small daily rhythm for this year — a morning psalm, a family verse, a prayer before bed — and keep it.'],
        ['6 · 2 Corinthians 5:17', 'Walk in newness', '“If any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.” The new year\'s best beginning is not a new habit, but a new heart in Jesus.']
      ],
      bottom: [
        ['His promise', 'I will do a new thing', 'God is not finished with your family\'s story. He makes a way in the wilderness and rivers in the desert (Isaiah 43:19) — watch for His new thing this year.'],
        ['Our response', 'Seek first His kingdom', '“Seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you” (Matthew 6:33). Put Jesus first in the calendar, and the rest finds its place.'],
        ['A New Year prayer', 'Lord, lead us this year', '“Father, thank You for the year behind us and for Your mercy every morning. Forgive us, guide our family, and teach us to number our days. We trust Your plan for this new year, in Jesus\' name, Amen.”']
      ]
    },
    lent: {
      label: 'Lent', emoji: '🕊️', devotion: 'Start the Lent devotion',
      eyebrow: 'Quiet Reflection',
      heading: 'Forty days of <span class="serif-accent">humble prayer</span>',
      lead: 'Lent slows us down before the cross. Slow down the noise of the week with short family Psalms, honest prayer, and honest conversations around the dinner table.',
      note: 'Now showing automatically: Lent · Ash Wednesday to Holy Saturday. This tab updates itself when the season changes.',
      image: 'assets/hero_family_bible.jpg',
      imageAlt: 'A family reading an open glowing Bible together in quiet reflection',
      verse: '“Rend your heart, and not your garments, and turn unto the LORD your God: for he is gracious and merciful.”',
      cite: 'JOEL 2:13 · KJV',
      cards: [
        ['1 · Joel 2:12–13', 'Return to the Lord', '“Turn ye even to me with all your heart.” Lent begins not with giving something up, but with coming back to God — who is gracious, merciful, and slow to anger.'],
        ['2 · Matthew 6:6', 'Pray in secret', 'Jesus taught us to pray to the Father who sees in secret. Set aside a quiet corner and a few unhurried minutes each day this Lent.'],
        ['3 · Matthew 6:16–18', 'Fast with a glad heart', 'Fasting is not for show. Give up something small, and let every hunger pang turn your heart toward Jesus, the Bread of Life.'],
        ['4 · Matthew 6:3–4', 'Give quietly', '“Let not thy left hand know what thy right hand doeth.” Lent is a season to bless someone in secret — a meal, a visit, an encouraging word.'],
        ['5 · Psalm 51:10', 'Create in me a clean heart', 'David\'s prayer is ours: “Create in me a clean heart, O God; and renew a right spirit within me.” Confession is the doorway to joy restored.'],
        ['6 · Luke 9:23', 'Take up your cross daily', '“If any man will come after me, let him deny himself, and take up his cross daily, and follow me.” Lent walks with Jesus toward Jerusalem — one faithful day at a time.']
      ],
      bottom: [
        ['Why forty days?', 'Jesus in the wilderness', 'Jesus fasted forty days before beginning His ministry (Matthew 4:2). Lent mirrors His journey and prepares our hearts for Easter.'],
        ['Our response', 'Less noise, more Jesus', 'Turn down the noise — fewer screens, slower meals, shorter prayers said slowly. Make room, and He fills it.'],
        ['A Lent prayer', 'Search me, O God', '“Father, search my heart and show me what needs to change. Give me a clean heart and a willing spirit, and lead me to the cross of Jesus. Amen.”']
      ]
    },
    easter: {
      label: 'Easter', emoji: '🌅', devotion: 'Start the Easter devotion',
      eyebrow: 'He Is Risen',
      heading: 'The empty tomb changes <span class="serif-accent">every ending</span>',
      lead: 'From Good Friday to Resurrection morning, explore how the cross and the empty tomb fulfill every promise from Genesis onward. He is risen indeed!',
      note: 'Now showing automatically: Easter · Easter Sunday to Pentecost. This tab updates itself when the season changes.',
      image: 'assets/hero_family_bible.jpg',
      imageAlt: 'A family reading an open glowing Bible together on Easter morning',
      verse: '“He is not here: for he is risen, as he said. Come, see the place where the Lord lay.”',
      cite: 'MATTHEW 28:6 · KJV',
      cards: [
        ['1 · Matthew 28:1–6', 'The empty tomb', 'Early on the first day of the week, Mary Magdalene and the other Mary came to the tomb — and heard the angel\'s words: “He is not here: for he is risen, as he said.”'],
        ['2 · John 20:11–18', 'Mary hears her name', 'Weeping outside the tomb, Mary turned at the sound of her name: “Mary.” The risen Jesus knows His own by name — and He knows yours.'],
        ['3 · Luke 24:13–35', 'The road to Emmaus', 'Two disciples walked home sad, and a Stranger opened the Scriptures to them. Their hearts burned within them — and at the breaking of bread, they knew Him.'],
        ['4 · John 20:24–29', 'Thomas believes', '“My Lord and my God!” said Thomas. Jesus answered, “Blessed are they that have not seen, and yet have believed.” That blessing is for us.'],
        ['5 · Matthew 28:18–20', 'The Great Commission', '“Go ye therefore, and teach all nations… and, lo, I am with you alway, even unto the end of the world.” Easter sends us out with His presence.'],
        ['6 · Acts 1:8', 'Power is coming', '“Ye shall receive power, after that the Holy Ghost is come upon you.” Easter looks forward to Pentecost — the risen Jesus still gives His Spirit today.']
      ],
      bottom: [
        ['His promise', 'I am the resurrection', '“I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live” (John 11:25). Death is not the end of the story.'],
        ['Our response', 'Tell someone today', 'Mary ran to tell the disciples. Easter faith is news to share — tell one person today: “Jesus is alive, and He loves you.”'],
        ['An Easter prayer', 'Thank You, risen Lord', '“Lord Jesus, thank You for the cross and the empty tomb. Fill our home with resurrection joy, and help us live as people of the new morning. Amen.”']
      ]
    },
    jesus: {
      label: 'Life of Jesus', emoji: '✝️', devotion: 'Start the Life of Jesus devotion',
      eyebrow: 'The Life of Jesus',
      heading: 'Every miracle, parable <span class="serif-accent">&amp; gentle word</span>',
      lead: 'Walk through the Gospels with your children — from the wedding at Cana to feeding five thousand with five loaves and two fish.',
      note: 'Now showing automatically: The Life of Jesus. This tab updates itself when the season changes.',
      image: 'assets/hero_family_bible.jpg',
      imageAlt: 'A family reading an open glowing Bible together, walking through the Gospels',
      verse: '“I am come that they might have life, and that they might have it more abundantly.”',
      cite: 'JOHN 10:10 · KJV',
      cards: [
        ['1 · Matthew 3:13–17', 'The baptism of Jesus', 'Jesus was baptised in the Jordan, the heavens opened, and the Father\'s voice said, “This is my beloved Son, in whom I am well pleased.”'],
        ['2 · Matthew 4:18–22', 'Calling the disciples', '“Follow me, and I will make you fishers of men.” Ordinary fishermen left their nets — Jesus still calls ordinary people today.'],
        ['3 · Matthew 5–7', 'The Sermon on the Mount', 'Blessed are the poor in spirit, the meek, the merciful, the peacemakers. Jesus\' greatest sermon shows us the upside-down kingdom of heaven.'],
        ['4 · John 2:1–11', 'Water into wine', 'At a wedding in Cana, Jesus turned water into wine — His first miracle, showing His glory and His care for everyday joy.'],
        ['5 · Matthew 14:13–21', 'Feeding the five thousand', 'Five loaves and two fish, placed in Jesus\' hands, fed a multitude with baskets to spare. Little becomes much when He blesses it.'],
        ['6 · Luke 15:11–32', 'The prodigal son', 'A lost son, a waiting father, a running embrace. Jesus\' parable shows us the Father\'s heart for every wanderer who comes home.']
      ],
      bottom: [
        ['His words', 'Never man spake like this man', 'The officers sent to arrest Jesus came back empty-handed: “Never man spake like this man” (John 7:46). His words still carry life.'],
        ['His compassion', 'Moved with compassion', 'Again and again the Gospels say Jesus was “moved with compassion” — for the hungry, the sick, the lost. That is the heart we follow.'],
        ['A family prayer', 'Jesus, walk with us', '“Lord Jesus, walk with our family through the Gospels this season. Teach us Your words, show us Your heart, and make us more like You. Amen.”']
      ]
    }
  };

  function easterSunday(year) {
    // Anonymous Gregorian computus
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(year, month - 1, day);
  }

  // istDate is 'YYYY-MM-DD' in Asia/Kolkata
  function seasonForDate(istDate) {
    const [y, mo, d] = istDate.split('-').map(Number);
    const t = Date.UTC(y, mo - 1, d);
    const DAY = 86400000;
    if (mo === 12 && d <= 25) return 'christmas';
    if ((mo === 12 && d >= 26) || mo === 1) return 'newyear';
    const easter = easterSunday(y);
    if (t >= easter - 46 * DAY && t < easter) return 'lent';
    if (t >= easter && t <= easter + 49 * DAY) return 'easter';
    return 'jesus';
  }

  function istToday() {
    const p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).forEach(x => { p[x.type] = x.value; });
    return `${p.year}-${p.month}-${p.day}`;
  }

  function applySeason() {
    const today = istToday();
    const id = seasonForDate(today);
    const s = seasonContent[id];
    if (!s) return;
    const [y, mo] = today.split('-').map(Number);
    const seasonYear = id === 'newyear' && mo === 12 ? y + 1 : y;
    $$('[data-season-nav]').forEach(a => { a.textContent = s.label; });
    const emoji = $('#season-emoji');
    if (emoji) emoji.textContent = s.emoji;
    const heroBtn = $('#hero-devotion-btn');
    if (heroBtn) heroBtn.textContent = s.devotion;
    const eyebrow = $('#season-eyebrow');
    if (eyebrow) eyebrow.textContent = id === 'newyear' ? `${s.eyebrow} · ${seasonYear}` : s.eyebrow;
    const heading = $('#season-heading');
    if (heading) heading.innerHTML = s.heading;
    const lead = $('#season-lead');
    if (lead) lead.textContent = s.lead;
    const cardHtml = (list, badgeClass) => list.map(c => `
      <article class="story-card"><span class="badge ${badgeClass}">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p></article>`).join('');
    const cards = $('#season-cards');
    if (cards) cards.innerHTML = cardHtml(s.cards, 'badge-gold');
    const bottom = $('#season-bottom-cards');
    if (bottom) bottom.innerHTML = cardHtml(s.bottom, 'badge-teal');
    const img = $('#season-image');
    if (img) { img.src = s.image; img.alt = s.imageAlt; }
    const verse = $('#season-verse');
    if (verse) verse.textContent = s.verse;
    const cite = $('#season-verse-cite');
    if (cite) cite.textContent = s.cite;
    const note = $('#season-note');
    if (note) note.textContent = s.note;
    document.documentElement.dataset.season = id;
  }

  applySeason();
  setInterval(applySeason, 60000);
  window.BibleBuddiesSeason = { seasonForDate, applySeason };

  // Prophecy Poll
  const pollCounts = [42, 31, 38, 54];
  $$('#poll-options .poll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.vote);
      $$('#poll-options .poll-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const total = pollCounts.reduce((a, b) => a + b, 0) + 1;
      const pct = Math.round(((pollCounts[idx] + 1) / total) * 100);
      const fb = $('#poll-feedback');
      fb.style.display = 'block';
      fb.textContent = `Vote recorded! ${pct}% of families also chose ${btn.textContent} — share why in our Instagram comments.`;
    });
  });

  // Accordions (FAQ) — answers pop up instead of expanding inline
  $$('.accordion').forEach(acc => {
    $$('.accordion-trigger', acc).forEach(trig => {
      trig.setAttribute('aria-haspopup', 'dialog');
      trig.addEventListener('click', () => {
        const item = trig.closest('.accordion-item');
        const question = trig.querySelector('span') ? trig.querySelector('span').textContent.trim() : trig.textContent.trim();
        const panel = item.querySelector('.accordion-panel');
        openDetailPopup({
          trigger: trig,
          html: `<span class="eyebrow">Questions</span>
            <h2 style="color:var(--heading);margin:6px 40px 12px 0;">${question}</h2>
            <p style="font-size:16px;line-height:1.7;color:var(--ink);">${panel ? panel.innerHTML : ''}</p>`
        });
      });
    });
  });


  // Stories
  const stories = [
    {
      id: 'noah',
      meta: 'GENESIS 6–9 · AGES 3+',
      title: 'Noah and the Rainbow Promise',
      teaser: 'God asked Noah to build a boat far from the sea — and Noah obeyed, even when nobody understood why.',
      body: 'Long ago, the world grew loud and unkind, yet Noah walked faithfully with God. When God told Noah to build a giant wooden ark miles from any ocean, Noah trusted Him hammer by hammer. Soon animals arrived two by two — tiny beetles, tall giraffes, and roaring lions. Rain fell for forty days, keeping Noah’s family safe inside. When the waters finally dried, God painted a bright rainbow across the sky as a forever promise of His faithfulness.',
      verse: '“I do set my bow in the cloud, and it shall be for a token of a covenant between me and the earth.” — Genesis 9:13',
      question: 'When is it hard to obey God or your parents even when you don’t see why right away?',
      prayer: 'Dear God, thank You for keeping every promise and keeping us safe in Your care. Amen.'
    },
    {
      id: 'moses',
      meta: 'EXODUS 14 · AGES 5+',
      title: 'Moses and the Parted Sea',
      teaser: "Trapped between Pharaoh's army and the water, God's people learned that He makes a way where there is no way.",
      body: 'God’s people stood at the edge of the deep Red Sea with Pharaoh’s chariots rushing behind them. Everyone felt afraid — where could they go? Moses lifted his staff as God commanded, and all night a strong east wind pushed the sea back into two shimmering walls of water. Men, women, and little children walked straight across on dry ground! When the sea closed behind them, the people sang for joy.',
      verse: '“Fear ye not, stand still, and see the salvation of the LORD.” — Exodus 14:13',
      question: 'What is something that feels too big for you right now that you can trust God to walk through with you?',
      prayer: 'Lord, when the road ahead feels impossible, help us trust that You make a way. Amen.'
    },
    {
      id: 'nativity',
      meta: 'LUKE 2 · ALL AGES',
      title: 'The Night Jesus Was Born',
      teaser: 'No palace, no parade — a manger, some shepherds, and the best news the world has ever heard.',
      body: 'Caesar ordered everyone to travel to their family town, so Mary and Joseph walked all the way to little Bethlehem. Every guest room was full, so Jesus — the King of Kings — was wrapped snugly in cloths and laid in a soft hay manger. Outside on the dark hills, an angel lit up the night sky to tell humble shepherds: “Unto you is born this day a Saviour!” They hurried into Bethlehem and found the promised Child.',
      verse: '“For unto you is born this day in the city of David a Saviour, which is Christ the Lord.” — Luke 2:11',
      question: 'Why do you think God invited everyday shepherds first to meet baby Jesus?',
      prayer: 'Thank You, Jesus, for leaving heaven to come close to us. Help us welcome You into our home. Amen.'
    },
    {
      id: 'david',
      meta: '1 SAMUEL 17 · AGES 5+',
      title: 'David and the Giant',
      teaser: 'Everyone saw a giant too big to beat. David saw a God too big to fail — with just a sling and five smooth stones.',
      body: 'Goliath stood over nine feet tall in gleaming bronze armour, shouting at Israel’s army for forty days. Grown soldiers hid in their tents, but young shepherd boy David remembered how God had rescued him from lions and bears in the fields. Picking five smooth stones from a stream, David ran toward Goliath trusting not in his size, but in the living God — and one stone brought the giant down.',
      verse: '“The battle is the LORD’s.” — 1 Samuel 17:47',
      question: 'What reminds you that God is bigger than any scary problem you face?',
      prayer: 'Father, give us David’s courage to trust You before giants big or small. Amen.'
    },
    {
      id: 'joseph',
      meta: 'GENESIS 37–50 · AGES 7+',
      title: "Joseph's Waiting Season",
      teaser: 'A pit, a prison, and a palace — Joseph’s long wait shows how God turns what was meant for harm into good.',
      body: 'Joseph’s brothers sold him far from home out of jealousy, and even in Egypt he was wrongly put into prison for years. Yet every single place Joseph went, “the LORD was with Joseph.” In God’s exact timing, Joseph interpreted Pharaoh’s dreams, saved thousands from famine, and forgave the very brothers who hurt him.',
      verse: '“Ye thought evil against me; but God meant it unto good.” — Genesis 50:20',
      question: 'How can waiting patiently help our hearts grow kinder and stronger?',
      prayer: 'God, when answers take longer than we hoped, remind us You are working behind the scenes for good. Amen.'
    },
    {
      id: 'loaves',
      meta: 'JOHN 6:1–14 · AGES 4+',
      title: 'Five Loaves, Two Fish',
      teaser: 'A boy gave Jesus his small lunch, and more than five thousand people ate until they were full — with leftovers.',
      body: 'Thousands of hungry people sat on a green hillside listening to Jesus teach until evening. The disciples only found one small boy willing to share his lunch: five barley loaves and two little fish. Jesus took the boy’s tiny gift, gave thanks to His Father, and passed baskets out until everyone ate as much as they wanted — with twelve whole baskets left over!',
      verse: '“Give, and it shall be given unto you.” — Luke 6:38',
      question: 'What small thing can you share with someone this week so Jesus can multiply kindness?',
      prayer: 'Jesus, take our little offerings and use them to bless the people around us. Amen.'
    }
  ];

  $('#stories-grid').innerHTML = stories.map(s => `
    <article class="story-card">
      <div>
        <span class="story-meta">${s.meta}</span>
        <h3>${s.title}</h3>
        <p>${s.teaser}</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm read-story-btn" data-story="${s.id}" style="align-self:flex-start;">Read the story →</button>
    </article>
  `).join('');

  $$('.read-story-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = stories.find(x => x.id === btn.dataset.story);
      openModal(`
        <span class="badge badge-coral">${s.meta}</span>
        <h2 id="modal-title" style="color:var(--heading);">${s.title}</h2>
        <p style="font-size:16px;line-height:1.7;color:var(--ink);">${s.body}</p>
        <div style="background:var(--gold-bg);border-radius:14px;padding:16px 18px;margin:16px 0;">
          <strong style="display:block;font-size:12px;letter-spacing:0.08em;color:#8c630f;margin-bottom:6px;">MEMORY VERSE</strong>
          <span style="font-family:var(--font-serif);color:var(--heading);font-size:1.05rem;">${s.verse}</span>
        </div>
        <p style="margin:0 0 8px;"><strong>Question for little &amp; big hearts:</strong> ${s.question}</p>
        <p style="margin:0;color:var(--teal);"><strong>Family prayer:</strong> ${s.prayer}</p>
      `);
    });
  });

  // Kids Memory Verse — a new verse every day
  const kidsVerses = [
    ['I can do all things through Christ which strengtheneth me.','PHILIPPIANS 4:13','Jesus gives us strength for hard things, one step at a time.','say it before school, practice or a tricky task.'],
    ['Thy word is a lamp unto my feet, and a light unto my path.','PSALM 119:105','God’s Word shows us where to walk, like a torch in the dark.','say it when you need to make a good choice.'],
    ['Be strong and of a good courage; be not afraid.','JOSHUA 1:9','God is with you wherever you go, so you can be brave.','say it when something feels scary.'],
    ['The LORD is my shepherd; I shall not want.','PSALM 23:1','Jesus looks after us like a shepherd looks after his sheep.','say it at bedtime and rest.'],
    ['Rejoice in the Lord alway: and again I say, Rejoice.','PHILIPPIANS 4:4','We can be glad because God loves us, every day.','say it with a big smile this morning.'],
    ['Let all that ye do be done with love.','1 CORINTHIANS 16:14','Everything we do can show God’s love to others.','say it before helping someone today.'],
    ['God is our refuge and strength, a very present help in trouble.','PSALM 46:1','God is our safe place and He is always near.','say it when you feel worried.'],
    ['Trust in the LORD with all thine heart.','PROVERBS 3:5','We can trust God completely, even when we don’t understand.','say it when plans change.'],
    ['For God so loved the world, that he gave his only begotten Son.','JOHN 3:16','God loved us so much that He sent Jesus for us.','say it and thank God for Jesus.'],
    ['I will praise thee; for I am fearfully and wonderfully made.','PSALM 139:14','God made you carefully and wonderfully — on purpose!','say it looking in the mirror.'],
    ['Be ye kind one to another, tenderhearted, forgiving one another.','EPHESIANS 4:32','Kind hearts and quick forgiveness make families happy.','say it before you speak to a friend.'],
    ['The heavens declare the glory of God.','PSALM 19:1','The sky itself tells everyone how great God is.','say it when you look up at the sky.'],
    ['Jesus said, Suffer little children to come unto me.','MATTHEW 19:14','Jesus welcomes children — He loves to have you near.','say it when you pray today.'],
    ['Give thanks unto the LORD; for he is good.','PSALM 107:1','God is good, and His love never ends.','name three things to thank God for.'],
    ['Let your light so shine before men.','MATTHEW 5:16','Your good deeds can shine like a light for Jesus.','do one shining good deed today.'],
    ['The fruit of the Spirit is love, joy, peace.','GALATIANS 5:22','God’s Spirit grows good fruit in our hearts.','ask God to grow one fruit in you.'],
    ['Cast thy burden upon the LORD, and he shall sustain thee.','PSALM 55:22','Give your worries to God — He will carry you.','tell God one worry in prayer.'],
    ['He hath made every thing beautiful in his time.','ECCLESIASTES 3:11','God makes things beautiful at just the right time.','say it while you wait for something.'],
    ['Lo, I am with you alway, even unto the end of the world.','MATTHEW 28:20','Jesus promises to be with us always — never alone!','say it when you go somewhere new.'],
    ['Sing unto the LORD a new song.','PSALM 96:1','God loves to hear us sing to Him with joy.','sing your favourite worship song today.'],
    ['Children, obey your parents in the Lord: for this is right.','EPHESIANS 6:1','Obeying Mum and Dad pleases God.','obey quickly and cheerfully today.'],
    ['The LORD bless thee, and keep thee.','NUMBERS 6:24','God watches over you and keeps you safe.','say it as a blessing over your family.'],
    ['Faith is the substance of things hoped for.','HEBREWS 11:1','Faith trusts God for things we cannot see yet.','trust God for one unseen thing today.'],
    ['Pray without ceasing.','1 THESSALONIANS 5:17','We can talk to God all day, anywhere.','pray at three different times today.'],
    ['Let every thing that hath breath praise the LORD.','PSALM 150:6','Everything that breathes can praise God — that’s you!','praise God out loud right now.'],
    ['God is love; and he that dwelleth in love dwelleth in God.','1 JOHN 4:16','God is love, and His love lives in us.','show love to someone who needs it.'],
    ['Wait on the LORD: be of good courage.','PSALM 27:14','Waiting with courage — God will strengthen your heart.','wait patiently without complaining today.'],
    ['I am the good shepherd: the good shepherd giveth his life for the sheep.','JOHN 10:11','Jesus, our Good Shepherd, gave His life for us.','thank Jesus for loving you that much.'],
    ['Be still, and know that I am God.','PSALM 46:10','Quiet hearts remember that God is in control.','sit still and think about God for one minute.'],
    ['The joy of the LORD is your strength.','NEHEMIAH 8:10','God’s joy makes us strong inside.','share your joy with someone sad today.'],
    ['For unto you is born this day a Saviour, which is Christ the Lord.','LUKE 2:11','Jesus the Saviour was born for you — good news of great joy!','tell someone the good news today.']
  ];
  function dayOfYear(d) { return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); }
  const todayKidsVerse = kidsVerses[(dayOfYear(new Date()) - 1) % kidsVerses.length];
  const memVerseRaw = todayKidsVerse[0];
  const memWords = memVerseRaw.split(' ');
  const memBadge = $('#memory-verse-badge');
  if (memBadge) memBadge.textContent = 'TODAY · ' + new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }).toUpperCase() + ' · NEW VERSE EVERY DAY';
  const memRef = $('#memory-verse-ref'); if (memRef) memRef.textContent = todayKidsVerse[1] + ' · KJV';
  const memNote = $('#memory-verse-note'); if (memNote) memNote.innerHTML = '<strong>What it means:</strong> ' + todayKidsVerse[2];
  const memChallenge = $('#memory-verse-challenge'); if (memChallenge) memChallenge.innerHTML = '<strong>Challenge:</strong> ' + todayKidsVerse[3];
  function renderMemoryWords(hidePercent) {
    const countToHide = Math.floor((memWords.length * hidePercent) / 100);
    const order = memWords.map((_, i) => (i * 7 + 3) % memWords.length);
    const hiddenSet = new Set(order.slice(0, countToHide));
    $('#memory-verse-words').innerHTML = '“' + memWords.map((w, i) =>
      hiddenSet.has(i) ? `<span class="word-blank" aria-hidden="true">${w}</span>` : w
    ).join(' ') + '”';
  }
  renderMemoryWords(0);

  $$('#kids-memory [data-hide-level]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#kids-memory [data-hide-level]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMemoryWords(Number(btn.dataset.hideLevel));
    });
  });

  $('#copy-memory-verse-btn').addEventListener('click', () => {
    copyText(`“${memVerseRaw}” — ${todayKidsVerse[1]} (KJV)`, 'Memory verse copied!');
  });

  // Kids Quiz
  const quizQuestions = [
    { q: 'Who built a great ark and filled it with animals, two by two?', opts: ['Moses', 'Noah', 'David'], ans: 1, exp: 'Noah trusted God and built the ark (Genesis 6–9).' },
    { q: 'In which little town was baby Jesus born?', opts: ['Nazareth', 'Bethlehem', 'Jericho'], ans: 1, exp: 'Just as Micah 5:2 promised, Jesus was born in Bethlehem!' },
    { q: 'How many smooth stones did David pick from the stream?', opts: ['Five', 'Twelve', 'Forty'], ans: 0, exp: 'David picked five smooth stones, and trusted God with one sling (1 Samuel 17:40).' },
    { q: 'Who parted the Red Sea when God sent a strong wind?', opts: ['Abraham', 'Joseph', 'Moses'], ans: 2, exp: 'Moses lifted his staff and God made a dry path through the sea (Exodus 14).' },
    { q: 'What did the little boy share that Jesus multiplied for over 5,000 people?', opts: ['5 loaves & 2 fish', '7 figs & honey', '3 loaves & milk'], ans: 0, exp: 'Five barley loaves and two small fish became a feast with 12 baskets left over!' },
    { q: 'What sign did God put in the sky after the flood?', opts: ['A shooting star', 'A rainbow', 'A pillar of cloud'], ans: 1, exp: 'The rainbow is God’s covenant promise sign (Genesis 9:13).' },
    { q: 'Which son of Jacob went from a pit and prison to Pharaoh’s palace?', opts: ['Joseph', 'Isaac', 'Joshua'], ans: 0, exp: 'God was with Joseph through every waiting season (Genesis 37–50).' },
    { q: 'What does “Immanuel” mean?', opts: ['King of Israel', 'God with us', 'Promised Shepherd'], ans: 1, exp: 'Isaiah 7:14 and Matthew 1:23 teach us Immanuel means “God with us”!' }
  ];

  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuiz() {
    const item = quizQuestions[quizIdx];
    quizAnswered = false;
    $('#quiz-q-label').textContent = `Question ${quizIdx + 1} of ${quizQuestions.length}`;
    $('#quiz-q-text').textContent = item.q;
    $('#quiz-feedback').className = 'quiz-feedback';
    $('#quiz-feedback').textContent = '';
    $('#quiz-next-btn').hidden = true;
    $('#quiz-score-badge').textContent = `★ ${quizScore} of ${quizQuestions.length}`;

    const optsEl = $('#quiz-options');
    optsEl.innerHTML = item.opts.map((opt, idx) => `<button type="button" class="quiz-opt" data-idx="${idx}">${opt}</button>`).join('');
    $$('.quiz-opt', optsEl).forEach(btn => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.idx);
        $$('.quiz-opt', optsEl).forEach(b => b.disabled = true);
        if (chosen === item.ans) {
          btn.classList.add('correct');
          quizScore++;
          $('#quiz-feedback').className = 'quiz-feedback is-correct';
          $('#quiz-feedback').textContent = `Well done! ${item.exp}`;
        } else {
          btn.classList.add('wrong');
          $$('.quiz-opt', optsEl)[item.ans].classList.add('correct');
          $('#quiz-feedback').className = 'quiz-feedback is-wrong';
          $('#quiz-feedback').textContent = `Good try! ${item.exp}`;
        }
        $('#quiz-score-badge').textContent = `★ ${quizScore} of ${quizQuestions.length}`;
        if (quizIdx < quizQuestions.length - 1) {
          $('#quiz-next-btn').hidden = false;
        } else {
          $('#quiz-feedback').textContent += ` — Quiz finished! Final score: ${quizScore}/${quizQuestions.length}.`;
        }
      });
    });
  }

  $('#quiz-next-btn').addEventListener('click', () => {
    if (quizIdx < quizQuestions.length - 1) {
      quizIdx++;
      renderQuiz();
    }
  });

  $('#quiz-reset-btn').addEventListener('click', () => {
    quizIdx = 0;
    quizScore = 0;
    renderQuiz();
  });
  renderQuiz();

  // Noah's Ark Colouring Studio
  const palette = [
    { name: 'Coral red', hex: '#d9534f' },
    { name: 'Sunset gold', hex: '#f0b429' },
    { name: 'Meadow green', hex: '#38a169' },
    { name: 'Sky blue', hex: '#4aa3df' },
    { name: 'Deep navy', hex: '#1e3a6d' },
    { name: 'Lavender', hex: '#9b72cf' },
    { name: 'Warm oak', hex: '#a86434' },
    { name: 'Chestnut', hex: '#6f3e1d' },
    { name: 'Peach', hex: '#f7a072' },
    { name: 'Teal', hex: '#14867f' },
    { name: 'Cloud cream', hex: '#fff8e7' },
    { name: 'Pure white', hex: '#ffffff' }
  ];
  let activeColour = palette[0];

  const swatchesEl = $('#colour-swatches');
  swatchesEl.innerHTML = palette.map((c, idx) =>
    `<button type="button" class="swatch ${idx === 0 ? 'active' : ''}" data-idx="${idx}" title="${c.name}" aria-label="${c.name}" style="background:${c.hex};"></button>`
  ).join('');

  $$('.swatch', swatchesEl).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.swatch', swatchesEl).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeColour = palette[Number(btn.dataset.idx)];
      $('#chosen-colour-label').textContent = `Colour chosen: ${activeColour.name}. Now tap part of the picture.`;
    });
  });

  // A new colouring picture every day
  const P = 'class="paintable" data-default="#ffffff" fill="#ffffff" stroke="#132238" stroke-width="2.4"';
  const colouringScenes = [
    { title: "Colour Noah's ark & the rainbow", quote: '“I do set my bow in the cloud...” — Genesis 9:13. The rainbow is God’s promise sign.', svg: null },
    { title: 'Colour God’s creation', quote: '“In the beginning God created the heaven and the earth.” — Genesis 1:1', svg: `
      <rect class="paintable" data-default="#f2f7fd" x="0" y="0" width="640" height="420" fill="#f2f7fd" stroke="#132238" stroke-width="2"/>
      <circle ${P} cx="110" cy="90" r="48"/><circle ${P} cx="530" cy="80" r="30"/>
      <path ${P} d="M250 110 C230 110 220 92 232 80 C228 62 250 50 266 60 C280 44 308 50 314 70 C334 72 340 98 322 110 Z"/>
      <path ${P} d="M0 330 Q160 270 320 330 T640 330 V420 H0 Z"/>
      <path ${P} d="M300 340 L320 240 L340 340 Z"/><circle ${P} cx="320" cy="205" r="55"/>
      <circle ${P} cx="150" cy="345" r="16"/><circle ${P} cx="480" cy="350" r="16"/><circle ${P} cx="540" cy="330" r="13"/>
      <path ${P} d="M90 220 q18 -18 36 0 q18 -18 36 0 l-8 14 h-56 Z"/><path ${P} d="M430 190 q16 -16 32 0 q16 -16 32 0 l-7 12 h-50 Z"/>` },
    { title: 'Colour David & Goliath', quote: '“The battle is the LORD’s.” — 1 Samuel 17:47. God gives courage to the small!', svg: `
      <rect class="paintable" data-default="#f2f7fd" x="0" y="0" width="640" height="420" fill="#f2f7fd" stroke="#132238" stroke-width="2"/>
      <circle ${P} cx="560" cy="70" r="38"/>
      <path ${P} d="M0 350 Q180 300 360 350 T640 350 V420 H0 Z"/>
      <circle ${P} cx="180" cy="270" r="26"/><path ${P} d="M150 350 L160 296 H200 L210 350 Z"/>
      <path ${P} d="M205 310 L262 272 L270 284 L216 326 Z"/><circle ${P} cx="282" cy="262" r="13"/>
      <circle ${P} cx="470" cy="150" r="42"/><path ${P} d="M415 350 L430 192 H510 L525 350 Z"/>
      <path ${P} d="M425 230 L350 290 L362 308 L438 256 Z"/><path ${P} d="M512 230 L575 300 L558 314 L500 254 Z"/>
      <rect ${P} x="428" y="108" width="84" height="22" rx="8"/>` },
    { title: 'Colour Jonah & the big fish', quote: '“Now the LORD had prepared a great fish to swallow up Jonah.” — Jonah 1:17', svg: `
      <rect class="paintable" data-default="#e6f2fa" x="0" y="0" width="640" height="420" fill="#e6f2fa" stroke="#132238" stroke-width="2"/>
      <path ${P} d="M0 90 Q40 70 80 90 T160 90 T240 90 T320 90 T400 90 T480 90 T560 90 T640 90 V0 H0 Z"/>
      <path ${P} d="M90 260 C170 160 420 150 520 250 C420 350 170 360 90 260 Z"/>
      <path ${P} d="M520 250 L600 185 L592 250 L600 315 Z"/>
      <circle cx="185" cy="238" r="9" fill="#132238"/>
      <path ${P} d="M300 300 C330 335 390 335 415 300 C390 322 330 322 300 300 Z"/>
      <circle ${P} cx="140" cy="140" r="14"/><circle ${P} cx="480" cy="130" r="18"/><circle ${P} cx="530" cy="165" r="11"/>
      <path ${P} d="M0 385 Q40 365 80 385 T160 385 T240 385 T320 385 T400 385 T480 385 T560 385 T640 385 V420 H0 Z"/>` },
    { title: 'Colour baby Jesus in the manger', quote: '“For unto you is born this day a Saviour, which is Christ the Lord.” — Luke 2:11', svg: `
      <rect class="paintable" data-default="#f7efd9" x="0" y="0" width="640" height="420" fill="#f7efd9" stroke="#132238" stroke-width="2"/>
      <path ${P} d="M320 40 l14 34 37 3 -28 24 9 36 -32 -20 -32 20 9 -36 -28 -24 37 -3 Z"/>
      <path ${P} d="M120 190 L320 110 L520 190 L495 190 L320 132 L145 190 Z"/>
      <rect ${P} x="170" y="190" width="26" height="170"/><rect ${P} x="444" y="190" width="26" height="170"/>
      <path ${P} d="M215 300 H425 L400 360 H240 Z"/>
      <path ${P} d="M240 360 L225 395 M400 360 L415 395" stroke-width="7"/>
      <circle ${P} cx="320" cy="272" r="34"/>
      <path ${P} d="M255 300 C285 272 355 272 385 300 C350 318 290 318 255 300 Z"/>
      <circle ${P} cx="130" cy="330" r="26"/><circle ${P} cx="515" cy="330" r="26"/>` },
    { title: 'Colour Moses & the Red Sea', quote: '“Fear ye not, stand still, and see the salvation of the LORD.” — Exodus 14:13', svg: `
      <rect class="paintable" data-default="#f2f7fd" x="0" y="0" width="640" height="420" fill="#f2f7fd" stroke="#132238" stroke-width="2"/>
      <circle ${P} cx="320" cy="70" r="36"/>
      <path ${P} d="M0 420 V150 C70 120 130 150 150 220 C165 280 150 350 190 420 Z"/>
      <path ${P} d="M640 420 V150 C570 120 510 150 490 220 C475 280 490 350 450 420 Z"/>
      <path ${P} d="M190 420 C240 360 400 360 450 420 Z"/>
      <circle ${P} cx="320" cy="250" r="24"/><path ${P} d="M292 360 L300 274 H340 L348 360 Z"/>
      <path ${P} d="M340 285 L410 215 L420 226 L352 300 Z"/>
      <rect ${P} x="408" y="180" width="12" height="180" rx="6"/>` },
    { title: 'Colour Daniel & the lions', quote: '“My God hath sent his angel, and hath shut the lions’ mouths.” — Daniel 6:22', svg: `
      <rect class="paintable" data-default="#f7efd9" x="0" y="0" width="640" height="420" fill="#f7efd9" stroke="#132238" stroke-width="2"/>
      <path ${P} d="M0 360 Q320 320 640 360 V420 H0 Z"/>
      <circle ${P} cx="320" cy="215" r="26"/><path ${P} d="M292 360 L300 241 H340 L348 360 Z"/>
      <path ${P} d="M300 265 L255 300 L266 314 L306 286 Z"/><path ${P} d="M340 265 L385 300 L374 314 L334 286 Z"/>
      <circle ${P} cx="150" cy="300" r="52"/><circle ${P} cx="150" cy="300" r="34"/>
      <path ${P} d="M185 330 L265 345 L260 368 L180 358 Z"/>
      <circle ${P} cx="500" cy="305" r="46"/><circle ${P} cx="500" cy="305" r="29"/>
      <path ${P} d="M468 335 L395 350 L400 372 L472 362 Z"/>
      <circle cx="138" cy="292" r="4" fill="#132238"/><circle cx="162" cy="292" r="4" fill="#132238"/>
      <circle cx="490" cy="298" r="4" fill="#132238"/><circle cx="512" cy="298" r="4" fill="#132238"/>` }
  ];
  const arkSvgEl = $('#noah-ark-svg');
  colouringScenes[0].svg = arkSvgEl.innerHTML;
  const todayScene = colouringScenes[(dayOfYear(new Date()) - 1) % colouringScenes.length];
  arkSvgEl.innerHTML = todayScene.svg;
  arkSvgEl.setAttribute('aria-label', todayScene.title + ' — interactive colouring picture');
  const colTitle = $('#colouring-title'); if (colTitle) colTitle.textContent = todayScene.title;
  const colQuote = $('#colouring-quote'); if (colQuote) colQuote.textContent = todayScene.quote;
  const colBadge = $('#colouring-badge');
  if (colBadge) colBadge.textContent = 'COLOURING TIME · TODAY · NEW PICTURE EVERY DAY';

  function bindPaintable() {
    $$('#noah-ark-svg .paintable').forEach(shape => {
      shape.addEventListener('click', () => {
        shape.setAttribute('fill', activeColour.hex);
      });
    });
  }
  bindPaintable();

  $('#reset-ark-btn').addEventListener('click', () => {
    $$('#noah-ark-svg .paintable').forEach(shape => {
      shape.setAttribute('fill', shape.dataset.default || '#ffffff');
    });
    showToast('Canvas cleared!');
  });

  $('#download-ark-btn').addEventListener('click', () => {
    const svgEl = $('#noah-ark-svg');
    const svgStr = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 840;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      const a = document.createElement('a');
      a.download = 'noahs-ark-bible-buddies.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast('Downloading your coloured ark!');
    };
    img.src = url;
  });

  // Parent Prompts
  const parentPrompts = [
    { q: '“What is the best gift you have ever received? What gift did God give at Christmas?”', p: '“Thank You, God, for sending Jesus — the best gift of all.”', ref: 'Read together: Luke 2:11 · John 3:16' },
    { q: '“Where did you see someone show kindness today, and how can we show kindness tomorrow?”', p: '“Jesus, help our hands and words be gentle and generous tomorrow.”', ref: 'Read together: Ephesians 4:32' },
    { q: '“If you could ask Noah one question inside the ark, what would you ask him?”', p: '“Thank You, Lord, that we can trust Your promises through every storm.”', ref: 'Read together: Genesis 9:13' },
    { q: '“What is one thing you were worried about today that we can hand to God tonight?”', p: '“Father, hold our worries while we sleep and give us quiet peace.”', ref: 'Read together: 1 Peter 5:7' }
  ];
  let parentIdx = 0;

  $('#next-parent-prompt-btn').addEventListener('click', () => {
    parentIdx = (parentIdx + 1) % parentPrompts.length;
    const item = parentPrompts[parentIdx];
    $('#parent-prompt-q').textContent = item.q;
    $('#parent-prompt-prayer').innerHTML = `<strong>Pray together:</strong> ${item.p}`;
    $('#parent-prompt-ref').textContent = item.ref;
  });

  $('#copy-parent-prompt-btn').addEventListener('click', () => {
    const item = parentPrompts[parentIdx];
    copyText(`${item.q}\nPray together: ${item.p} (${item.ref})`, 'Question & prayer copied!');
  });

  // Family Tree
  const familyLine = [
    { name: 'Adam', ref: 'Genesis 2–3', text: 'The first man, formed by God in His image. Right after the fall, God promised a descendant of Eve would defeat evil (Genesis 3:15).', family: [{label:'Wife', value:'Eve — “the mother of all living” (Genesis 3:20)'}, {label:'Children', value:'Cain, Abel and Seth, and other sons and daughters (Genesis 4:1–2; 5:4)'}, {label:'Line continues through', value:'Seth → Enosh → … → Noah (Genesis 5)'}] },
    { name: 'Noah', ref: 'Genesis 6–9', text: 'Preserved through the flood in faith, carrying forward the promised family line with a rainbow covenant.', family: [{label:'Wife', value:'His wife, who entered the ark with him (Genesis 7:13)'}, {label:'Children', value:'Shem, Ham and Japheth (Genesis 6:10)'}, {label:'Line continues through', value:'Shem → … → Abraham (Genesis 11:10–26)'}] },
    { name: 'Abraham', ref: 'Genesis 12:1–3', text: 'Called out in faith with God’s covenant promise: “In thee shall all families of the earth be blessed.”', family: [{label:'Wife', value:'Sarah (Genesis 11:29)'}, {label:'Children', value:'Ishmael (by Hagar, Genesis 16) and Isaac, the child of promise (Genesis 21)'}, {label:'Line continues through', value:'Isaac (Genesis 17:19)'}] },
    { name: 'Isaac', ref: 'Genesis 21–22', text: 'The child of promise born in Abraham and Sarah’s old age — a reminder that nothing is too hard for the Lord.', family: [{label:'Parents', value:'Abraham and Sarah (Genesis 21:1–3)'}, {label:'Wife', value:'Rebekah (Genesis 24)'}, {label:'Children', value:'Twin sons Esau and Jacob (Genesis 25:24–26)'}, {label:'Line continues through', value:'Jacob (Genesis 28)'}] },
    { name: 'Jacob', ref: 'Genesis 28 · 35', text: 'Renamed Israel; father of the twelve tribes through whom God shaped His covenant nation.', family: [{label:'Parents', value:'Isaac and Rebekah'}, {label:'Wives', value:'Leah and Rachel (Genesis 29)'}, {label:'Children', value:'Twelve sons — Reuben, Simeon, Levi, Judah, Dan, Naphtali, Gad, Asher, Issachar, Zebulun, Joseph and Benjamin — and a daughter, Dinah (Genesis 35:23–26)'}, {label:'Line continues through', value:'Judah (Genesis 49:10)'}] },
    { name: 'Judah', ref: 'Genesis 49:10', text: 'Received the royal promise: “The sceptre shall not depart from Judah” — the tribe of King David and Jesus.', family: [{label:'Parents', value:'Jacob and Leah (Genesis 29:35)'}, {label:'Children', value:'Er, Onan and Shelah; and Perez and Zerah by Tamar (Genesis 38)'}, {label:'Line continues through', value:'Perez → Hezron → … → Boaz → Obed → Jesse → David (Ruth 4:18–22)'}] },
    { name: 'David', ref: '2 Samuel 7:12–16', text: 'Shepherd boy turned king, promised an everlasting throne and a righteous kingdom that will never end.', family: [{label:'Father', value:'Jesse of Bethlehem (1 Samuel 16)'}, {label:'Wives', value:'Including Michal, Abigail and Bathsheba (2 Samuel 3; 11)'}, {label:'Children', value:'Many sons and daughters, including Amnon, Absalom and Solomon (2 Samuel 3:2–5; 5:14)'}, {label:'Line continues through', value:'Solomon and the kings of Judah down to Joseph (Matthew 1:6–16)'}] },
    { name: 'Mary & Joseph', ref: 'Matthew 1 · Luke 1–2', text: 'Faithful descendants of David in Nazareth, called to raise the promised Messiah in humble obedience.', family: [{label:'Joseph', value:'Descendant of David; son of Jacob (Matthew 1:16)'}, {label:'Mary', value:'Found favour with God; cousin of Elizabeth (Luke 1:28–36)'}, {label:'Children', value:'Jesus, and later James, Joses, Simon, Judas and sisters (Matthew 13:55–56)'}] },
    { name: 'Jesus', ref: 'Luke 2:11', text: 'The promised descendant of Adam, Abraham, Judah and David — born in Bethlehem, announced to shepherds: “A Saviour, which is Christ the Lord.” Every promise, kept.', family: [{label:'Mother', value:'Mary (Luke 1:31)'}, {label:'Earthly father', value:'Joseph, of the house of David (Luke 2:4)'}, {label:'Family', value:'Brothers James, Joses, Simon and Judas, and sisters (Matthew 13:55–56)'}, {label:'Promise', value:'Descendant of Adam, Abraham, Judah and David — every promise kept (Luke 2:11)'}] }
  ];

  let activeTreeIdx = familyLine.length - 1;
  function treeDetailHtmlFor(idx) {
    const cur = familyLine[idx];
    return `
      <span class="badge badge-gold">${cur.ref}</span>
      <h2 style="font-size:1.8rem;color:var(--heading);margin:10px 40px 8px 0;">${cur.name}</h2>
      <p style="margin:0 0 16px;color:var(--muted);font-size:15.5px;line-height:1.65;">${cur.text}</p>
      <div style="display:grid;gap:10px;">${(cur.family || []).map((f, i) => `<div class="detail-popup-body-inner" style="animation-delay:${80 + i * 55}ms;border:1px solid var(--border);border-radius:12px;padding:12px 16px;background:var(--surface-soft);"><strong style="color:var(--heading);">${f.label}:</strong> <span style="color:var(--muted);">${f.value}</span></div>`).join('')}</div>
    `;
  }
  function renderTree() {
    const track = $('#family-tree-track');
    track.innerHTML = familyLine.map((n, idx) =>
      `<button type="button" class="tree-node ${idx === activeTreeIdx ? 'active' : ''}" data-idx="${idx}">${n.name}</button>` +
      (idx < familyLine.length - 1 ? '<span class="tree-arrow" aria-hidden="true">→</span>' : '')
    ).join('');

    const cur = familyLine[activeTreeIdx];
    const treeDetailHtml = `
      <span class="badge badge-gold">${cur.ref}</span>
      <h3 style="font-size:1.5rem;color:var(--heading);">${cur.name}</h3>
      <p style="margin:0 0 16px;color:var(--muted);font-size:15.5px;">${cur.text}</p>
      <div style="display:grid;gap:10px;">${(cur.family || []).map(f => `<div style="border:1px solid var(--border);border-radius:12px;padding:12px 16px;background:var(--surface);"><strong style="color:var(--heading);">${f.label}:</strong> <span style="color:var(--muted);">${f.value}</span></div>`).join('')}</div>
    `;

    $$('.tree-node', track).forEach(btn => {
      btn.setAttribute('aria-haspopup', 'dialog');
      btn.addEventListener('click', () => {
        activeTreeIdx = Number(btn.dataset.idx);
        renderTree();
        const trigger = $$('.tree-node', track)[activeTreeIdx] || btn;
        openDetailPopup({ trigger, html: treeDetailHtmlFor(activeTreeIdx) });
      });
    });
  }
  renderTree();

  // 7-Day Christmas Reading Plan
  const christmasDays = [
    { day: 'DAY 1', title: 'The promise in the garden', desc: "Christmas begins with a promise made in humanity's darkest moment: a descendant is coming who will crush evil.", ref: 'Read: Genesis 3:1–15' },
    { day: 'DAY 2', title: 'A virgin shall conceive', desc: "Isaiah's sign to King Ahaz, and Joseph's dream — Immanuel, God with us, is on His way.", ref: 'Read: Isaiah 7:10–14 · Matthew 1:18–25' },
    { day: 'DAY 3', title: 'Little Bethlehem', desc: 'The small town named centuries in advance, and the journey that brought Mary and Joseph there right on time.', ref: 'Read: Micah 5:1–5 · Luke 2:1–7' },
    { day: 'DAY 4', title: 'Wonderful Counsellor', desc: 'The child with the magnificent names: Wonderful Counsellor, Mighty God, Everlasting Father, Prince of Peace.', ref: 'Read: Isaiah 9:1–7' },
    { day: 'DAY 5', title: 'Good news for shepherds', desc: 'Angels, a sky full of praise, and ordinary workers who ran to see the Saviour — then told everyone.', ref: 'Read: Luke 2:8–20' },
    { day: 'DAY 6', title: 'Wise men and a star', desc: 'Travellers from the east follow the star, bow before the child, and open their treasures.', ref: 'Read: Matthew 2:1–12' },
    { day: 'DAY 7', title: 'Why Jesus came', desc: 'Christmas Day: the Word became flesh and dwelt among us, full of grace and truth.', ref: 'Read: John 1:1–14 · John 3:16' }
  ];

  let xmasDone = JSON.parse(localStorage.getItem('bb_xmas_done') || '[]');

  function renderXmasPlan() {
    const list = $('#christmas-plan-list');
    list.innerHTML = christmasDays.map((d, idx) => {
      const done = xmasDone.includes(idx);
      return `
        <div class="reading-day-row ${done ? 'completed' : ''}">
          <div>
            <span style="font-size:11.5px;font-weight:700;letter-spacing:0.1em;color:var(--gold-light);">${d.day} · ${d.ref}</span>
            <h4 style="margin:3px 0 4px;font-size:1.1rem;color:#ffffff;">${d.title}</h4>
            <p style="margin:0;font-size:14px;color:rgba(255,255,255,0.78);">${d.desc}</p>
          </div>
          <button type="button" class="btn ${done ? 'btn-gold' : 'btn-outline'} btn-sm xmas-toggle-btn" data-idx="${idx}">
            ${done ? '✓ Read' : 'Mark as read'}
          </button>
        </div>
      `;
    }).join('');

    const pct = Math.round((xmasDone.length / christmasDays.length) * 100);
    $('#christmas-plan-progress-text').textContent = `${xmasDone.length} of ${christmasDays.length} days read`;
    $('#christmas-plan-progress-bar').style.width = `${pct}%`;

    $$('.xmas-toggle-btn', list).forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        if (xmasDone.includes(i)) xmasDone = xmasDone.filter(x => x !== i);
        else xmasDone.push(i);
        localStorage.setItem('bb_xmas_done', JSON.stringify(xmasDone));
        renderXmasPlan();
      });
    });
  }
  $('#reset-christmas-plan-btn').addEventListener('click', () => {
    xmasDone = [];
    localStorage.setItem('bb_xmas_done', '[]');
    renderXmasPlan();
  });
  renderXmasPlan();

  // 10 Reading Plans
  const allPlans = [
    {
      id: 'first-steps', cat: ['7'], badge: '7 DAYS', meta: 'New to the Bible · 10 minutes a day',
      title: 'First Steps with Jesus',
      desc: 'Never read the Bible before, or coming back after a long time? Start with Jesus Himself — who He is, why He came, and what He offers you — in seven short readings.',
      days: [
        ['The Word became flesh', 'John 1:1–14'],
        ['The God who comes looking for you', 'Luke 15:1–10'],
        ['Blessed are the poor in spirit', 'Matthew 5:1–16'],
        ['Forgiven and healed', 'Mark 2:1–12'],
        ['Why Jesus died', 'John 19:16–30'],
        ['He is risen', 'John 20:1–18'],
        ['The Holy Spirit and the first church', 'Acts 2:1–21, 36–47']
      ]
    },
    {
      id: 'genesis', cat: ['long', 'family'], badge: '21 DAYS', meta: 'Families and study groups · 15 minutes a day',
      title: 'Genesis: In the Beginning',
      desc: 'The whole first book of the Bible in three weeks — creation, the fall, Noah, Abraham, Isaac, Jacob and Joseph — the foundation every other Bible story stands on.',
      days: [
        ['Days 1–3: Creation & The Garden', 'Genesis 1–2'],
        ['Days 4–6: The Fall & Promise', 'Genesis 3–4'],
        ['Days 7–9: Noah & The Rainbow', 'Genesis 6–9'],
        ['Days 10–13: The Call of Abraham', 'Genesis 12–17'],
        ['Days 14–16: Isaac & Jacob', 'Genesis 21–28'],
        ['Days 17–19: Joseph in Egypt', 'Genesis 37–41'],
        ['Days 20–21: Reconciliation & Blessing', 'Genesis 45–50']
      ]
    },
    {
      id: 'psalms', cat: ['10-14', 'family'], badge: '14 DAYS', meta: 'Anyone, in any season · 5–10 minutes a day',
      title: 'Psalms for Every Season',
      desc: 'Fourteen psalms for joy, sorrow, fear, gratitude and everything between. Read one slowly each morning, or pray one aloud each night.',
      days: [
        ['The blessed tree planted by rivers', 'Psalm 1'],
        ['The Shepherd who leads', 'Psalm 23'],
        ['The LORD is my light & salvation', 'Psalm 27'],
        ['Taste and see that the LORD is good', 'Psalm 34'],
        ['God is our refuge and strength', 'Psalm 46'],
        ['Create in me a clean heart', 'Psalm 51'],
        ['He that dwelleth in the secret place', 'Psalm 91']
      ]
    },
    {
      id: 'proverbs', cat: ['long'], badge: '31 DAYS', meta: 'Daily wisdom seekers · 10 minutes a day',
      title: 'Proverbs in a Month',
      desc: 'One chapter of Proverbs for every day of the month — read the chapter that matches today’s date. Note one verse each day and carry it with you.',
      days: [
        ['Week 1: Trusting with all your heart', 'Proverbs 1–7'],
        ['Week 2: Wisdom at the crossroads', 'Proverbs 8–14'],
        ['Week 3: A soft answer & gentle tongue', 'Proverbs 15–21'],
        ['Week 4: Diligence, friendship & strength', 'Proverbs 22–31']
      ]
    },
    {
      id: 'women', cat: ['10-14'], badge: '10 DAYS', meta: 'Women, and everyone learning from them · 10–15 minutes a day',
      title: 'Women of the Bible',
      desc: 'Ten women whose faith changed history — from Eve and Hagar to Mary and Lydia. Your season is not wasted; God writes women into His story.',
      days: [
        ['Eve & Hagar: The God who sees me', 'Genesis 3; 16'],
        ['Miriam & Deborah: Courageous worship', 'Exodus 15; Judges 4'],
        ['Ruth: Loyal kindness in hard fields', 'Ruth 1–4'],
        ['Hannah: Honest prayer in waiting', '1 Samuel 1–2'],
        ['Esther: For such a time as this', 'Esther 4'],
        ['Mary & Lydia: Faithful surrender & hospitality', 'Luke 1; Acts 16']
      ]
    },
    {
      id: 'heroes', cat: ['10-14'], badge: '10 DAYS', meta: 'When you need courage to believe · 10 minutes a day',
      title: 'Heroes of Faith',
      desc: "Walk through Hebrews 11, God's hall of faith — ordinary people who trusted an extraordinary God. Read the story, then the verse that remembers them.",
      days: [
        ['Abel & Enoch: Walking with God', 'Hebrews 11:1–6'],
        ['Noah: Building before the rain', 'Hebrews 11:7'],
        ['Abraham & Sarah: Looking for a city', 'Hebrews 11:8–19'],
        ['Moses: Choosing Christ over Egypt', 'Hebrews 11:23–29'],
        ['Rahab, Gideon & David: Strength in weakness', 'Hebrews 11:30–40']
      ]
    },
    {
      id: 'waiting', cat: ['7'], badge: '7 DAYS', meta: 'Anyone in a waiting season · 10 minutes a day',
      title: 'Prayer & Hope in the Waiting',
      desc: 'For the season when heaven feels quiet and the answer is slow. Seven readings to pray through, one a day — delay is not denial.',
      days: [
        ['Wait on the LORD, be of good courage', 'Psalm 27:13–14'],
        ['They that wait shall renew their strength', 'Isaiah 40:28–31'],
        ['My times are in Thy hand', 'Psalm 31:14–16'],
        ['In due season we shall reap', 'Galatians 6:9'],
        ['Joseph’s forgotten pause', 'Genesis 40–41'],
        ['Hannah’s quiet tears heard', '1 Samuel 1:9–20'],
        ['Waiting with joy like Simeon', 'Luke 2:25–32']
      ]
    },
    {
      id: 'bedtime', cat: ['10-14', 'family'], badge: '14 DAYS', meta: 'Parents and kids aged 3–10 · 5 minutes at bedtime',
      title: 'Family Bedtime Stories',
      desc: 'Fourteen favourite stories to read aloud, one each night for two weeks. Keep it simple: read, ask “what did God do in this story?”, and pray one short prayer together.',
      days: [
        ['Creation & God’s good world', 'Genesis 1'],
        ['Noah & the rainbow promise', 'Genesis 6–9'],
        ['David & the giant Goliath', '1 Samuel 17'],
        ['Daniel in the lions’ den', 'Daniel 6'],
        ['Jonah & the big fish', 'Jonah 1–3'],
        ['The Good Samaritan', 'Luke 10:25–37'],
        ['The Lost Sheep found', 'Luke 15:1–7']
      ]
    },
    {
      id: 'miracles', cat: ['10-14', 'family'], badge: '14 DAYS', meta: 'Families and new believers · 10 minutes a day',
      title: 'Miracles & Parables of Jesus',
      desc: 'Two weeks with Jesus at work and Jesus teaching — a miracle one day, a parable the next. The same Jesus is still doing miracles today.',
      days: [
        ['Water into wine at Cana', 'John 2:1–11'],
        ['The Sower and the four soils', 'Matthew 13:1–23'],
        ['Calming the storm on Galilee', 'Mark 4:35–41'],
        ['The Prodigal Son welcomed home', 'Luke 15:11–32'],
        ['Feeding five thousand', 'John 6:1–14'],
        ['Lazarus called from the tomb', 'John 11:1–44']
      ]
    },
    {
      id: 'nt90', cat: ['long'], badge: '90 DAYS · 13 WEEKS', meta: 'Ready for a bigger journey · 15 minutes a day',
      title: 'New Testament in 90 Days',
      desc: 'The whole New Testament in about three months: 20 chapters a week — roughly three chapters a day, with a day each week to catch up or rest. Matthew to Revelation, nothing skipped.',
      days: [
        ['Weeks 1–3: Matthew & Mark', 'Matthew 1 – Mark 16'],
        ['Weeks 4–6: Luke & John', 'Luke 1 – John 21'],
        ['Weeks 7–9: Acts & Romans–2 Corinthians', 'Acts 1 – 2 Corinthians 13'],
        ['Weeks 10–11: Galatians–Philemon', 'Galatians 1 – Philemon 1'],
        ['Weeks 12–13: Hebrews–Revelation', 'Hebrews 1 – Revelation 22']
      ]
    }
  ];

  let activePlanFilter = 'all';
  let openPlanId = 'first-steps';
  let planProgress = JSON.parse(localStorage.getItem('bb_plans_done') || '{}');

  function renderPlansDirectory() {
    const filtered = allPlans.filter(p => activePlanFilter === 'all' || p.cat.includes(activePlanFilter));
    const grid = $('#plans-directory-grid');
    grid.innerHTML = filtered.map(p => {
      const isOpen = p.id === openPlanId;
      return `
        <article class="plan-card ${isOpen ? 'active-plan' : ''}">
          <div>
            <div class="badge-row">
              <span class="badge badge-teal">${p.badge}</span>
              <span style="font-size:12.5px;color:var(--muted);font-weight:600;">${p.meta}</span>
            </div>
            <h3>${p.title}</h3>
            <p style="color:var(--muted);font-size:14px;margin:0 0 14px;">${p.desc}</p>
          </div>
          <button type="button" class="btn ${isOpen ? 'btn-teal' : 'btn-outline'} btn-sm open-plan-btn" data-plan-id="${p.id}" aria-haspopup="dialog" style="align-self:flex-start;">
            ${isOpen ? '✓ Open this plan again' : 'Open this plan'}
          </button>
        </article>
      `;
    }).join('');

    $$('.open-plan-btn', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        openPlanId = btn.dataset.planId;
        renderActivePlan();
        renderPlansDirectory();
        // The plan details pop up instead of scrolling down to a panel below.
        const trigger = $$('.open-plan-btn', grid).find(b => b.dataset.planId === openPlanId) || btn;
        openDetailPopup({ trigger, node: $('#active-plan-panel'), wide: true });
      });
    });
  }

  function renderActivePlan() {
    const plan = allPlans.find(p => p.id === openPlanId) || allPlans[0];
    const planIdx = allPlans.indexOf(plan) + 1;
    const doneArr = planProgress[plan.id] || [];
    $('#active-plan-eyebrow').textContent = `PLAN ${planIdx} OF ${allPlans.length} · ${plan.badge} · ${plan.meta.toUpperCase()}`;
    $('#active-plan-title').textContent = plan.title;
    $('#active-plan-progress-label').textContent = `${doneArr.length} of ${plan.days.length} portions read`;
    $('#active-plan-progress-bar').style.width = `${Math.round((doneArr.length / plan.days.length) * 100)}%`;

    const container = $('#active-plan-days');
    container.innerHTML = plan.days.map(([title, ref], idx) => {
      const isDone = doneArr.includes(idx);
      return `
        <div class="reading-day-row detail-popup-body-inner ${isDone ? 'completed' : ''}" style="animation-delay:${Math.min(idx, 14) * 55}ms">
          <div>
            <span style="font-size:11.5px;font-weight:700;letter-spacing:0.08em;color:var(--teal);">PORTION ${idx + 1} · ${ref}</span>
            <h4 style="margin:3px 0 0;font-size:1.05rem;color:var(--heading);">${title}</h4>
          </div>
          <button type="button" class="btn ${isDone ? 'btn-teal' : 'btn-outline'} btn-sm plan-day-toggle" data-idx="${idx}">
            ${isDone ? '✓ Read' : 'Mark read'}
          </button>
        </div>
      `;
    }).join('');

    $$('.plan-day-toggle', container).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const cur = planProgress[plan.id] || [];
        planProgress[plan.id] = cur.includes(idx) ? cur.filter(x => x !== idx) : [...cur, idx];
        localStorage.setItem('bb_plans_done', JSON.stringify(planProgress));
        renderActivePlan();
      });
    });
  }

  $('#copy-active-plan-btn').addEventListener('click', () => {
    const plan = allPlans.find(p => p.id === openPlanId) || allPlans[0];
    const txt = `${plan.title} (${plan.badge})\n` + plan.days.map(([t, r], i) => `${i + 1}. ${t} — ${r}`).join('\n');
    copyText(txt, 'Reading plan copied!');
  });

  $$('#plan-filter-pills .pill').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#plan-filter-pills .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activePlanFilter = btn.dataset.planCat;
      renderPlansDirectory();
    });
  });

  // Kids Christian songs — lyrics with real, freely-licensed recordings
  const kidsSongs = [
    { title: 'Jesus Loves Me', ref: 'John 3:16 · classic children’s hymn',
      audio: 'https://archive.org/download/jamendo-520513/01-2030669-James%20R%20Palmer-Jesus%20Loves%20Me%20This%20I%20Know%20-%20Fun.mp3',
      credit: 'Sung by James R Palmer · CC BY-NC-ND 3.0',
      lyrics: ['Jesus loves me, this I know,','for the Bible tells me so.','Little ones to Him belong;','they are weak, but He is strong.','','Yes, Jesus loves me!','Yes, Jesus loves me!','Yes, Jesus loves me!','The Bible tells me so.'] },
    { title: 'This Little Light of Mine', ref: 'Matthew 5:16 · traditional',
      audio: 'https://archive.org/download/jamendo-623780/01-2298796-Charlie%20Mosbrook-This%20Little%20Light%20of%20Mine.mp3',
      credit: 'Sung by Charlie Mosbrook · CC BY-NC-ND 3.0',
      lyrics: ['This little light of mine,','I’m gonna let it shine.','This little light of mine,','I’m gonna let it shine.','This little light of mine,','I’m gonna let it shine,','let it shine, let it shine, let it shine!'] },
    { title: 'He’s Got the Whole World in His Hands', ref: 'Psalm 95:4 · traditional spiritual',
      audio: 'https://archive.org/download/hes-got-the-whole-world-in-his-hands/He%27s%20Got%20the%20Whole%20World%20In%20His%20Hands.mp3',
      credit: 'Derek Piotr, April & Phil Margera · CC BY-NC-SA 4.0',
      lyrics: ['He’s got the whole world in His hands,','He’s got the whole world in His hands,','He’s got the whole world in His hands,','He’s got the whole world in His hands.','','He’s got the little tiny baby in His hands…','He’s got you and me, brother, in His hands…','He’s got everybody here in His hands…'] },
    { title: 'Away in a Manger', ref: 'Luke 2:7 · Christmas carol',
      audio: 'https://archive.org/download/jamendo-634820/01-2320739-Bobby%20Cole-Away%20in%20a%20Manger%20_Traditional%20Festive%20Christmas%20Holiday%20Music%20Male%20Vocal_.mp3',
      credit: 'Sung by Bobby Cole · CC BY-NC-ND 3.0',
      lyrics: ['Away in a manger, no crib for a bed,','the little Lord Jesus laid down His sweet head.','The stars in the bright sky looked down where He lay,','the little Lord Jesus, asleep on the hay.'] },
    { title: 'Go Tell It on the Mountain', ref: 'Luke 2:10 · traditional spiritual',
      audio: 'https://archive.org/download/jamendo-466050/01-1908606-lesfm-Go%20Tell%20It%20On%20The%20Mountain.mp3',
      credit: 'lesfm · CC BY-NC-ND 3.0',
      lyrics: ['Go tell it on the mountain,','over the hills and everywhere;','go tell it on the mountain,','that Jesus Christ is born!','','While shepherds kept their watching','o’er silent flocks by night,','behold throughout the heavens','there shone a holy light.'] },
    { title: 'Joy to the World', ref: 'Psalm 98 · Christmas hymn',
      audio: 'https://archive.org/download/PUBLICDOMAINJoytotheWorld/joytotheworld.mp3',
      credit: 'Public domain recording · CC BY 2.5',
      lyrics: ['Joy to the world, the Lord is come!','Let earth receive her King;','let every heart prepare Him room,','and heaven and nature sing,','and heaven and nature sing,','and heaven, and heaven and nature sing.'] }
  ];
  const songsEl = $('#kids-songs');
  if (songsEl) {
    const song = kidsSongs[(dayOfYear(new Date()) - 1) % kidsSongs.length];
    songsEl.innerHTML = `
      <article class="story-card">
        <div>
          <span class="badge badge-teal">Song of the Day</span>
          <h3>${song.title}</h3>
          <p class="muted-meta">${song.ref} · a new song every day</p>
          <p style="white-space:pre-line;line-height:1.7;">${song.lyrics.join('\n')}</p>
        </div>
        <audio controls preload="none" style="width:100%;" src="${song.audio}"></audio>
        <p class="muted-meta">${song.credit} · via Internet Archive</p>
      </article>`;
    // Only one song plays at a time
    $$('audio', songsEl).forEach(player => {
      player.addEventListener('play', () => {
        $$('audio', songsEl).forEach(other => { if (other !== player) other.pause(); });
      });
    });
  }


  // Kids weekly theme: one verse, story, song, picture and quiz for the whole week
  const kidsWeekThemes = [
    { theme:'Noah and the Rainbow', verse:'I do set my bow in the cloud, and it shall be for a token of the covenant.', ref:'GENESIS 9:13', meaning:'God keeps His promises. The rainbow reminds us He always will.', challenge:'look for a rainbow or draw one and thank God for His promises.',
      storyTitle:'Noah Trusts God', storyRef:'Genesis 6–9', story:['God told Noah to build a big ark because a flood was coming. Noah obeyed, even though it had never rained like that before.','Noah gathered his family and the animals, two by two, and God shut them safely inside. Rain fell and water covered the earth, but God remembered Noah.','When the water went down, Noah built an altar and thanked God. Then God put a beautiful rainbow in the sky — His promise sign for everyone to see.'],
      song:2, scene:0, sunPrayer:'Dear God, thank You for this new week. Help us trust Your promises like Noah did, every single day. Amen.',
      quiz:[['Who built the ark?',['Moses','Noah','David'],1,'Noah obeyed God and built the ark.'],['How many of each animal went into the ark?',['Two by two','Ten each','Only one'],0,'The animals came two by two.'],['What sign did God put in the sky?',['A star','A rainbow','A cloud shaped like a boat'],1,'The rainbow is God’s promise sign (Genesis 9:13).'],['What did Noah do when he left the ark?',['Built an altar and thanked God','Went to sleep','Built a tower'],0,'Noah worshipped and thanked God first.'],['What is our verse this week about?',['God’s rainbow promise','A king’s crown','A lost sheep'],0,'Genesis 9:13 — God set His bow in the cloud.']],
      satTalk:'What promise of God did you remember this week? Where did you see God keep His word?', satPrayer:'Thank You, God, for this week and for keeping every promise. We are grateful for the week coming — help us trust You in it. Amen.' },
    { theme:'God Made Everything', verse:'In the beginning God created the heaven and the earth.', ref:'GENESIS 1:1', meaning:'God made everything — the sky, the sea, the animals and you!', challenge:'name five things God made and thank Him for each one.',
      storyTitle:'God Creates the World', storyRef:'Genesis 1–2', story:['In the beginning, God created the heavens and the earth. He said, “Let there be light,” and there was light!','Day by day God made the sky, the seas, plants, the sun and moon, birds, fish and animals. Everything He made was good.','Then God made people in His own image and rested on the seventh day. He looked at everything He had made, and it was very good.'],
      song:2, scene:1, sunPrayer:'Dear God, thank You for this new week and for making our beautiful world. Help us enjoy and look after Your creation. Amen.',
      quiz:[['Who created the heaven and the earth?',['God','Adam','Noah'],0,'In the beginning God created everything (Genesis 1:1).'],['What did God say first?',['Let there be rain','Let there be light','Let there be animals'],1,'God said, “Let there be light.”'],['On which day did God rest?',['The first day','The third day','The seventh day'],2,'God rested on the seventh day.'],['How did God say His creation was?',['Very good','Too small','Not finished'],0,'God saw everything He made, and it was very good.'],['Who is made in God’s image?',['Only kings','People — including you!','Nobody'],1,'God made people in His own image.']],
      satTalk:'What was your favourite thing God made that you noticed this week?', satPrayer:'Thank You, God, for this week and for everything You made. We are grateful for the week coming — help us care for Your world. Amen.' },
    { theme:'David the Brave Shepherd', verse:'Be strong and of a good courage; be not afraid.', ref:'JOSHUA 1:9', meaning:'God is with you wherever you go, so you can be brave like David.', challenge:'say the verse when something feels scary this week.',
      storyTitle:'David and Goliath', storyRef:'1 Samuel 17', story:['David was a young shepherd who loved God. A giant soldier named Goliath was frightening Israel’s army, and nobody dared to fight him.','David said, “The LORD who rescued me from the lion and the bear will rescue me from this giant.” He took his sling and five smooth stones from the stream.','David ran towards Goliath, swung his sling, and the stone struck the giant down. God gave the victory — David was brave because God was with him.'],
      song:1, scene:2, sunPrayer:'Dear God, thank You for this new week. Make us brave like David, because You are always with us. Amen.',
      quiz:[['What was David’s job?',['A shepherd','A king','A fisherman'],0,'David looked after his father’s sheep.'],['Who was the giant?',['Samson','Goliath','Pharaoh'],1,'Goliath frightened the whole army.'],['How many smooth stones did David pick?',['Five','Twelve','One hundred'],0,'David picked five smooth stones (1 Samuel 17:40).'],['What did David use?',['A sword','A sling','A bow'],1,'David trusted God with his sling.'],['Why could David be brave?',['He was the biggest','God was with him','He was not scared of anything'],1,'Our verse says God is with us — be strong and courageous.']],
      satTalk:'When did you need to be brave this week? How did God help you?', satPrayer:'Thank You, God, for this week and for being with us in scary moments. We are grateful for the week coming — make us brave in it. Amen.' },
    { theme:'Jonah and the Big Fish', verse:'Salvation is of the LORD.', ref:'JONAH 2:9', meaning:'God rescues us. Even inside the big fish, Jonah prayed and God heard him.', challenge:'pray to God whenever you need help this week.',
      storyTitle:'Jonah Runs, God Rescues', storyRef:'Jonah 1–3', story:['God told Jonah to go to the city of Nineveh, but Jonah ran away on a ship going the other way. A great storm came, and Jonah knew it was because he had disobeyed.','Jonah was thrown into the sea, and God sent a huge fish to swallow him. Inside the fish for three days, Jonah prayed to God.','God made the fish spit Jonah onto dry land. This time Jonah obeyed, went to Nineveh, and the people listened to God and changed their ways.'],
      song:0, scene:3, sunPrayer:'Dear God, thank You for this new week. Help us obey You quickly, and thank You that You always hear our prayers. Amen.',
      quiz:[['Where did God send Jonah?',['Nineveh','Bethlehem','Egypt'],0,'God sent Jonah to Nineveh.'],['What did Jonah do first?',['Obeyed at once','Ran away on a ship','Hid in a cave'],1,'Jonah tried to run from God.'],['What swallowed Jonah?',['A whale shark','A huge fish','A sea monster'],1,'God sent a great fish (Jonah 1:17).'],['How long was Jonah inside the fish?',['Three days','One hour','Forty days'],0,'Jonah was inside for three days and nights.'],['What did Jonah do inside the fish?',['Slept','Prayed to God','Sang a song'],1,'Jonah prayed, and God heard him.']],
      satTalk:'Was there a time this week you needed God’s help? What happened when you prayed?', satPrayer:'Thank You, God, for this week and for hearing our prayers. We are grateful for the week coming — help us obey You in it. Amen.' },
    { theme:'Baby Jesus Is Born', verse:'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.', ref:'LUKE 2:11', meaning:'Jesus the Saviour was born for you — the best good news ever!', challenge:'tell someone the good news about Jesus this week.',
      storyTitle:'The First Christmas', storyRef:'Luke 2 · Matthew 1', story:['Mary and Joseph travelled from Nazareth to Bethlehem because Caesar ordered everyone to be counted. The town was full, and there was no room for them to stay.','In Bethlehem, Mary’s baby was born. She wrapped Him in cloths and laid Him in a manger — a feeding box for animals. His name was Jesus, just as the angel had said.','That night, angels appeared to shepherds in the fields with wonderful news: “For unto you is born this day a Saviour, which is Christ the Lord.” The shepherds hurried to see baby Jesus and praised God.'],
      song:3, scene:4, sunPrayer:'Dear God, thank You for this new week and for sending Jesus to be our Saviour. Help us share the good news with joy. Amen.',
      quiz:[['Where was baby Jesus born?',['Nazareth','Bethlehem','Jerusalem'],1,'Jesus was born in Bethlehem (Luke 2).'],['Where did Mary lay baby Jesus?',['In a cradle','In a manger','In a basket'],1,'She laid Him in a manger.'],['Who heard the angels’ good news first?',['Kings','Shepherds','Soldiers'],1,'Angels appeared to shepherds in the fields.'],['What does our verse call Jesus?',['A Saviour, Christ the Lord','A carpenter','A shepherd boy'],0,'Luke 2:11 — a Saviour, which is Christ the Lord.'],['What did the shepherds do after seeing Jesus?',['Went home quietly','Praised God and told everyone','Fell asleep'],1,'They glorified and praised God.']],
      satTalk:'What part of the Christmas story did you love most this week? Who can we tell about Jesus?', satPrayer:'Thank You, God, for this week and for the gift of Jesus. We are grateful for the week coming — help us shine His light in it. Amen.' },
    { theme:'Moses and the Red Sea', verse:'The LORD shall fight for you, and ye shall hold your peace.', ref:'EXODUS 14:14', meaning:'God fights for His people. We can be still and trust Him.', challenge:'when you feel stuck this week, pray and trust God to make a way.',
      storyTitle:'God Makes a Way Through the Sea', storyRef:'Exodus 14', story:['God’s people had escaped from Egypt, but Pharaoh’s army chased after them. In front of them was the Red Sea, and behind them were the soldiers. They were trapped!','Moses told the people, “Do not be afraid. The LORD shall fight for you.” Then Moses stretched out his hand over the sea.','God sent a strong wind all night and made a dry path through the water, with walls of sea on both sides. God’s people walked through safely — God had made a way!'],
      song:4, scene:5, sunPrayer:'Dear God, thank You for this new week. When things look impossible, help us remember that You make a way. Amen.',
      quiz:[['Who led God’s people out of Egypt?',['Moses','David','Jonah'],0,'Moses led Israel out of Egypt.'],['What was in front of the people?',['A mountain','The Red Sea','A desert only'],1,'The Red Sea blocked their way.'],['What did Moses stretch over the sea?',['His hand','A sword','A flag'],0,'Moses stretched out his hand (Exodus 14:21).'],['How did God dry the path?',['With the sun','With a strong wind all night','With fire'],1,'God sent a strong east wind.'],['What does our verse promise?',['We must fight alone','The LORD shall fight for you','Run away fast'],1,'Exodus 14:14 — the LORD shall fight for you.']],
      satTalk:'When did God make a way for you this week, even when it looked impossible?', satPrayer:'Thank You, God, for this week and for making a way for us. We are grateful for the week coming — we trust You in it. Amen.' },
    { theme:'Daniel and the Lions', verse:'My God hath sent his angel, and hath shut the lions’ mouths.', ref:'DANIEL 6:22', meaning:'God protected Daniel because Daniel trusted Him and kept praying.', challenge:'pray to God every day this week, like Daniel did.',
      storyTitle:'Daniel in the Lions’ Den', storyRef:'Daniel 6', story:['Daniel loved God and prayed to Him three times every day. Some jealous men tricked the king into making a law that nobody could pray to anyone except the king.','Daniel kept praying to God anyway. So he was thrown into a den full of hungry lions, and a stone was rolled over the entrance.','In the morning the king hurried to the den — and Daniel was alive! God had sent His angel and shut the lions’ mouths. Daniel trusted God, and God protected him.'],
      song:1, scene:6, sunPrayer:'Dear God, thank You for this new week. Help us pray to You every day and trust You like Daniel did. Amen.',
      quiz:[['How many times a day did Daniel pray?',['Once','Three times','Never'],1,'Daniel prayed three times a day.'],['Why was Daniel thrown to the lions?',['He kept praying to God','He stole food','He ran away'],0,'Daniel would not stop praying to God.'],['Who shut the lions’ mouths?',['The king','God’s angel','Daniel himself'],1,'God sent His angel (Daniel 6:22).'],['How did the king feel in the morning?',['Angry','Very glad Daniel was alive','Sleepy'],1,'The king was overjoyed.'],['What can we learn from Daniel?',['Hide when things are hard','Keep praying and trust God','Never pray'],1,'Daniel trusted God and kept praying.']],
      satTalk:'How did praying to God help you this week? What are you thankful for?', satPrayer:'Thank You, God, for this week and for protecting us. We are grateful for the week coming — help us keep praying in it. Amen.' }
  ];
  const sundayWeek = () => { const n = new Date(); const days = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 86400000; return Math.floor((days + 4) / 7); };
  const weekIndex = (sundayWeek() + 6) % kidsWeekThemes.length;
  const weekTheme = kidsWeekThemes[weekIndex];
  // Apply the weekly theme to the panels
  if (memBadge) memBadge.textContent = 'VERSE OF THE WEEK · ' + weekTheme.theme.toUpperCase();
  if (memRef) memRef.textContent = weekTheme.ref + ' · KJV';
  if (memNote) memNote.innerHTML = '<strong>What it means:</strong> ' + weekTheme.meaning;
  if (memChallenge) memChallenge.innerHTML = '<strong>Challenge:</strong> ' + weekTheme.challenge;
  memWords.length = 0; weekTheme.verse.split(' ').forEach(w => memWords.push(w));
  renderMemoryWords(0);
  quizQuestions.length = 0; weekTheme.quiz.forEach(q => quizQuestions.push({ q:q[0], opts:q[1], ans:q[2], exp:q[3] }));
  quizIdx = 0; quizScore = 0; renderQuiz();
  const quizEyebrow = $('#kids-quiz .eyebrow'); if (quizEyebrow) quizEyebrow.textContent = 'Bible Quiz · 5 Questions · ' + weekTheme.theme;
  const scene = colouringScenes[weekTheme.scene];
  arkSvgEl.innerHTML = scene.svg; bindPaintable();
  if (colTitle) colTitle.textContent = scene.title;
  if (colQuote) colQuote.textContent = scene.quote;
  if (colBadge) colBadge.textContent = 'COLOURING TIME · PICTURE OF THE WEEK · ' + weekTheme.theme.toUpperCase();
  if (songsEl) {
    const song = kidsSongs[weekTheme.song];
    songsEl.innerHTML = `<article class="story-card"><div><span class="badge badge-teal">Song of the Week · ${weekTheme.theme}</span><h3>${song.title}</h3><p class="muted-meta">${song.ref}</p><p style="white-space:pre-line;line-height:1.7;">${song.lyrics.join('\n')}</p></div><audio controls preload="none" style="width:100%;" src="${song.audio}"></audio><p class="muted-meta">${song.credit} · via Internet Archive</p></article>`;
  }
  const singHeading = $('#kids-singalong h3'); if (singHeading) singHeading.textContent = 'Song of the Week';
  const memHeading = $('#kids-memory .eyebrow'); if (memHeading) memHeading.textContent = 'Memory Verse of the Week';

  (function kidsWeek() {
    const days = {
      0: { name:'Sunday', title:'Talk & pray — start of the week', panel:'kids-parents',
           body:`<p class="muted-text">This week's theme is <strong>${weekTheme.theme}</strong>. Begin the week together with this prayer:</p><blockquote style="font-size:1.15rem;line-height:1.7;">“${weekTheme.sunPrayer}”</blockquote>`, cta:'Talk & pray together', link:'#kids-parents' },
      1: { name:'Monday', title:'Learn the verse of the week', panel:'kids-memory',
           body:`<blockquote style="font-size:1.25rem;line-height:1.7;">“${weekTheme.verse}”</blockquote><p class="muted-meta">${weekTheme.ref} · KJV</p><p class="muted-text"><strong>What it means:</strong> ${weekTheme.meaning}</p><p class="muted-text">Practise it below with hide-the-words, a few words at a time, all week long.</p>`, cta:'Practise the verse', link:'#kids-memory' },
      2: { name:'Tuesday', title:'Read a story — ' + weekTheme.storyTitle, panel:null,
           body:`<p class="muted-meta">${weekTheme.storyRef} · based on this week's verse (${weekTheme.ref})</p>` + weekTheme.story.map(function(p){ return '<p class="muted-text" style="line-height:1.8;">' + p + '</p>'; }).join('') + `<p class="muted-text"><strong>Remember:</strong> “${weekTheme.verse}” — ${weekTheme.ref}</p>`, cta:'Read more stories', link:'#stories' },
      3: { name:'Wednesday', title:'Sing along — song of the week', panel:'kids-singalong',
           body:`<p class="muted-text">This week's song goes with our story, <strong>${weekTheme.storyTitle}</strong>. Press play below, follow the lyrics together, and sing loudly!</p>`, cta:'Sing along', link:'#kids-singalong' },
      4: { name:'Thursday', title:"Colour today's picture", panel:'kids-colouring',
           body:`<p class="muted-text">This week's colouring picture is from our story, <strong>${weekTheme.storyTitle}</strong>. Pick a colour and tap part of the picture below to fill it in, then download your masterpiece.</p>`, cta:"Colour the picture", link:'#kids-colouring' },
      5: { name:'Friday', title:'Take the quiz — 5 questions', panel:'kids-quiz',
           body:`<p class="muted-text">Five questions about this week's story, <strong>${weekTheme.storyTitle}</strong>, and our verse (${weekTheme.ref}). Answer together below and earn stars!</p>`, cta:'Take the quiz', link:'#kids-quiz' },
      6: { name:'Saturday', title:'Talk & pray — end of the week', panel:'kids-parents',
           body:`<p class="muted-text"><strong>Discuss together:</strong> ${weekTheme.satTalk}</p><p class="muted-text">Our story was <strong>${weekTheme.storyTitle}</strong> (${weekTheme.storyRef}) and our verse was “${weekTheme.verse}” (${weekTheme.ref}).</p><blockquote style="font-size:1.15rem;line-height:1.7;">“${weekTheme.satPrayer}”</blockquote>`, cta:'Talk & pray together', link:'#kids-parents' }
    };
    function selectKidsDay(key, openPopup, trigger) {
      const day = days[key];
      $$('.day-chip[data-kids-day]').forEach(chip => {
        const selected = Number(chip.dataset.kidsDay) === key;
        chip.classList.toggle('today', selected);
        chip.classList.toggle('active', selected);
        chip.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
      const detailHtml = `<span class="badge badge-gold">${day.name} · ${weekTheme.theme}</span><h3 style="margin:10px 40px 6px 0;">${day.title}</h3>${day.body}` +
        (day.panel ? '' : `<a href="${day.link}" class="btn btn-primary btn-sm">${day.cta}</a>`);
      const detail = $('#kids-day-detail');
      if (detail) detail.innerHTML = detailHtml;
      // Activity panels stay hidden in the page; the chosen day pops up instead.
      ['kids-memory','kids-quiz','kids-colouring','kids-singalong','kids-parents'].forEach(id => {
        const panel = document.getElementById(id);
        if (panel && !detailPopupState) panel.hidden = true;
      });
      const pq = $('#parent-prompt-q'), pp = $('#parent-prompt-prayer'), pr = $('#parent-prompt-ref');
      if (key === 0) { if(pq) pq.textContent = '“' + weekTheme.sunPrayer + '”'; if(pp) pp.innerHTML = '<strong>Theme of the week:</strong> ' + weekTheme.theme; if(pr) pr.textContent = 'Verse of the week: ' + weekTheme.ref; }
      if (key === 6) { if(pq) pq.textContent = '“' + weekTheme.satTalk + '”'; if(pp) pp.innerHTML = '<strong>Pray together:</strong> “' + weekTheme.satPrayer + '”'; if(pr) pr.textContent = 'Story: ' + weekTheme.storyRef + ' · Verse: ' + weekTheme.ref; }
      if (openPopup) {
        openDetailPopup({
          trigger: trigger || null,
          headerHtml: detailHtml,
          node: day.panel ? document.getElementById(day.panel) : null,
          wide: day.panel === 'kids-colouring' || day.panel === 'kids-parents'
        });
      }
    }
    const todayKidsDay = new Date().getDay();
    $$('.day-chip[data-kids-day]').forEach(chip => {
      const chipDay = Number(chip.dataset.kidsDay);
      if (chipDay > todayKidsDay) {
        chip.disabled = true;
        chip.title = 'Come back on this day';
      } else {
        chip.setAttribute('aria-haspopup', 'dialog');
        chip.addEventListener('click', () => selectKidsDay(chipDay, true, chip));
      }
    });
    selectKidsDay(todayKidsDay);
  })();


  // Daily verse scrolling ticker at the top
  (function verseTicker() {
    const track = $('#verse-ticker-track');
    if (!track) return;
    function sync() {
      const t = $('#daily-verse-text'), r = $('#daily-verse-ref');
      if (t && r) track.textContent = '✦ Daily Bible Verse: ' + t.textContent + ' — ' + r.textContent + ' ✦';
    }
    sync(); setInterval(sync, 2000);
  })();
  // Top-right Menu dropdown
  (function topMenu() {
    const btn = $('#top-menu-btn'), panel = $('#top-menu-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', (e) => { e.stopPropagation(); panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); });
    panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { panel.hidden = true; }));
    document.addEventListener('click', (e) => { if (!panel.contains(e.target)) panel.hidden = true; });
  })();
  // 7-Day Christmas Plan popup
  (function christmasPlanPopup() {
    const link = $('#christmas-plan-link'), modal = $('#christmas-plan-modal');
    if (!link || !modal) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const src = $('#christmas-plan-list'), dst = $('#christmas-plan-modal-list');
      if (src && dst) dst.innerHTML = src.innerHTML;
      modal.hidden = false;
    });
    $('#christmas-plan-close').addEventListener('click', () => { modal.hidden = true; });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.hidden = true; });
  })();


// Women & Men of the Bible Spotlight — one woman and one man each week, from Vivin's list
  (function spotlight() {
    const people = [{"name": "Adam", "tag": "Man of the Bible · First man", "ref": "Genesis 2:7", "verse": "“And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.”", "story": "Adam was the first man, created by God and placed in the Garden of Eden to care for it. He disobeyed God and sin entered the world, yet God still promised a Saviour who would come through his family line.", "lesson": "God made us for fellowship with Him, and even after failure He offers hope."}, {"name": "Abel", "tag": "Man of the Bible · Righteous faith", "ref": "Hebrews 11:4", "verse": "“By faith Abel offered unto God a more excellent sacrifice than Cain, by which he obtained witness that he was righteous.”", "story": "Abel, Adam's son, brought God an offering from his flock with a sincere heart, and God accepted it. Though his brother Cain killed him in jealousy, Abel's faith still speaks to us today.", "lesson": "God looks at the heart behind our worship."}, {"name": "Enoch", "tag": "Man of the Bible · Walked with God", "ref": "Genesis 5:24", "verse": "“And Enoch walked with God: and he was not; for God took him.”", "story": "Enoch lived in a dark time yet walked closely with God day by day. God honoured his faith by taking him to heaven without his seeing death.", "lesson": "A daily walk with God is the greatest life of all."}, {"name": "Noah", "tag": "Man of the Bible · Obedience", "ref": "Genesis 6:22", "verse": "“Thus did Noah; according to all that God commanded him, so did he.”", "story": "Noah built the ark by faith when no rain was in sight, obeying God in a corrupt generation. God saved his family through the flood and set the rainbow as a covenant sign.", "lesson": "Obey God even when others don't understand."}, {"name": "Abraham", "tag": "Man of the Bible · Father of faith", "ref": "Hebrews 11:8", "verse": "“By faith Abraham, when he was called to go out into a place which he should after receive for an inheritance, obeyed; and he went out, not knowing whither he went.”", "story": "Abraham left his home at God's call, trusting a promise he could not yet see. Through waiting and surrender he became the father of faith, and through his line Jesus came to bless all nations.", "lesson": "Trust the Guide, not the map."}, {"name": "Lot", "tag": "Man of the Bible · God's mercy", "ref": "Genesis 19:16", "verse": "“And while he lingered, the men laid hold upon his hand... the LORD being merciful unto him.”", "story": "Lot chose the well-watered plain near Sodom, and compromise slowly pulled his family into danger. Yet God in mercy rescued him before judgement fell on the city.", "lesson": "Choose God's way early; His mercy still rescues."}, {"name": "Isaac", "tag": "Man of the Bible · Trust", "ref": "Genesis 26:24", "verse": "“Fear not, for I am with thee, and will bless thee.”", "story": "Isaac, the child of promise, trusted God through famine and conflict over wells. God renewed Abraham's covenant with him and blessed him in the land.", "lesson": "God is with you in seasons of waiting and conflict."}, {"name": "Jacob (Israel)", "tag": "Man of the Bible · Transformation", "ref": "Genesis 32:28", "verse": "“Thy name shall be called no more Jacob, but Israel.”", "story": "Jacob the deceiver wrestled with God at Peniel and walked away changed, with a new name. His twelve sons became the tribes of Israel.", "lesson": "God can rename and remake your story."}, {"name": "Esau", "tag": "Man of the Bible · A warning", "ref": "Genesis 25:34", "verse": "“Thus Esau despised his birthright.”", "story": "Esau, Jacob's twin, sold his precious birthright for a bowl of stew in a moment of hunger. Later he wept for the blessing, teaching us not to trade lasting things for quick satisfaction.", "lesson": "Don't trade God's lasting blessings for momentary desires."}, {"name": "Joseph (OT)", "tag": "Man of the Bible · Forgiveness", "ref": "Genesis 50:20", "verse": "“Ye thought evil against me; but God meant it unto good.”", "story": "Sold by his brothers and imprisoned unjustly, Joseph rose to save Egypt and his family from famine. He forgave those who hurt him, seeing God's hand in it all.", "lesson": "God can turn evil intended against you into good."}, {"name": "Job", "tag": "Man of the Bible · Patient endurance", "ref": "Job 1:21", "verse": "“The LORD gave, and the LORD hath taken away; blessed be the name of the LORD.”", "story": "Job lost his wealth, his children and his health, yet refused to curse God. In the end God restored him and taught him to trust beyond what he could understand.", "lesson": "Hold on to God in suffering; He has not forgotten you."}, {"name": "Moses", "tag": "Man of the Bible · Leadership", "ref": "Exodus 14:14", "verse": "“The LORD shall fight for you, and ye shall hold your peace.”", "story": "Moses led Israel out of Egypt, through the Red Sea, and received the Ten Commandments. Though not confident in himself, God used him mightily.", "lesson": "Stand still and see God's salvation."}, {"name": "Aaron", "tag": "Man of the Bible · First high priest", "ref": "Exodus 4:16", "verse": "“And he shall be thy spokesman unto the people.”", "story": "Aaron stood beside his brother Moses, speaking for him before Pharaoh and Israel. He became Israel's first high priest, serving God in the tabernacle.", "lesson": "God can use your voice to help and serve others."}, {"name": "Joshua", "tag": "Man of the Bible · Strength", "ref": "Joshua 1:9", "verse": "“Be strong and of a good courage... for the LORD thy God is with thee.”", "story": "Joshua led Israel into the Promised Land, crossing the Jordan and taking Jericho by faith and obedience. He urged the people to choose to serve the LORD.", "lesson": "Be strong and courageous — God is with you."}, {"name": "Caleb", "tag": "Man of the Bible · Wholehearted faith", "ref": "Joshua 14:8", "verse": "“I wholly followed the LORD my God.”", "story": "Caleb was one of only two spies who trusted God could give Israel the land. Even at eighty-five, he asked for the mountain country and received his inheritance.", "lesson": "Follow God wholeheartedly, whatever your age."}, {"name": "Gideon", "tag": "Man of the Bible · Courage in weakness", "ref": "Judges 6:12", "verse": "“The LORD is with thee, thou mighty man of valour.”", "story": "Gideon felt like the weakest man in Israel, yet God called him a mighty man of valour. With just three hundred men and trumpets, God gave him victory over Midian.", "lesson": "God's strength shines through our weakness."}, {"name": "Samson", "tag": "Man of the Bible · Strength and weakness", "ref": "Judges 16:28", "verse": "“O Lord GOD, remember me, I pray thee, and strengthen me.”", "story": "Samson had great strength from God but weak self-control, and his choices cost him his sight and freedom. Humbled, he prayed once more and God answered.", "lesson": "Guard your heart; God hears even a final prayer."}, {"name": "Boaz", "tag": "Man of the Bible · Kindness", "ref": "Ruth 2:12", "verse": "“The LORD recompense thy work, and a full reward be given thee of the LORD God of Israel.”", "story": "Boaz showed generous kindness to Ruth, a foreign widow gleaning in his fields, and became her redeemer. Through them came David — and Jesus.", "lesson": "Kindness and integrity honour God and bless others."}, {"name": "Samuel", "tag": "Man of the Bible · Listening", "ref": "1 Samuel 3:10", "verse": "“Speak; for thy servant heareth.”", "story": "Samuel heard God's voice as a boy in the temple and served faithfully as prophet and judge. He anointed both Saul and David as kings.", "lesson": "Learn to listen when God speaks."}, {"name": "Saul", "tag": "Man of the Bible · A warning", "ref": "1 Samuel 15:22", "verse": "“To obey is better than sacrifice.”", "story": "Saul began as Israel's first king, humble and tall, but pride and disobedience cost him the kingdom. His story warns us that partial obedience is still disobedience.", "lesson": "Obey God fully, not just when it suits us."}, {"name": "David", "tag": "Man of the Bible · Courage", "ref": "1 Samuel 17:45", "verse": "“I come to thee in the name of the LORD of hosts.”", "story": "Shepherd David faced Goliath with a sling and trust in God, and became Israel's greatest king. Though he sinned greatly, he repented deeply and is called a man after God's own heart.", "lesson": "The battle belongs to the Lord; repent quickly when you fall."}, {"name": "Jonathan", "tag": "Man of the Bible · Friendship", "ref": "1 Samuel 18:3", "verse": "“Jonathan and David made a covenant, because he loved him as his own soul.”", "story": "Jonathan, heir to the throne, loved David and protected him from Saul. He put God's choice above his own ambition.", "lesson": "True friendship is loyal and selfless."}, {"name": "Solomon", "tag": "Man of the Bible · Wisdom", "ref": "1 Kings 3:9", "verse": "“Give therefore thy servant an understanding heart.”", "story": "Solomon asked God for wisdom, built the temple, and ruled in splendour — yet later his heart drifted. His life teaches us to finish faithful.", "lesson": "Seek wisdom, and guard your heart to the end."}, {"name": "Hezekiah", "tag": "Man of the Bible · Prayer in crisis", "ref": "2 Kings 19:19", "verse": "“O LORD our God, I beseech thee, save thou us out of his hand.”", "story": "King Hezekiah spread the enemy's threatening letter before God in the temple, and God delivered Jerusalem. He also prayed in sickness and received added years.", "lesson": "Take your crisis to God in prayer."}, {"name": "Josiah", "tag": "Man of the Bible · Young reformer", "ref": "2 Kings 22:2", "verse": "“And he did that which was right in the sight of the LORD, and walked in all the way of David his father.”", "story": "Josiah became king as a boy and, when God's law was rediscovered, tore down idols and led Judah back to worship. He shows young people can lead great change.", "lesson": "You are never too young to stand for God."}, {"name": "Elijah", "tag": "Man of the Bible · Boldness", "ref": "1 Kings 18:21", "verse": "“How long halt ye between two opinions?”", "story": "Elijah confronted idolatry on Mount Carmel, where God answered by fire. In discouragement later, God gently restored him with food, rest and a still small voice.", "lesson": "God answers prayer and restores the weary."}, {"name": "Elisha", "tag": "Man of the Bible · Double portion", "ref": "2 Kings 2:9", "verse": "“I pray thee, let a double portion of thy spirit be upon me.”", "story": "Elisha followed Elijah closely and received a double portion, performing many miracles of mercy — healing, feeding and raising the dead.", "lesson": "Stay close to God; He loves to bless others through you."}, {"name": "Isaiah", "tag": "Man of the Bible · Prophet of hope", "ref": "Isaiah 40:31", "verse": "“They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.”", "story": "Isaiah warned Judah of judgement but also gave beautiful promises of the coming Messiah, the suffering Servant. His words still bring hope today.", "lesson": "Wait on the LORD; He renews your strength."}, {"name": "Jeremiah", "tag": "Man of the Bible · Weeping prophet", "ref": "Jeremiah 29:11", "verse": "“For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.”", "story": "Jeremiah faithfully preached God's word for decades though people rejected and imprisoned him. Even in tears he held on to God's promise of a future and a hope.", "lesson": "Stay faithful even when no one seems to listen."}, {"name": "Ezekiel", "tag": "Man of the Bible · Vision of life", "ref": "Ezekiel 37:10", "verse": "“And the breath came into them, and they lived, and stood up upon their feet, an exceeding great army.”", "story": "Ezekiel prophesied to exiles in Babylon and saw a valley of dry bones come alive at God's word. God promised to breathe new life into His people.", "lesson": "God can bring life to the most hopeless situation."}, {"name": "Daniel", "tag": "Man of the Bible · Integrity", "ref": "Daniel 6:22", "verse": "“My God hath sent his angel, and hath shut the lions' mouths.”", "story": "Daniel served kings in exile without compromising his faith, praying openly even when it meant the lions' den. God protected and honoured him.", "lesson": "Stand firm; God honours integrity."}, {"name": "Shadrach, Meshach & Abednego", "tag": "Man of the Bible · Unshakable faith", "ref": "Daniel 3:17", "verse": "“Our God whom we serve is able to deliver us from the burning fiery furnace.”", "story": "These three friends refused to bow to King Nebuchadnezzar's golden image, even facing a fiery furnace. God walked with them in the fire and brought them out unharmed.", "lesson": "Stand for God even if you stand alone — He stands with you."}, {"name": "Hosea", "tag": "Man of the Bible · Faithful love", "ref": "Hosea 6:6", "verse": "“For I desired mercy, and not sacrifice; and the knowledge of God more than burnt offerings.”", "story": "Hosea's own marriage became a living picture of God's faithful love for unfaithful Israel. He called the people back to a God who longs to heal and restore.", "lesson": "God's love keeps pursuing us; return to Him."}, {"name": "Jonah", "tag": "Man of the Bible · God's compassion", "ref": "Jonah 2:9", "verse": "“Salvation is of the LORD.”", "story": "Jonah ran from God's call, was swallowed by a great fish, then preached to Nineveh — and a whole city repented.", "lesson": "You cannot outrun God's mercy — for you or others."}, {"name": "Ezra", "tag": "Man of the Bible · Devotion to the Word", "ref": "Ezra 7:10", "verse": "“Ezra had prepared his heart to seek the law of the LORD, and to do it, and to teach.”", "story": "Ezra led exiles back to Jerusalem and taught God's law, calling the people to holiness and worship.", "lesson": "Seek, obey, then teach God's Word."}, {"name": "Nehemiah", "tag": "Man of the Bible · Rebuilding", "ref": "Nehemiah 8:10", "verse": "“The joy of the LORD is your strength.”", "story": "Nehemiah prayed, planned and led the rebuilding of Jerusalem's walls in fifty-two days despite opposition and mockery.", "lesson": "Prayer plus action rebuilds what is broken."}, {"name": "Mordecai", "tag": "Man of the Bible · Quiet courage", "ref": "Esther 4:14", "verse": "“Who knoweth whether thou art come to the kingdom for such a time as this?”", "story": "Mordecai raised his cousin Esther and refused to bow to proud Haman. His courage and wise counsel helped save God's people from destruction.", "lesson": "Stand firm with quiet courage; God sees and rewards."}, {"name": "Eve", "tag": "Woman of the Bible · Mother of all living", "ref": "Genesis 3:20", "verse": "“And Adam called his wife's name Eve; because she was the mother of all living.”", "story": "Eve was the first woman, created by God as Adam's companion in Eden. Though deceived into disobedience, she received God's promise that her offspring would crush the serpent.", "lesson": "God's promise of a Saviour began even in our failure."}, {"name": "Sarah", "tag": "Woman of the Bible · Promise", "ref": "Hebrews 11:11", "verse": "“Through faith also Sara herself received strength to conceive seed... because she judged him faithful who had promised.”", "story": "Sarah waited decades for God's promise of a son. She laughed in unbelief, yet God kept His word and Isaac was born in her old age.", "lesson": "God keeps His promises, even after long waiting."}, {"name": "Hagar", "tag": "Woman of the Bible · Seen by God", "ref": "Genesis 16:13", "verse": "“Thou God seest me.”", "story": "Hagar, an Egyptian servant, fled into the wilderness feeling alone and forgotten. There God met her, and she named Him the God who sees me.", "lesson": "God sees you, even when you feel invisible."}, {"name": "Rebekah", "tag": "Woman of the Bible · Willingness", "ref": "Genesis 24:58", "verse": "“Wilt thou go with this man? And she said, I will go.”", "story": "Rebekah willingly left home to marry Isaac, trusting God's leading through Abraham's servant. Her 'I will go' placed her in the line of promise.", "lesson": "A willing yes to God opens His future."}, {"name": "Rachel", "tag": "Woman of the Bible · Longing and love", "ref": "Genesis 30:24", "verse": "“The LORD shall add to me another son.”", "story": "Rachel, Jacob's beloved wife, waited through years of sorrow before Joseph was born. She died giving birth to Benjamin, remembered with love and tears.", "lesson": "God hears our longing and remembers us."}, {"name": "Leah", "tag": "Woman of the Bible · Loved by God", "ref": "Genesis 29:35", "verse": "“Now will I praise the LORD.”", "story": "Leah felt unloved beside her sister Rachel, yet God saw her pain and blessed her with sons, including Judah, ancestor of Jesus. In time her heart turned to praise.", "lesson": "God sees the overlooked and gives them honour."}, {"name": "Shiphrah", "tag": "Woman of the Bible · Brave midwife", "ref": "Exodus 1:17", "verse": "“But the midwives feared God, and did not as the king of Egypt commanded them.”", "story": "Shiphrah was a Hebrew midwife ordered by Pharaoh to harm newborn boys. Fearing God more than the king, she protected the babies, and God blessed her.", "lesson": "Fear God above people, and protect the vulnerable."}, {"name": "Puah", "tag": "Woman of the Bible · Brave midwife", "ref": "Exodus 1:21", "verse": "“And it came to pass, because the midwives feared God, that he made them houses.”", "story": "Puah stood with Shiphrah in defying Pharaoh's cruel order, letting Israel's baby boys live. God rewarded their courage with families of their own.", "lesson": "Quiet courage can save lives and change history."}, {"name": "Miriam", "tag": "Woman of the Bible · Song of praise", "ref": "Exodus 15:21", "verse": "“Sing ye to the LORD, for he hath triumphed gloriously.”", "story": "Miriam watched over baby Moses in the river and later led Israel's women in song after crossing the Red Sea. She was a prophetess who worshipped God with timbrel and dance.", "lesson": "Celebrate God's victories with joyful praise."}, {"name": "Rahab", "tag": "Woman of the Bible · Faith", "ref": "Joshua 2:11", "verse": "“The LORD your God, he is God in heaven above, and in earth beneath.”", "story": "Rahab hid Israel's spies in Jericho, trusting their God. Her scarlet cord saved her household, and she entered the family line of Jesus.", "lesson": "Faith in God brings rescue and a new beginning."}, {"name": "Deborah", "tag": "Woman of the Bible · Wise judge", "ref": "Judges 5:7", "verse": "“I Deborah arose, that I arose a mother in Israel.”", "story": "Deborah was a prophetess and judge who led Israel with wisdom under her palm tree. She went with Barak into battle, and God gave Israel victory and forty years of rest.", "lesson": "God raises up wise leaders who trust Him."}, {"name": "Jael", "tag": "Woman of the Bible · Brave deliverer", "ref": "Judges 5:24", "verse": "“Blessed above women shall Jael the wife of Heber the Kenite be.”", "story": "When the enemy commander Sisera fled to Jael's tent, she acted bravely and ended his threat to Israel. Deborah's song honours her courage in a dangerous moment.", "lesson": "God can use brave, decisive action to deliver His people."}, {"name": "Ruth", "tag": "Woman of the Bible · Loyalty", "ref": "Ruth 1:16", "verse": "“Whither thou goest, I will go... thy people shall be my people, and thy God my God.”", "story": "Ruth refused to leave Naomi in loss, gleaned to feed them both, and trusted Israel's God. She became great-grandmother of King David.", "lesson": "Loyalty in hard seasons is never wasted."}, {"name": "Naomi", "tag": "Woman of the Bible · From bitterness to blessing", "ref": "Ruth 1:21", "verse": "“I went out full, and the LORD hath brought me home again empty.”", "story": "Naomi returned home widowed and grieving, calling herself Mara, meaning bitter. Yet through Ruth's loyalty and Boaz's kindness, God filled her arms again with a grandson.", "lesson": "God can turn our bitterness into blessing."}, {"name": "Hannah", "tag": "Woman of the Bible · Prayer", "ref": "1 Samuel 1:27", "verse": "“For this child I prayed; and the LORD hath given me my petition.”", "story": "Hannah prayed through tears for a child and dedicated Samuel to God. He became a great prophet who anointed kings.", "lesson": "Persistent, honest prayer moves heaven."}, {"name": "Abigail", "tag": "Woman of the Bible · Wisdom and peace", "ref": "1 Samuel 25:33", "verse": "“Blessed be thy advice, and blessed be thou, which hast kept me this day from coming to shed blood.”", "story": "Abigail wisely and humbly stopped David from taking revenge on her foolish husband Nabal, bringing food and gentle words. Her peacemaking saved lives.", "lesson": "Wise, gentle words can turn away anger."}, {"name": "Bathsheba", "tag": "Woman of the Bible · Grace after sorrow", "ref": "Psalm 51:10", "verse": "“Create in me a clean heart, O God; and renew a right spirit within me.”", "story": "Bathsheba's story is marked by David's sin and deep sorrow, including the loss of a child. Yet God showed grace: she became mother of Solomon and is named in Jesus' family line.", "lesson": "God brings grace and purpose even out of painful chapters."}, {"name": "The Queen of Sheba", "tag": "Woman of the Bible · Seeking wisdom", "ref": "1 Kings 10:9", "verse": "“Blessed be the LORD thy God, which delighted in thee, to set thee on the throne of Israel.”", "story": "The Queen of Sheba travelled far to test Solomon with hard questions and see his wisdom. Amazed, she praised the God who had blessed Israel.", "lesson": "Seek true wisdom, and praise the God who gives it."}, {"name": "The Shunammite Woman", "tag": "Woman of the Bible · Generous faith", "ref": "2 Kings 4:26", "verse": "“Is it well with thee? is it well with thy husband? is it well with the child? And she answered, It is well.”", "story": "This kind woman built a room for the prophet Elisha, and God gave her a son. When the boy died, she held on in faith until God restored him to life.", "lesson": "Generosity and faith that says 'it is well' honour God."}, {"name": "Esther", "tag": "Woman of the Bible · Bravery", "ref": "Esther 4:16", "verse": "“And so will I go in unto the king, which is not according to the law: and if I perish, I perish.”", "story": "Queen Esther risked her life to plead for her people before the king, after fasting and prayer. God turned a decree of death into deliverance and celebration.", "lesson": "You are placed where you are for such a time as this."}, {"name": "Joseph (NT)", "tag": "Man of the Bible · Quiet obedience", "ref": "Matthew 1:24", "verse": "“Then Joseph being raised from sleep did as the angel of the Lord had bidden him.”", "story": "Joseph protected Mary and Jesus, obeying God's dreams promptly and working humbly as a carpenter in Nazareth. He never spoke a recorded word, yet his obedience guarded the Saviour.", "lesson": "Quiet obedience protects those God entrusts to you."}, {"name": "Zechariah", "tag": "Man of the Bible · Prayer answered", "ref": "Luke 1:13", "verse": "“Fear not, Zacharias: for thy prayer is heard.”", "story": "Zechariah the priest doubted the angel's promise and was silent until his son John was born. Then his mouth opened in praise to God.", "lesson": "God hears prayers prayed over many years."}, {"name": "John the Baptist", "tag": "Man of the Bible · Preparing the way", "ref": "John 1:29", "verse": "“Behold the Lamb of God, which taketh away the sin of the world.”", "story": "John prepared the way for Jesus, baptising in the Jordan and pointing people away from himself to Christ. He boldly called everyone to repent.", "lesson": "Point people to Jesus, not to yourself."}, {"name": "Nicodemus", "tag": "Man of the Bible · Seeking truth", "ref": "John 3:3", "verse": "“Except a man be born again, he cannot see the kingdom of God.”", "story": "Nicodemus, a respected teacher, came to Jesus by night with honest questions. Later he bravely helped bury Jesus, showing his faith had grown into the light.", "lesson": "Bring your questions to Jesus; He welcomes seekers."}, {"name": "Zacchaeus", "tag": "Man of the Bible · Changed heart", "ref": "Luke 19:8", "verse": "“Behold, Lord, the half of my goods I give to the poor.”", "story": "Zacchaeus the tax collector climbed a tree to see Jesus, and Jesus invited Himself to his house. His heart changed: he gave generously and repaid those he had cheated.", "lesson": "Meeting Jesus changes how we treat others."}, {"name": "Lazarus", "tag": "Man of the Bible · Raised to life", "ref": "John 11:43", "verse": "“Lazarus, come forth.”", "story": "Lazarus of Bethany, Jesus' friend, died and was buried four days. Jesus wept at his tomb, then called him back to life, showing He is the resurrection and the life.", "lesson": "Jesus is Lord even over death."}, {"name": "Joseph of Arimathea", "tag": "Man of the Bible · Courageous honour", "ref": "John 19:38", "verse": "“Joseph of Arimathea... besought Pilate that he might take away the body of Jesus.”", "story": "A secret disciple who stepped into the open at the cross, giving Jesus his own new tomb. His courage honoured Jesus when others had fled.", "lesson": "Honour Jesus openly, even when it costs."}, {"name": "Peter", "tag": "Man of the Bible · Restoration", "ref": "John 21:17", "verse": "“Lord, thou knowest all things; thou knowest that I love thee... Feed my sheep.”", "story": "Peter denied Jesus, was restored by the risen Lord beside the sea, and preached at Pentecost when thousands believed.", "lesson": "Failure is not final with Jesus."}, {"name": "Andrew", "tag": "Man of the Bible · Bringing others", "ref": "John 1:41", "verse": "“He first findeth his own brother Simon, and saith unto him, We have found the Messias.”", "story": "Andrew was one of the first to follow Jesus, and his first act was to bring his brother Peter. He also brought the boy with five loaves and two fish to Jesus.", "lesson": "Bring someone you love to Jesus."}, {"name": "James (son of Zebedee)", "tag": "Man of the Bible · Bold witness", "ref": "Acts 12:2", "verse": "“And he killed James the brother of John with the sword.”", "story": "James, brother of John, left his fishing nets to follow Jesus and saw His glory on the mountain. He became the first apostle to die for his faith.", "lesson": "Follow Jesus wholeheartedly, whatever the cost."}, {"name": "John (the Apostle)", "tag": "Man of the Bible · Beloved disciple", "ref": "John 13:23", "verse": "“Now there was leaning on Jesus' bosom one of his disciples, whom Jesus loved.”", "story": "John was close to Jesus, stood at the cross, and cared for Mary. He wrote a Gospel, letters and Revelation, always pointing to God's love.", "lesson": "Stay close to Jesus and share His love."}, {"name": "Philip", "tag": "Man of the Bible · Come and see", "ref": "John 1:46", "verse": "“Come and see.”", "story": "Philip followed Jesus and invited Nathanael with simple words: 'Come and see.' He later helped feed the crowd and brought Greeks who wanted to see Jesus.", "lesson": "Invite others simply: come and see Jesus."}, {"name": "Nathanael (Bartholomew)", "tag": "Man of the Bible · Honest heart", "ref": "John 1:47", "verse": "“Behold an Israelite indeed, in whom is no guile!”", "story": "Nathanael honestly wondered if anything good could come from Nazareth, but meeting Jesus changed his mind at once. Jesus praised his sincere, guileless heart.", "lesson": "Jesus honours an honest, seeking heart."}, {"name": "Matthew (Levi)", "tag": "Man of the Bible · Called from the tax booth", "ref": "Matthew 9:9", "verse": "“And he saith unto him, Follow me. And he arose, and followed him.”", "story": "Matthew collected taxes for Rome and was despised by his people, yet Jesus called him to be an apostle. He wrote a Gospel showing Jesus as the promised King.", "lesson": "Jesus calls unlikely people and gives them new purpose."}, {"name": "Thomas", "tag": "Man of the Bible · Honest doubt", "ref": "John 20:28", "verse": "“My Lord and my God.”", "story": "Thomas missed Jesus' first resurrection appearance and wanted to see for himself. When Jesus showed him His wounds, Thomas made a great confession of faith.", "lesson": "Jesus meets honest doubters with grace."}, {"name": "Simon the Zealot", "tag": "Man of the Bible · Transformed zeal", "ref": "Luke 6:15", "verse": "“Simon called Zelotes.”", "story": "Simon had been a Zealot, passionate for Israel's freedom by force. Jesus redirected his zeal into serving the kingdom of God as an apostle.", "lesson": "Give your passion to Jesus and He will direct it."}, {"name": "James (son of Alphaeus)", "tag": "Man of the Bible · Faithful quietly", "ref": "Luke 6:15", "verse": "“James the son of Alphaeus.”", "story": "Little is recorded about this James, yet Jesus chose him as one of the twelve apostles. He served faithfully without seeking the spotlight.", "lesson": "God values quiet faithfulness as much as fame."}, {"name": "Judas Iscariot", "tag": "Man of the Bible · A warning", "ref": "Matthew 27:4", "verse": "“I have sinned in that I have betrayed the innocent blood.”", "story": "Judas walked with Jesus for three years yet betrayed Him for thirty pieces of silver. Filled with remorse but not turning back to Jesus, his story is a solemn warning.", "lesson": "Stay close to Jesus; don't let greed or disappointment lead you away."}, {"name": "Matthias", "tag": "Man of the Bible · Chosen to serve", "ref": "Acts 1:26", "verse": "“And the lot fell upon Matthias; and he was numbered with the eleven apostles.”", "story": "Matthias had followed Jesus from the beginning and was chosen by prayer and lot to take Judas's place among the apostles. He was ready when God called.", "lesson": "Be faithful in the background; God may call you forward."}, {"name": "Stephen", "tag": "Man of the Bible · First martyr", "ref": "Acts 7:59", "verse": "“Lord Jesus, receive my spirit.”", "story": "Stephen, full of faith and the Holy Spirit, preached boldly and forgave those stoning him, like Jesus. He was the first Christian martyr, and Saul watched his death.", "lesson": "Forgive even those who hurt you, trusting Jesus."}, {"name": "Philip the Evangelist", "tag": "Man of the Bible · Sharing good news", "ref": "Acts 8:35", "verse": "“Then Philip opened his mouth, and began at the same scripture, and preached unto him Jesus.”", "story": "Philip preached in Samaria and explained Isaiah to an Ethiopian official on a desert road, who believed and was baptised. He gladly went wherever God sent him.", "lesson": "Be ready to share Jesus wherever God places you."}, {"name": "Paul", "tag": "Man of the Bible · Mission", "ref": "Philippians 4:13", "verse": "“I can do all things through Christ which strengtheneth me.”", "story": "Once a persecutor of Christians, Paul met Jesus on the Damascus road and became the great apostle to the nations, planting churches through suffering and joy.", "lesson": "God can transform any life for His mission."}, {"name": "Barnabas", "tag": "Man of the Bible · Encouragement", "ref": "Acts 11:24", "verse": "“He was a good man, and full of the Holy Ghost and of faith.”", "story": "Barnabas, 'son of encouragement', stood by Paul when others feared him and mentored new believers. His kindness opened doors for the gospel.", "lesson": "Encourage someone today — it changes lives."}, {"name": "James (brother of Jesus)", "tag": "Man of the Bible · Humble leader", "ref": "James 1:5", "verse": "“If any of you lack wisdom, let him ask of God.”", "story": "James, Jesus' brother, came to believe after the resurrection and led the church in Jerusalem with wisdom. His letter teaches practical, living faith.", "lesson": "Ask God for wisdom; He gives generously."}, {"name": "Silas", "tag": "Man of the Bible · Singing in prison", "ref": "Acts 16:25", "verse": "“And at midnight Paul and Silas prayed, and sang praises unto God.”", "story": "Silas travelled with Paul, and in a Philippian prison they sang hymns at midnight before God sent an earthquake. Their joy led the jailer to faith.", "lesson": "Praise God even in hard places; others are listening."}, {"name": "Timothy", "tag": "Man of the Bible · Young faith", "ref": "1 Timothy 4:12", "verse": "“Let no man despise thy youth; but be thou an example of the believers.”", "story": "Timothy, mentored by Paul, led the church at Ephesus with sincere faith learned from his mother and grandmother.", "lesson": "Young or old, be an example in faith and love."}, {"name": "Titus", "tag": "Man of the Bible · Trusted helper", "ref": "Titus 1:4", "verse": "“To Titus, mine own son after the common faith.”", "story": "Titus was Paul's trusted co-worker, sent to organise churches in Crete and Corinth. He served with integrity in difficult places.", "lesson": "Be someone others can trust with God's work."}, {"name": "Luke", "tag": "Man of the Bible · Careful storyteller", "ref": "Luke 1:3", "verse": "“It seemed good to me also, having had perfect understanding of all things from the very first, to write unto thee in order.”", "story": "Luke the physician carefully investigated and wrote a Gospel and the book of Acts. He travelled with Paul and stayed loyal to the end.", "lesson": "Use your skills carefully to tell Jesus' story well."}, {"name": "John Mark", "tag": "Man of the Bible · Second chance", "ref": "2 Timothy 4:11", "verse": "“Take Mark, and bring him with thee: for he is profitable to me for the ministry.”", "story": "John Mark once turned back from a mission journey, but Barnabas gave him another chance. He later wrote Mark's Gospel and became useful to Paul again.", "lesson": "God gives second chances; don't give up on people."}, {"name": "Apollos", "tag": "Man of the Bible · Teachable teacher", "ref": "Acts 18:26", "verse": "“They took him unto them, and expounded unto him the way of God more perfectly.”", "story": "Apollos was an eloquent teacher who knew the Scriptures, yet humbly accepted fuller teaching from Priscilla and Aquila. He then greatly helped the churches.", "lesson": "Stay teachable, however much you know."}, {"name": "Aquila", "tag": "Man of the Bible · Faithful partner", "ref": "Acts 18:2", "verse": "“A certain Jew named Aquila... with his wife Priscilla.”", "story": "Aquila and his wife Priscilla made tents with Paul, hosted a church in their home, and risked their lives for him. Together they strengthened many believers.", "lesson": "Serve God together as a family, opening your home."}, {"name": "Onesimus", "tag": "Man of the Bible · New creation", "ref": "Philemon 1:16", "verse": "“Not now as a servant, but above a servant, a brother beloved.”", "story": "Onesimus was a runaway servant who met Paul in prison and became a Christian. Paul sent him home no longer as a slave but as a beloved brother in Christ.", "lesson": "In Christ, God makes people new and reconciles them."}, {"name": "Mary (Mother of Jesus)", "tag": "Woman of the Bible · Surrender", "ref": "Luke 1:38", "verse": "“Behold the handmaid of the Lord; be it unto me according to thy word.”", "story": "Mary surrendered to God's astonishing plan and bore the Saviour of the world in Bethlehem. She treasured God's words in her heart and stood by the cross.", "lesson": "A surrendered yes to God can change the world."}, {"name": "Elizabeth", "tag": "Woman of the Bible · Joyful faith", "ref": "Luke 1:45", "verse": "“Blessed is she that believed: for there shall be a performance of those things which were told her from the Lord.”", "story": "Elizabeth, righteous and elderly, miraculously became mother of John the Baptist. Filled with the Holy Spirit, she joyfully blessed Mary and her unborn Saviour.", "lesson": "Believe God's promises and rejoice with others."}, {"name": "Anna", "tag": "Woman of the Bible · Faithful worship", "ref": "Luke 2:38", "verse": "“And she coming in that instant gave thanks likewise unto the Lord.”", "story": "Anna was an elderly widow who worshipped in the temple with fasting and prayer night and day. She recognised baby Jesus as the Redeemer and told everyone waiting for Him.", "lesson": "A lifetime of prayer prepares us to recognise God's work."}, {"name": "Mary Magdalene", "tag": "Woman of the Bible · First witness", "ref": "John 20:18", "verse": "“Mary Magdalene came and told the disciples that she had seen the Lord.”", "story": "Jesus freed Mary Magdalene and she followed Him faithfully to the cross and tomb. The risen Jesus appeared to her first and sent her to tell the disciples.", "lesson": "Jesus honours devoted hearts and sends them with good news."}, {"name": "Mary of Bethany", "tag": "Woman of the Bible · At Jesus' feet", "ref": "Luke 10:42", "verse": "“Mary hath chosen that good part, which shall not be taken away from her.”", "story": "Mary sat at Jesus' feet listening while her sister served, and later poured precious perfume on Him in love. Jesus defended her devotion.", "lesson": "Choose time with Jesus; it is the good part."}, {"name": "Martha of Bethany", "tag": "Woman of the Bible · Faith in grief", "ref": "John 11:27", "verse": "“Yea, Lord: I believe that thou art the Christ, the Son of God.”", "story": "Martha served Jesus in her home and, in grief over Lazarus, confessed her faith — then saw her brother raised.", "lesson": "Bring your grief and faith to Jesus; He is the resurrection."}, {"name": "The Samaritan Woman", "tag": "Woman of the Bible · Living water", "ref": "John 4:29", "verse": "“Come, see a man, which told me all things that ever I did: is not this the Christ?”", "story": "Jesus met this Samaritan woman at a well, crossing every barrier to offer her living water. She ran to tell her whole town, and many believed.", "lesson": "Jesus offers living water to everyone; share the good news."}, {"name": "The Woman with the Issue of Blood", "tag": "Woman of the Bible · Touch of faith", "ref": "Mark 5:34", "verse": "“Daughter, thy faith hath made thee whole; go in peace.”", "story": "After twelve years of suffering, this woman reached through the crowd to touch Jesus' garment, believing she would be healed. Jesus stopped, honoured her faith, and made her whole.", "lesson": "Reach out to Jesus in faith; He notices you."}, {"name": "Tabitha (Dorcas)", "tag": "Woman of the Bible · Kind deeds", "ref": "Acts 9:36", "verse": "“This woman was full of good works and almsdeeds which she did.”", "story": "Tabitha sewed clothes for widows and was loved for her kindness. When she died, Peter prayed and God raised her, and many believed in the Lord.", "lesson": "Small acts of kindness leave a lasting witness."}, {"name": "Lydia", "tag": "Woman of the Bible · Open heart and home", "ref": "Acts 16:14", "verse": "“Whose heart the Lord opened, that she attended unto the things which were spoken of Paul.”", "story": "Lydia, a seller of purple cloth in Philippi, believed Paul's message and was baptised with her household. She opened her home to the missionaries and the new church.", "lesson": "Let God open your heart, then open your home."}, {"name": "Priscilla", "tag": "Woman of the Bible · Wise teacher", "ref": "Acts 18:26", "verse": "“They took him unto them, and expounded unto him the way of God more perfectly.”", "story": "Priscilla and Aquila taught Apollos more accurately, hosted a church, and risked their lives for Paul. She served God boldly alongside her husband.", "lesson": "Use your knowledge gently to help others grow."}, {"name": "Phoebe", "tag": "Woman of the Bible · Trusted servant", "ref": "Romans 16:1", "verse": "“I commend unto you Phebe our sister, which is a servant of the church.”", "story": "Phoebe served the church at Cenchrea and helped many, including Paul. He trusted her to carry his letter to the Romans.", "lesson": "Faithful service earns trust and blesses the church."}, {"name": "Lois", "tag": "Woman of the Bible · Grandmother's faith", "ref": "2 Timothy 1:5", "verse": "“The unfeigned faith that is in thee, which dwelt first in thy grandmother Lois.”", "story": "Lois passed sincere faith to her daughter Eunice and grandson Timothy. Her quiet teaching shaped a young church leader.", "lesson": "The faith you pass to children and grandchildren matters eternally."}, {"name": "Eunice", "tag": "Woman of the Bible · Mother's faith", "ref": "2 Timothy 3:15", "verse": "“From a child thou hast known the holy scriptures.”", "story": "Eunice taught Timothy the Scriptures from childhood, even though his father was Greek. Her faithful teaching prepared him for God's work.", "lesson": "Teach children God's Word from an early age."}];
    const week = (() => { const n = new Date(); const days = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 86400000; return Math.floor((days + 4) / 7); })();
    const women = people.filter(x => x.tag.indexOf('Woman of the Bible') === 0);
    const men = people.filter(x => x.tag.indexOf('Man of the Bible') === 0);
    function render(el, p, label) {
      if (!el || !p) return;
      el.innerHTML = '<span class="eyebrow">' + label + ' · ' + p.tag + '</span>' +
        '<h3 style="margin:6px 0;">' + p.name + '</h3>' +
        '<p>' + p.story + '</p>' +
        '<blockquote class="daily-quote" style="font-size:1.15rem;">' + p.verse + '</blockquote>' +
        '<div class="daily-ref">' + p.ref.toUpperCase() + ' · KJV</div>' +
        '<p style="margin-top:14px;"><strong>Lesson for us:</strong> ' + p.lesson + '</p>' +
        '<p class="muted-text" style="margin-top:10px;">A new ' + (label.indexOf('Woman') > -1 ? 'woman' : 'man') + ' is spotlighted every week.</p>';
    }
    const now = new Date();
    const christmasWeek = now.getMonth() === 11 && now.getDate() >= 20 && now.getDate() <= 26;
    const woman = christmasWeek ? women.find(x => x.name.indexOf('Mary (Mother') === 0) : women[(week + 5) % women.length];
    const man = christmasWeek ? men.find(x => x.name === 'Joseph (NT)') : men[(week + 5) % men.length];
    render($('#spotlight-woman'), woman, 'Woman of the week');
    render($('#spotlight-man'), man, 'Man of the week');
  })();

  renderPlansDirectory();
  renderActivePlan();
})();

