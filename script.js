// ========================
// TYPE DATA
// ========================
const typeColors = {
  INTJ: '#5C6BC0', INTP: '#7986CB', ENTJ: '#3F51B5', ENTP: '#7E57C2',
  INFJ: '#26A69A', INFP: '#4DB6AC', ENFJ: '#00897B', ENFP: '#26C6DA',
  ISTJ: '#78909C', ISFJ: '#90A4AE', ESTJ: '#546E7A', ESFJ: '#80CBC4',
  ISTP: '#8D6E63', ISFP: '#A1887F', ESTP: '#FF7043', ESFP: '#FFA726'
};

// markup for each type's hand-built CSS character (no images, no external assets)
const charAccents = {
  INTJ: '<span class="char-acc star"></span>',
  INTP: '<span class="char-acc glasses"></span>',
  ENTJ: '',
  ENTP: '<span class="char-acc bolt"></span>',
  INFJ: '<span class="char-acc dot1"></span><span class="char-acc dot2"></span>',
  INFP: '<span class="char-acc petal"></span>',
  ENFJ: '',
  ENFP: '<span class="char-acc c1"></span><span class="char-acc c2"></span><span class="char-acc c3"></span>',
  ISTJ: '',
  ISFJ: '<span class="char-acc heart"></span>',
  ESTJ: '<span class="char-acc badge"></span>',
  ESFJ: '',
  ISTP: '<span class="char-acc tool"></span>',
  ISFP: '<span class="char-acc paint"></span>',
  ESTP: '',
  ESFP: '<span class="char-acc sparkle1"></span>'
};

function buildCharacter(code, size) {
  const sizeClass = size === 'lg' ? 'char char-lg' : 'char';
  return `<div class="${sizeClass} char-${code}">
    <div class="char-head"></div>
    <div class="char-body"></div>
    ${charAccents[code] || ''}
  </div>`;
}

