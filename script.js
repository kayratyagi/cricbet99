const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Toggle navigation');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- Data: edit these two arrays to update the site. No live feed. ---- */
const MATCHES = [
  {
    title: 'South Africa vs Bangladesh — 1st ODI',
    venue: 'Buffalo Park, East London',
    date: '1 Dec 2026',
    status: 'result',
    statusLabel: 'Result',
    summary: 'South Africa won by 6 wickets. Bangladesh 245 all out; South Africa 249/4 in 36.5 overs. Quinton de Kock 70, Lhuan-dre Pretorius 57, Duan Jansen 4/45. South Africa lead the series 1–0.'
  },
  {
    title: 'South Africa vs Bangladesh — 2nd ODI',
    venue: "St George's Park, Gqeberha",
    date: '4 Dec 2026',
    status: 'upcoming',
    statusLabel: 'Scheduled',
    summary: 'Second match of the three-match ODI series. South Africa lead 1–0 after the win in East London. Check official listings for the start time and broadcast.'
  },
  {
    title: 'South Africa vs Bangladesh — 3rd ODI',
    venue: 'Newlands, Cape Town',
    date: '7 Dec 2026',
    status: 'upcoming',
    statusLabel: 'Scheduled',
    summary: 'Series finale in Cape Town. This page will be updated with the result once the match is played.'
  },
  {
    title: 'Australia vs England — 5th T20I',
    venue: 'Manuka Oval, Canberra',
    date: '2 Dec 2026',
    status: 'result',
    statusLabel: 'Result',
    summary: 'Australia won by 33 runs: 164 all out beat England 131 all out. Mitchell Marsh made 105 off 58. England still won the series 3–2.'
  },
  {
    title: 'New Zealand vs India — 2nd Test',
    venue: 'Hagley Oval, Christchurch',
    date: '27 Nov – 1 Dec 2026',
    status: 'result',
    statusLabel: 'Drawn',
    summary: 'Match drawn after rain on day five. New Zealand 356 and 307/5 declared; India 246 and 150/1. Rachin Ravindra made 120. The series finished 0–0.'
  },
  {
    title: 'IPL 2027 Player Auction',
    venue: 'ITC Grand Goa',
    date: '16 Dec 2026, 11:00 AM IST',
    status: 'upcoming',
    statusLabel: 'Upcoming event',
    summary: 'Mini-auction with 282 players shortlisted — 208 Indian and 74 overseas. Briefing on 15 Dec; trade window closes 9 Dec.'
  }
];

