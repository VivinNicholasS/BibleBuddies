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

  // Daily Verse Translations (KJV, NIV, ESV)
  const dailyVerseVersions = {
    KJV: {
      text: '“Trust in the LORD with all thine heart; and lean not unto thine own understanding.”',
      ref: 'PROVERBS 3:5 · KJV'
    },
    NIV: {
      text: '“Trust in the LORD with all your heart and lean not on your own understanding;”',
      ref: 'PROVERBS 3:5 · NIV'
    },
    ESV: {
      text: '“Trust in the LORD with all your heart, and do not lean on your own understanding.”',
      ref: 'PROVERBS 3:5 · ESV'
    }
  };
  let activeDailyVersion = 'KJV';

  $$('#daily-version-pills .version-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const ver = btn.dataset.version;
      if (!dailyVerseVersions[ver]) return;
      activeDailyVersion = ver;
      $$('#daily-version-pills .version-pill').forEach(b => {
        const isSel = b === btn;
        b.classList.toggle('active', isSel);
        b.setAttribute('aria-selected', isSel ? 'true' : 'false');
      });
      $('#daily-verse-text').textContent = dailyVerseVersions[ver].text;
      $('#daily-verse-ref').textContent = dailyVerseVersions[ver].ref;
    });
  });

  $('#copy-daily-verse-btn').addEventListener('click', () => {
    const v = dailyVerseVersions[activeDailyVersion];
    copyText(`${v.text} — ${v.ref}`, `Verse (${activeDailyVersion}) copied to clipboard`);
  });

  // Reels Data & Cover SVGs
  const reels = [
    {
      id: 'christmas-timeline',
      title: 'The First Christmas Timeline',
      meta: '21 Dec 2026 · Just posted',
      desc: 'Luke 2 & Matthew 1',
      cat: 'study',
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
      cat: 'study',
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
      cat: 'encouragement',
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
      cat: 'encouragement',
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
      cat: 'encouragement',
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
      cat: 'encouragement',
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
      cat: 'kids',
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

  function openReelModal(reel) {
    openModal(`
      <span class="badge badge-gold">${reel.meta}</span>
      <h2 id="modal-title" style="color:var(--heading);">${reel.title}</h2>
      <p style="color:var(--teal);font-weight:700;font-size:14px;">${reel.desc}</p>
      ${(reel.detail || []).map(par => `<p style="color:var(--ink);line-height:1.65;margin:12px 0;">${par}</p>`).join('')}
      ${reel.verse ? `<div style="background:var(--bg);border-left:4px solid var(--gold, #e4ba59);border-radius:10px;padding:14px 16px;margin:16px 0;color:var(--ink);font-style:italic;">${reel.verse}</div>` : ''}
      <div style="background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:18px;margin:16px 0;">
        <strong style="display:block;margin-bottom:10px;color:var(--heading);">Key Bible Breakdown Notes</strong>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;color:var(--ink);">
          ${reel.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      ${reel.question ? `<p style="color:var(--heading);font-weight:700;margin:16px 0;">${reel.question}</p>` : ''}
      <a href="${reel.url || 'https://www.instagram.com/bible_buddies.official/'}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Watch this reel on Instagram ↗</a>
    `);
  }

  $('#open-featured-reel-notes').addEventListener('click', () => openReelModal(reels[0]));
  $('#featured-reel-thumb').addEventListener('click', () => openReelModal(reels[0]));

  let activeReelCat = 'all';
  let reelQuery = '';

  function renderReels() {
    const filtered = reels.filter(r => {
      const catOk = activeReelCat === 'all' || r.cat === activeReelCat;
      const q = reelQuery.trim().toLowerCase();
      const qOk = !q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    $('#reel-count-label').textContent = `Showing ${filtered.length} of ${reels.length} featured reels — newest first`;
    const grid = $('#reels-grid');
    if (!filtered.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;padding:30px;text-align:center;background:var(--surface);border-radius:16px;border:1px solid var(--border);">No reels matched "${reelQuery}". Try "Moses", "Abraham", or "Christmas".</div>`;
      return;
    }
    grid.innerHTML = filtered.map(r => `
      <article class="reel-card" data-reel-id="${r.id}">
        <div class="reel-card-cover">${makeCoverSvg(r)}</div>
        <div class="reel-card-body">
          <div class="reel-meta">${r.meta}</div>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <span class="reel-link">Read notes &amp; watch ↗</span>
        </div>
      </article>
    `).join('');

    $$('.reel-card', grid).forEach(card => {
      card.addEventListener('click', () => {
        const reel = reels.find(r => r.id === card.dataset.reelId);
        if (reel) openReelModal(reel);
      });
    });
  }

  $$('#reel-filter-pills .pill').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#reel-filter-pills .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeReelCat = btn.dataset.filter;
      renderReels();
    });
  });

  $('#reel-search-input').addEventListener('input', (e) => {
    reelQuery = e.target.value;
    renderReels();
  });

  renderReels();

  // Season Tabs
  const seasons = {
    christmas: {
      eyebrow: 'Christmas at Bible Buddies',
      heading: '4 prophecies written centuries before <span class="serif-accent">Jesus was born</span>',
      lead: 'Hundreds of years before Bethlehem, God wrote the Christmas story in advance — and kept every single promise. Tap each prophecy to see where it was fulfilled.',
      note: 'Now showing: Christmas · 1–25 December · New Year, New Beginning begins 26 December'
    },
    newyear: {
      eyebrow: 'New Year, New Beginning',
      heading: 'Stepping into a new year <span class="serif-accent">with steady faith</span>',
      lead: 'Behold, I will do a new thing (Isaiah 43:19). Reset your family prayer rhythms and start one of our 10 reading plans together.',
      note: 'Previewing: New Year · Begins 26 December'
    },
    jesus: {
      eyebrow: 'The Life of Jesus',
      heading: 'Every miracle, parable <span class="serif-accent">&amp; gentle word</span>',
      lead: 'Walk through the Gospels with your children — from the wedding at Cana to feeding five thousand with five loaves and two fish.',
      note: 'Previewing: Life of Jesus · Winter Teaching Series'
    },
    lent: {
      eyebrow: 'Quiet Reflection',
      heading: 'Forty days of <span class="serif-accent">humble prayer</span>',
      lead: 'Slow down the noise of the week with short family Psalms and honest conversations around the dinner table.',
      note: 'Previewing: Lenten Devotional Series'
    },
    easter: {
      eyebrow: 'He Is Risen',
      heading: 'The empty tomb changes <span class="serif-accent">every ending</span>',
      lead: 'From Good Friday (“INRI”) to Resurrection morning, explore how the cross and the empty tomb fulfill every promise from Genesis onward.',
      note: 'Previewing: Easter Resurrection Series'
    }
  };

  $$('#season-tabs .pill').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#season-tabs .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const s = seasons[btn.dataset.season];
      $('#season-eyebrow').textContent = s.eyebrow;
      $('#season-heading').innerHTML = s.heading;
      $('#season-lead').textContent = s.lead;
      $('#season-bar-note').textContent = s.note;
    });
  });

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

  // Accordions
  $$('.accordion').forEach(acc => {
    $$('.accordion-trigger', acc).forEach(trig => {
      trig.addEventListener('click', () => {
        const item = trig.closest('.accordion-item');
        const isOpen = item.classList.toggle('open');
        trig.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  });

  // Study Guides
  const studyGuides = [
    {
      id: 'ten-commandments',
      cat: 'list',
      tag: 'Complete List',
      title: 'The Ten Commandments, explained',
      summary: 'Timeless rules — or a mirror for the heart? All ten commandments in order, what each one protects, and the one that challenges most of us.',
      ref: 'Read along: Exodus 20:1–17 · Deuteronomy 5',
      note: 'Our most-watched breakdown',
      items: [
        '1. No other gods before Me — protects supreme worship.',
        '2. No carved idols — protects God’s true character.',
        '3. Honour God’s name — protects reverence in speech.',
        '4. Remember the Sabbath — protects rest and family worship.',
        '5. Honour father & mother — protects generational respect.',
        '6. Do not murder — protects the sanctity of every life.',
        '7. Do not commit adultery — protects marriage faithfulness.',
        '8. Do not steal — protects neighbour’s work & property.',
        '9. Do not bear false witness — protects truth & justice.',
        '10. Do not covet — protects contentment of the heart.'
      ]
    },
    {
      id: 'twelve-tribes',
      cat: 'list',
      tag: 'Complete List',
      title: 'The 12 Tribes of Israel',
      summary: "Jacob's twelve sons became twelve tribes, each with a blessing, a territory and a story. Here's the full family — and why Judah's line matters most at Christmas.",
      ref: 'Read along: Genesis 49 · Numbers 1 · Revelation 7:4–8',
      note: "Tap save — you'll want this one",
      items: [
        'Reuben, Simeon, Levi, Judah (the royal line leading to David & Jesus)',
        'Dan, Naphtali, Gad, Asher',
        'Issachar, Zebulun, Joseph (Ephraim & Manasseh), Benjamin',
        'Key insight: In Genesis 49:10, Jacob prophesied the sceptre would not depart from Judah — fulfilled in Jesus, the Lion of Judah.'
      ]
    },
    {
      id: 'inri',
      cat: 'meaning',
      tag: 'What It Means',
      title: 'What does INRI mean?',
      summary: "You've seen these four letters above the cross. They stand for the Latin title Pilate placed over Jesus — “Jesus of Nazareth, King of the Jews” — written in Hebrew, Latin and Greek for all to read.",
      ref: 'Read along: John 19:19–22',
      note: 'A four-letter sermon',
      items: [
        'I — Iesus (Jesus)',
        'N — Nazarenus (of Nazareth)',
        'R — Rex (King)',
        'I — Iudaeorum (of the Jews)',
        'Pilate wrote it in Hebrew (religion), Latin (law), and Greek (culture) — announcing Jesus is King for the whole world.'
      ]
    },
    {
      id: 'christmas-prophecies',
      cat: 'christmas',
      tag: 'Christmas',
      title: '4 Christmas prophecies fulfilled',
      summary: 'Genesis to Micah to Isaiah — the promises God made centuries before Bethlehem, and exactly where each one came true in Jesus.',
      ref: 'Read along: Genesis 3:15 · Isaiah 7:14 · Micah 5:2 · Isaiah 9:6',
      note: 'A Christmas-week favourite',
      items: [
        'Genesis 3:15 → Fulfilled in Galatians 4:4 (seed of the woman).',
        'Isaiah 7:14 → Fulfilled in Matthew 1:22–23 (virgin birth, Immanuel).',
        'Micah 5:2 → Fulfilled in Luke 2:4–7 (born in Bethlehem).',
        'Isaiah 9:6 → Fulfilled in Luke 2:11 (Prince of Peace).'
      ]
    }
  ];

  let activeGuideCat = 'all';
  function renderGuides() {
    const list = studyGuides.filter(g => activeGuideCat === 'all' || g.cat === activeGuideCat);
    const grid = $('#study-guides-grid');
    grid.innerHTML = list.map(g => `
      <article class="guide-card">
        <div>
          <span class="guide-meta">${g.tag}</span>
          <h3>${g.title}</h3>
          <p style="color:var(--muted);font-size:14.5px;margin:0 0 12px;">${g.summary}</p>
          <p style="font-size:13px;font-weight:600;color:var(--heading);margin:0;">${g.ref}</p>
        </div>
        <div class="card-footer-row">
          <span style="color:var(--muted);">${g.note}</span>
          <div class="flex-actions">
            <button type="button" class="btn btn-outline btn-sm read-guide-btn" data-guide="${g.id}">Read guide</button>
            <a href="https://www.instagram.com/bible_buddies.official/" target="_blank" rel="noopener noreferrer" class="reel-link">Watch reel ↗</a>
          </div>
        </div>
      </article>
    `).join('');

    $$('.read-guide-btn', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        const g = studyGuides.find(x => x.id === btn.dataset.guide);
        openModal(`
          <span class="badge badge-teal">${g.tag}</span>
          <h2 id="modal-title" style="color:var(--heading);">${g.title}</h2>
          <p style="color:var(--muted);">${g.summary}</p>
          <p style="font-size:13.5px;font-weight:700;color:var(--gold);">${g.ref}</p>
          <ul style="background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:18px 22px 18px 34px;display:flex;flex-direction:column;gap:8px;">
            ${g.items.map(i => `<li>${i}</li>`).join('')}
          </ul>
        `);
      });
    });
  }

  $$('#guide-filter-pills .pill').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#guide-filter-pills .pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGuideCat = btn.dataset.guideCat;
      renderGuides();
    });
  });
  renderGuides();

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

  // Kids Memory Verse
  const memVerseRaw = 'I can do all things through Christ which strengtheneth me.';
  const memWords = memVerseRaw.split(' ');
  function renderMemoryWords(hidePercent) {
    const countToHide = Math.floor((memWords.length * hidePercent) / 100);
    const order = [2, 6, 8, 1, 4, 7, 3, 5, 9, 0];
    const hiddenSet = new Set(order.slice(0, countToHide));
    $('#memory-verse-words').innerHTML = '“' + memWords.map((w, i) =>
      hiddenSet.has(i) ? `<span class="word-blank" aria-hidden="true">${w}</span>` : w
    ).join(' ') + '”';
  }

  $$('#kids-memory [data-hide-level]').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('#kids-memory [data-hide-level]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMemoryWords(Number(btn.dataset.hideLevel));
    });
  });

  $('#copy-memory-verse-btn').addEventListener('click', () => {
    copyText(`“${memVerseRaw}” — Philippians 4:13 (KJV)`, 'Memory verse copied!');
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

  $$('#noah-ark-svg .paintable').forEach(shape => {
    shape.addEventListener('click', () => {
      shape.setAttribute('fill', activeColour.hex);
    });
  });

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
    { name: 'Adam', ref: 'Genesis 2–3', text: 'The first man, formed by God in His image. Right after the fall, God promised a descendant of Eve would defeat evil (Genesis 3:15).' },
    { name: 'Noah', ref: 'Genesis 6–9', text: 'Preserved through the flood in faith, carrying forward the promised family line with a rainbow covenant.' },
    { name: 'Abraham', ref: 'Genesis 12:1–3', text: 'Called out in faith with God’s covenant promise: “In thee shall all families of the earth be blessed.”' },
    { name: 'Isaac', ref: 'Genesis 21–22', text: 'The child of promise born in Abraham and Sarah’s old age — a reminder that nothing is too hard for the Lord.' },
    { name: 'Jacob', ref: 'Genesis 28 · 35', text: 'Renamed Israel; father of the twelve tribes through whom God shaped His covenant nation.' },
    { name: 'Judah', ref: 'Genesis 49:10', text: 'Received the royal promise: “The sceptre shall not depart from Judah” — the tribe of King David and Jesus.' },
    { name: 'David', ref: '2 Samuel 7:12–16', text: 'Shepherd boy turned king, promised an everlasting throne and a righteous kingdom that will never end.' },
    { name: 'Mary & Joseph', ref: 'Matthew 1 · Luke 1–2', text: 'Faithful descendants of David in Nazareth, called to raise the promised Messiah in humble obedience.' },
    { name: 'Jesus', ref: 'Luke 2:11', text: 'The promised descendant of Adam, Abraham, Judah and David — born in Bethlehem, announced to shepherds: “A Saviour, which is Christ the Lord.” Every promise, kept.' }
  ];

  let activeTreeIdx = familyLine.length - 1;
  function renderTree() {
    const track = $('#family-tree-track');
    track.innerHTML = familyLine.map((n, idx) =>
      `<button type="button" class="tree-node ${idx === activeTreeIdx ? 'active' : ''}" data-idx="${idx}">${n.name}</button>` +
      (idx < familyLine.length - 1 ? '<span class="tree-arrow" aria-hidden="true">→</span>' : '')
    ).join('');

    const cur = familyLine[activeTreeIdx];
    $('#family-tree-detail').innerHTML = `
      <span class="badge badge-gold">${cur.ref}</span>
      <h3 style="font-size:1.5rem;color:var(--heading);">${cur.name}</h3>
      <p style="margin:0;color:var(--muted);font-size:15.5px;">${cur.text}</p>
    `;

    $$('.tree-node', track).forEach(btn => {
      btn.addEventListener('click', () => {
        activeTreeIdx = Number(btn.dataset.idx);
        renderTree();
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
          <button type="button" class="btn ${isOpen ? 'btn-teal' : 'btn-outline'} btn-sm open-plan-btn" data-plan-id="${p.id}" style="align-self:flex-start;">
            ${isOpen ? '✓ This plan is open below' : 'Open this plan'}
          </button>
        </article>
      `;
    }).join('');

    $$('.open-plan-btn', grid).forEach(btn => {
      btn.addEventListener('click', () => {
        openPlanId = btn.dataset.planId;
        renderPlansDirectory();
        renderActivePlan();
        $('#active-plan-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
        <div class="reading-day-row ${isDone ? 'completed' : ''}">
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

  renderPlansDirectory();
  renderActivePlan();
})();