const typeData = {
  INTJ: {
    name: 'The Architect',
    tagline: 'Rare, strategic, and always three steps ahead.',
    traits: ['Strategic', 'Independent', 'Decisive', 'Private', 'Visionary'],
    description: 'INTJs are master planners with a quiet confidence. They see the world as a system to be understood and improved. They value competence above all and hold themselves to relentlessly high standards. Behind the composed exterior is a rich inner world of ideas and frameworks.',
    famous: 'Nikola Tesla, Elon Musk, Michelle Obama'
  },
  INTP: {
    name: 'The Logician',
    tagline: 'Curious minds that never stop asking why.',
    traits: ['Analytical', 'Objective', 'Reserved', 'Inventive', 'Flexible'],
    description: 'INTPs are quiet innovators, driven by a hunger to understand how everything works. They exist in the realm of ideas, constantly building and deconstructing theories. They care deeply about truth and find joy in complex problems others walk away from.',
    famous: 'Albert Einstein, Charles Darwin, Bill Gates'
  },
  ENTJ: {
    name: 'The Commander',
    tagline: 'Natural leaders who see potential in every challenge.',
    traits: ['Bold', 'Strategic', 'Efficient', 'Confident', 'Driven'],
    description: 'ENTJs are born leaders with a clear vision and the willpower to make it real. They are decisive, direct, and energized by challenges. They think in systems and long-term outcomes, and they have little patience for inefficiency or lack of effort.',
    famous: 'Steve Jobs, Margaret Thatcher, Gordon Ramsay'
  },
  ENTP: {
    name: 'The Debater',
    tagline: 'Always playing devil\'s advocate — just to see what breaks.',
    traits: ['Clever', 'Curious', 'Energetic', 'Strategic', 'Outspoken'],
    description: 'ENTPs thrive on intellectual sparring and love nothing more than a good debate. They are quick-witted and irreverent, always looking for the angle no one else thought of. Innovation excites them; routine suffocates them.',
    famous: 'Mark Twain, Socrates, Sacha Baron Cohen'
  },
  INFJ: {
    name: 'The Advocate',
    tagline: 'The rarest type — quiet fire with a purpose that runs deep.',
    traits: ['Insightful', 'Principled', 'Empathetic', 'Private', 'Idealistic'],
    description: 'INFJs are deeply empathetic visionaries who feel things on a profound level. They have an uncanny ability to read people and situations, often knowing things they cannot quite explain. They are driven by a calling to help, heal, and create meaning in the world.',
    famous: 'Martin Luther King Jr., Rumi, Alanis Morissette'
  },
  INFP: {
    name: 'The Mediator',
    tagline: 'Dreamers with a quiet but unshakeable inner world.',
    traits: ['Idealistic', 'Empathetic', 'Creative', 'Open-minded', 'Passionate'],
    description: 'INFPs are gentle idealists guided by a deep personal value system. They feel everything intensely and are drawn to beauty, meaning, and authentic expression. They may seem quiet, but inside they carry entire worlds of imagination and feeling.',
    famous: 'J.R.R. Tolkien, Anne Frank, Princess Diana'
  },
  ENFJ: {
    name: 'The Protagonist',
    tagline: 'The natural teacher — they believe in you before you do.',
    traits: ['Charismatic', 'Empathetic', 'Organized', 'Loyal', 'Inspiring'],
    description: 'ENFJs are warm, natural leaders who are deeply invested in the people around them. They have an extraordinary ability to draw out the best in others and create connection wherever they go. They lead with their heart and their conscience.',
    famous: 'Barack Obama, Oprah Winfrey, Nelson Mandela'
  },
  ENFP: {
    name: 'The Campaigner',
    tagline: 'Endlessly enthusiastic — they find magic in everything.',
    traits: ['Enthusiastic', 'Creative', 'Sociable', 'Optimistic', 'Free-spirited'],
    description: 'ENFPs are vibrant, imaginative souls who see possibility in everything and everyone. They are warm, curious, and deeply caring — but also independent and driven by their own convictions. Life is an adventure to them, and they want to share it.',
    famous: 'Robin Williams, Anne Frank, Walt Disney'
  },
  ISTJ: {
    name: 'The Logistician',
    tagline: 'Reliable, steady — the quiet backbone of everything.',
    traits: ['Responsible', 'Thorough', 'Loyal', 'Calm', 'Practical'],
    description: 'ISTJs are the steadfast pillars of any group. They believe in duty, tradition, and doing things right the first time. They are deeply reliable and prefer proven methods over untested ideas. Quiet and reserved, but their presence is felt.',
    famous: 'Warren Buffett, Queen Elizabeth II, Angela Merkel'
  },
  ISFJ: {
    name: 'The Defender',
    tagline: 'The quiet protectors — they remember every detail about you.',
    traits: ['Warm', 'Reliable', 'Patient', 'Observant', 'Supportive'],
    description: 'ISFJs are caring, attentive, and devoted. They put others first without ever announcing it. They notice the small things, remember important details, and show love through acts rather than words. Steady and selfless, they are the quiet glue of relationships.',
    famous: 'Mother Teresa, Kate Middleton, Vin Diesel'
  },
  ESTJ: {
    name: 'The Executive',
    tagline: 'Order and integrity — they run things so others can breathe.',
    traits: ['Organized', 'Direct', 'Loyal', 'Responsible', 'Determined'],
    description: 'ESTJs are natural administrators with a talent for order and execution. They value tradition, structure, and clear expectations. They are honest, dependable, and expect the same from others. When something needs to be done right, they get it done.',
    famous: 'Judge Judy, Sonia Sotomayor, Frank Sinatra'
  },
  ESFJ: {
    name: 'The Consul',
    tagline: 'The caretaker — everyone is welcome in their world.',
    traits: ['Caring', 'Social', 'Loyal', 'Sensitive', 'Warm'],
    description: 'ESFJs are generous, sociable, and deeply committed to the people they love. They thrive in community and have a gift for making others feel welcomed and valued. They are attuned to the needs of those around them and go out of their way to help.',
    famous: 'Taylor Swift, Bill Clinton, Jennifer Garner'
  },
  ISTP: {
    name: 'The Virtuoso',
    tagline: 'Cool under pressure — they figure it out as they go.',
    traits: ['Practical', 'Independent', 'Calm', 'Curious', 'Adaptable'],
    description: 'ISTPs are hands-on problem solvers who prefer action over theory. They are calm in crisis, nimble under pressure, and deeply curious about how things work. They prize freedom and autonomy, moving through the world with quiet confidence and skill.',
    famous: 'Clint Eastwood, Bruce Lee, Scarlett Johansson'
  },
  ISFP: {
    name: 'The Adventurer',
    tagline: 'Gentle rebels — beautiful inside and quietly defiant.',
    traits: ['Sensitive', 'Creative', 'Spontaneous', 'Gentle', 'Authentic'],
    description: 'ISFPs are quiet artists of life, deeply in tune with beauty, sensation, and feeling. They are gentle but fiercely loyal to their values. They don\'t announce themselves — they simply live authentically, and that itself is their art.',
    famous: 'Bob Dylan, Frida Kahlo, Lana Del Rey'
  },
  ESTP: {
    name: 'The Entrepreneur',
    tagline: 'All energy, all action — they make the room come alive.',
    traits: ['Bold', 'Perceptive', 'Direct', 'Sociable', 'Original'],
    description: 'ESTPs are action-oriented, sharp, and alive in the moment. They read rooms effortlessly and move fast. They are risk-takers who thrive in dynamic situations and have an almost magnetic presence. For them, life is meant to be lived — loudly.',
    famous: 'Madonna, Donald Trump, Ernest Hemingway'
  },
  ESFP: {
    name: 'The Entertainer',
    tagline: 'Joy in motion — they turn ordinary moments into something felt.',
    traits: ['Spontaneous', 'Energetic', 'Warm', 'Playful', 'Observant'],
    description: 'ESFPs are the lights of any room. They are generous, joyful, and fully present in every moment. They have a gift for making others feel seen and celebrated. Life for them is meant to be shared, felt, and savored — not just managed.',
    famous: 'Adele, Marilyn Monroe, Jamie Oliver'
  }
};