const POSTS = [
  {
    slug: 'follow-on-rule',
    title: 'How the follow-on rule works, in plain English',
    category: 'Explainer',
    date: '4 Dec 2026',
    minutes: 4,
    excerpt: 'When a team can be asked to bat again straight away, why captains sometimes do it — and why they often do not.',
    body: [
      'In Test cricket, if the team batting second trails by a large margin — 200 runs in a five-day match — the captain of the team that batted first may ask them to bat again immediately. That is the follow-on.',
      'It is a choice, not a requirement. A captain weighs the state of the pitch, the bowlers’ workload, the weather and the time left in the game. Enforcing it can press for a win, but it also asks tired bowlers to keep going.',
      'That is why many captains bat again themselves instead: it rests their bowlers, uses up time, and sets a target. The follow-on is therefore as much a judgement about energy and conditions as it is about the scoreboard.'
    ]
  },
  {
    slug: 'wtc-points-explained',
    title: 'World Test Championship points, explained',
    category: 'Explainer',
    date: '4 Dec 2026',
    minutes: 4,
    excerpt: 'Twelve points for a win, four for a draw — and why percentage, not total points, decides the finalists.',
    body: [
      'In the World Test Championship, a win is worth 12 points, a draw 4 and a tie 6. Teams do not all play the same number of matches, so the table is ranked by percentage of points won, not by the total.',
      'That is why a drawn series can move both teams: in the drawn India–New Zealand series, India and New Zealand each took four points from each drawn Test, and their percentages shifted accordingly.',
      'The final of the current cycle is scheduled for The Oval, London, in June 2027. Until then, every result — and every draw — changes the maths for the teams chasing the top two places.'
    ]
  },
  {
    slug: 'ipl-2027-auction-guide',
    title: 'IPL 2027 auction: what is settled so far',
    category: 'Tournament guide',
    date: '4 Dec 2026',
    minutes: 5,
    excerpt: 'Date, venue, shortlist size and the key dates around it — without guessing who will go for what.',
    body: [
      'The IPL 2027 mini-auction is scheduled for Wednesday 16 December 2026 at ITC Grand Goa, starting at 11:00 AM IST, with a briefing the day before. The trade window closes on 9 December.',
      'The final auction list contains 282 players: 208 Indian and 74 overseas, including two Associate players. There are 12 capped Indian players and 64 capped overseas players on the list.',
      'Twenty-five players are listed at the top base price of Rs 2 crore. No Bangladeshi player made the final shortlist. This guide will be updated when the auction itself produces results — prices and buyers should only be reported once they are confirmed.'
    ]
  },
  {
    slug: 'india-new-zealand-tests-drawn',
    title: 'Why both India–New Zealand Tests ended in draws',
    category: 'Match story',
    date: '2 Dec 2026',
    minutes: 4,
    excerpt: 'A record total in Wellington, a rescue in Christchurch, and rain at the end — how a 0–0 series happened.',
    body: [
      'At Wellington, India declared on 720/9 — the highest Test total ever made in New Zealand — after KL Rahul (136) and Rishabh Pant (128) led the reply to New Zealand’s 368. New Zealand then batted out time in the second innings.',
      'At Christchurch, Dhruv Jurel’s 88 rescued India from trouble in the first innings, and Rachin Ravindra’s 120 helped New Zealand set up a declaration. Rain then ended day five after about an hour, with India on 150/1.',
      'The result was a 0–0 series — the first Test series since 2022 in which every match was drawn. It was a series shaped as much by batting depth and weather as by bowling.'
    ]
  },
  {
    slug: 'glenn-phillips-november',
    title: 'Glenn Phillips and a November built on patience',
    category: 'Player focus',
    date: '2 Dec 2026',
    minutes: 3,
    excerpt: '285 runs across formats in November, including long defensive innings when the team needed time, not boundaries.',
    body: [
      'Glenn Phillips finished November as the leading run-scorer in the month’s India–New Zealand contests, with 285 runs. The headline number only tells part of the story.',
      'His most valuable innings were often the slowest: long stays at the crease in Wellington and Christchurch that helped New Zealand save both Tests, including 26 not out off 126 balls in the second innings at Wellington.',
      'It was a reminder that in Test cricket, occupying the crease can matter as much as scoring quickly — and that a player’s value is not always in the highlights.'
    ]
  },
  {
    slug: 'follow-cricket-officially',
    title: 'How to follow a match: check the official listing first',
    category: 'Guide',
    date: '4 Dec 2026',
    minutes: 3,
    excerpt: 'Broadcast and streaming details change by country and series. A quick check avoids wrong times and unofficial links.',
    body: [
      'Before a match, check the official broadcaster or streaming listing for your country, and the start time in your own timezone. Times shown on social media are often copied without the timezone.',
      'For score updates, use a recognised score service or the broadcaster’s own coverage. If a link asks you to install an unknown app or create an account to see a score, do not use it.',
      'This site does not carry a live-score feed. The match summaries here are written after results are confirmed, so they stay accurate even when a listing elsewhere is out of date.'
    ]
  }
];

/* ---- Matches ---- */
const matchGrid = document.querySelector('#match-grid');
let activeFilter = 'all';

function renderMatches() {
  if (!matchGrid) return;
  const items = MATCHES.filter((m) => activeFilter === 'all' || m.status === activeFilter);
  matchGrid.innerHTML = items.map((m) => `
    <article class="match-card">
      <div class="match-top"><span class="match-status match-status--${m.status}">${m.statusLabel}</span><span class="match-date">${m.date}</span></div>
      <h3>${m.title}</h3>
      <p class="match-venue">${m.venue}</p>
      <p>${m.summary}</p>
    </article>`).join('');
  const countEl = document.querySelector('#match-count');
  if (countEl) countEl.textContent = `Showing ${items.length} of ${MATCHES.length} matches and events.`;
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    activeFilter = btn.dataset.filter;
    renderMatches();
  });
});
renderMatches();

/* ---- Blog cards (homepage) and full list (blog page) ---- */
function postCard(post, full) {
  const body = full ? `<div class="post-body">${post.body.map((p) => `<p>${p}</p>`).join('')}</div>` : '';
  return `
    <article class="post-card" data-search="${(post.title + ' ' + post.excerpt + ' ' + post.category).toLowerCase()}">
      <p class="post-meta"><span class="post-category">${post.category}</span><span>${post.date} · ${post.minutes} min read</span></p>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      ${body}
      <a class="text-link post-link" href="blog.html#${post.slug}" ${full ? 'aria-label="Link to this article"' : ''}>${full ? 'Copy link to this article ↑' : 'Read article <span>→</span>'}</a>
    </article>`;
}

const blogGrid = document.querySelector('#blog-grid');
if (blogGrid) {
  blogGrid.innerHTML = POSTS.slice(0, 3).map((p) => postCard(p, false)).join('');
}

const blogList = document.querySelector('#blog-list');
if (blogList) {
  blogList.innerHTML = POSTS.map((p) => `<div id="${p.slug}">${postCard(p, true)}</div>`).join('');
  const search = document.querySelector('#blog-search');
  const empty = document.querySelector('#blog-empty');
  search?.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    blogList.querySelectorAll('.post-card').forEach((card) => {
      const show = !q || card.dataset.search.includes(q);
      card.parentElement.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  });
  // Highlight the article linked from the homepage, if any.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