// ========================
// QUIZ DATA
// ========================
const questions = [
  { q: 'At a gathering, you tend to...', a: 'Talk to many people, feel energized', b: 'Stick to a few, feel drained after', dim: 'EI', scoreA: 'E', scoreB: 'I' },
  { q: 'When solving a problem, you first...', a: 'Think it through alone before discussing', b: 'Talk it out to figure out what you think', dim: 'EI', scoreA: 'I', scoreB: 'E' },
  { q: 'You prefer to spend your free time...', a: 'Out with people, doing things', b: 'Quietly, at home or with one close person', dim: 'EI', scoreA: 'E', scoreB: 'I' },
  { q: 'After a long social day, you feel...', a: 'Alive and still wanting more', b: 'Ready to be alone and recharge', dim: 'EI', scoreA: 'E', scoreB: 'I' },
  { q: 'You are more drawn to...', a: 'Concrete facts and what actually happened', b: 'Patterns, meanings, and what could be', dim: 'SN', scoreA: 'S', scoreB: 'N' },
  { q: 'When learning something new, you prefer...', a: 'Step-by-step, practical instruction', b: 'The big picture first, then the details', dim: 'SN', scoreA: 'S', scoreB: 'N' },
  { q: 'You trust more...', a: 'Your direct experience and what you observe', b: 'Your instincts and gut feelings about things', dim: 'SN', scoreA: 'S', scoreB: 'N' },
  { q: 'In conversations, you enjoy...', a: 'Talking about what is real and present', b: 'Talking about what could be and what if', dim: 'SN', scoreA: 'S', scoreB: 'N' },
  { q: 'When making a decision, you rely on...', a: 'Logic and what makes the most objective sense', b: 'How it feels and how it affects the people involved', dim: 'TF', scoreA: 'T', scoreB: 'F' },
  { q: 'A friend vents to you. You first...', a: 'Help them think through a solution', b: 'Make them feel heard and understood', dim: 'TF', scoreA: 'T', scoreB: 'F' },
  { q: 'You find it easier to...', a: 'Point out flaws so things can improve', b: 'Acknowledge strengths before any criticism', dim: 'TF', scoreA: 'T', scoreB: 'F' },
  { q: 'You believe a good decision is one that...', a: 'Is fair and logical, even if it\'s difficult', b: 'Considers everyone\'s feelings, even if messy', dim: 'TF', scoreA: 'T', scoreB: 'F' },
  { q: 'Your ideal weekend looks like...', a: 'Planned out in advance, things to look forward to', b: 'Loose and spontaneous, see what happens', dim: 'JP', scoreA: 'J', scoreB: 'P' },
  { q: 'You feel most at ease when...', a: 'Things are decided, settled, and in place', b: 'Things are open and options still exist', dim: 'JP', scoreA: 'J', scoreB: 'P' },
  { q: 'Deadlines feel like...', a: 'Something to plan around and meet early', b: 'The thing that finally gets you moving', dim: 'JP', scoreA: 'J', scoreB: 'P' },
  { q: 'Your workspace tends to be...', a: 'Organized, with a place for everything', b: 'A bit chaotic, but you know where things are', dim: 'JP', scoreA: 'J', scoreB: 'P' },
  { q: 'People who know you would describe you as...', a: 'Grounded, dependable, consistent', b: 'Creative, curious, full of ideas', dim: 'SN', scoreA: 'S', scoreB: 'N' },
  { q: 'You feel more like yourself when you are...', a: 'Doing something, taking action', b: 'Reflecting, observing, processing', dim: 'EI', scoreA: 'E', scoreB: 'I' },
  { q: 'When you are hurt, you tend to...', a: 'Analyze the situation to understand it', b: 'Feel it deeply before you can think clearly', dim: 'TF', scoreA: 'T', scoreB: 'F' },
  { q: 'Life feels best when it has...', a: 'Structure, rhythm, and clear direction', b: 'Freedom, surprise, and room to wander', dim: 'JP', scoreA: 'J', scoreB: 'P' }
];

// ========================
// COMPATIBILITY DATA
// ========================
function getCompatibility(t1, t2) {
  if (t1 === t2) {
    return {
      dynamic: 'Mirror Souls',
      strengths: 'You understand each other without needing to explain. Shared values, shared language — there is a deep natural comfort here.',
      challenges: 'You may amplify each other\'s blind spots. Growth sometimes needs friction, and you might not challenge each other enough.'
    };
  }

  const dims = ['EI','SN','TF','JP'];
  const dimMap = { E:0,I:0, S:1,N:1, T:2,F:2, J:3,P:3 };
  let shared = 0;
  for (let c of t1) { if (t2.includes(c)) shared++; }

  if (shared === 4) return { dynamic: 'Identical Paths', strengths: 'Complete alignment in how you see and move through the world.', challenges: 'Too similar to push each other into new territory.' };

  const diff = 4 - shared;

  if (diff === 1) return {
    dynamic: 'Near Mirrors',
    strengths: 'You are so close in nature that conversations feel effortless and deeply understood.',
    challenges: 'That one difference might quietly cause friction — pay attention to it.'
  };
  if (diff === 2) return {
    dynamic: 'Complementary Souls',
    strengths: 'Enough in common to connect, enough different to expand each other.',
    challenges: 'You may approach certain things in fundamentally different ways — patience is key.'
  };
  if (diff === 3) return {
    dynamic: 'Opposite Energies',
    strengths: 'What one lacks, the other carries. If there is trust, this pairing can be transformative.',
    challenges: 'Misunderstandings come easy here. Communication has to be intentional.'
  };
  return {
    dynamic: 'True Opposites',
    strengths: 'Rare and intense — you see the world from entirely different angles. The growth potential is immense.',
    challenges: 'This pairing requires real effort, patience, and willingness to truly listen to a different kind of mind.'
  };
}

// ========================
// QUIZ LOGIC
// ========================
let currentQ = 0;
let scores = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0 };

function initQuiz() {
  if (!document.getElementById('quiz-question-text')) return;
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentQ];
  const pct = (currentQ / questions.length) * 100;

  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-counter').textContent = `Question ${currentQ + 1} of ${questions.length}`;
  document.getElementById('quiz-question-text').textContent = q.q;

  const optsEl = document.getElementById('quiz-options');
  optsEl.innerHTML = '';

  [{ text: q.a, score: q.scoreA }, { text: q.b, score: q.scoreB }].forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt.text;
    btn.onclick = () => selectOption(opt.score, btn);
    optsEl.appendChild(btn);
  });
}

function selectOption(score, btn) {
  document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');

  const block = document.getElementById('quiz-question-block');

  setTimeout(() => {
    if (block) {
      block.classList.remove('slide-in');
      block.classList.add('slide-out');
    }
    setTimeout(() => {
      scores[score]++;
      currentQ++;
      if (currentQ >= questions.length) finishQuiz();
      else {
        renderQuestion();
        if (block) {
          block.classList.remove('slide-out');
          // force reflow so the slide-in animation restarts cleanly
          void block.offsetWidth;
          block.classList.add('slide-in');
        }
      }
    }, 220);
  }, 280);
}

function finishQuiz() {
  const type =
    (scores.E >= scores.I ? 'E' : 'I') +
    (scores.S >= scores.N ? 'S' : 'N') +
    (scores.T >= scores.F ? 'T' : 'F') +
    (scores.J >= scores.P ? 'J' : 'P');
  sessionStorage.setItem('mbti_result', type);
  window.location.href = 'result.html';
}

// ========================
// RESULT LOGIC
// ========================
function initResult() {
  const badge = document.getElementById('result-type-badge');
  if (!badge) return;

  const type = sessionStorage.getItem('mbti_result') || 'INFJ';
  const data = typeData[type];
  const color = typeColors[type];

  badge.textContent = type;
  badge.style.color = color;
  injectSparkles(badge, color);

  const wrap = document.querySelector('.result-wrap');
  if (wrap) wrap.style.setProperty('--type-glow', color);

  const charEl = document.getElementById('result-character');
  if (charEl) charEl.innerHTML = buildCharacter(type, 'lg');

  document.getElementById('result-name').textContent = data.name;
  document.getElementById('result-tagline').textContent = data.tagline;
  document.getElementById('result-description').textContent = data.description;
  document.getElementById('result-famous').innerHTML = `<span>Famous ${type}s:</span> ${data.famous}`;

  const traitsEl = document.getElementById('result-traits');
  traitsEl.innerHTML = '';
  data.traits.forEach(t => {
    const span = document.createElement('span');
    span.className = 'trait-tag';
    span.textContent = t;
    span.style.background = color + '22';
    span.style.color = color;
    traitsEl.appendChild(span);
  });
}

function injectSparkles(badgeEl, color) {
  const burst = document.createElement('div');
  burst.className = 'sparkle-burst';
  const count = 10;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'sparkle';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 50 + Math.random() * 40;
    s.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--sy', `${Math.sin(angle) * dist}px`);
    s.style.setProperty('--spark-color', color);
    s.style.left = '50%';
    s.style.top = '50%';
    s.style.animationDelay = `${0.3 + i * 0.03}s`;
    burst.appendChild(s);
  }
  badgeEl.appendChild(burst);
}

// ========================
// EXPLORER LOGIC
// ========================
function initExplorer() {
  const grid = document.getElementById('types-grid');
  if (!grid) return;

  Object.keys(typeData).forEach((code, i) => {
    const card = document.createElement('div');
    card.className = 'type-card';
    card.style.background = typeColors[code];
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="type-card-figure">${buildCharacter(code)}</div>
      <div class="type-card-code">${code}</div>
      <div class="type-card-name">${typeData[code].name}</div>`;
    card.onclick = () => openModal(code);
    grid.appendChild(card);
  });
}

function openModal(code) {
  const data = typeData[code];
  const color = typeColors[code];
  const overlay = document.getElementById('modal-overlay');

  document.getElementById('modal-figure').innerHTML = buildCharacter(code, 'lg');
  document.getElementById('modal-type-code').textContent = code;
  document.getElementById('modal-type-code').style.color = color;
  document.getElementById('modal-type-name').textContent = data.name;
  document.getElementById('modal-tagline').textContent = data.tagline;
  document.getElementById('modal-desc').textContent = data.description;
  document.getElementById('modal-famous').textContent = 'Famous: ' + data.famous;

  const traitsEl = document.getElementById('modal-traits');
  traitsEl.innerHTML = '';
  data.traits.forEach(t => {
    const span = document.createElement('span');
    span.className = 'trait-tag';
    span.textContent = t;
    span.style.background = color + '22';
    span.style.color = color;
    traitsEl.appendChild(span);
  });

  overlay.classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

// ========================
// COMPATIBILITY LOGIC
// ========================
let selectedTypes = [null, null];

function initCompatibility() {
  const row1 = document.getElementById('compat-row-1');
  const row2 = document.getElementById('compat-row-2');
  if (!row1) return;

  const types = Object.keys(typeColors);

  types.forEach((code, i) => {
    [row1, row2].forEach((row, rowIdx) => {
      const circle = document.createElement('div');
      circle.className = 'type-circle';
      circle.style.background = typeColors[code];
      circle.style.animationDelay = `${i * 0.03}s`;
      circle.textContent = code;
      circle.dataset.type = code;
      circle.dataset.row = rowIdx;
      circle.onclick = () => selectType(code, rowIdx, circle);
      row.appendChild(circle);
    });
  });
}

function selectType(code, rowIdx, el) {
  document.querySelectorAll(`.type-circle[data-row="${rowIdx}"]`).forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedTypes[rowIdx] = code;

  if (selectedTypes[0] && selectedTypes[1]) showCompatResult();
}

function showCompatResult() {
  const [t1, t2] = selectedTypes;
  const result = getCompatibility(t1, t2);
  const box = document.getElementById('compat-result-box');
  const line = document.getElementById('compat-link-line');

  if (line) line.classList.add('active');

  document.getElementById('compat-pair-title').textContent = `${t1} & ${t2}`;
  document.getElementById('compat-dynamic').textContent = result.dynamic;
  document.getElementById('compat-strengths').textContent = result.strengths;
  document.getElementById('compat-challenges').textContent = result.challenges;

  box.classList.add('visible');
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// the 16 type colors rendered as one continuous strip — this site's
// recurring visual signature, built from the actual data, not a stock gradient
function buildSpectrumBand() {
  const band = document.createElement('div');
  band.className = 'spectrum-band';
  const colors = Object.values(typeColors);
  colors.forEach(color => {
    const span = document.createElement('span');
    span.style.background = color;
    band.appendChild(span);
  });
  return band;
}

function injectSpectrumBand() {
  const nav = document.querySelector('nav');
  if (nav) nav.appendChild(buildSpectrumBand());

  const heroSpectrum = document.getElementById('hero-spectrum');
  if (heroSpectrum) heroSpectrum.appendChild(buildSpectrumBand());
}

// ========================
// INIT
// ========================
document.addEventListener('DOMContentLoaded', () => {
  injectSpectrumBand();
  initQuiz();
  initResult();
  initExplorer();
  initCompatibility();

  // modal close
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  }

  // nav active state
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });
});
