const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
const yearEl = document.querySelector('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Edit these two arrays to update the site. No live feed, no build step. */
const MATCHES = [
  { title: 'South Africa vs Bangladesh — 1st ODI', venue: 'Buffalo Park, East London', date: '1 Dec 2026', status: 'result', label: 'Result', summary: 'A comfortable chase in East London. Bangladesh made 245, then South Africa reached 249/4 with 79 balls left. Quinton de Kock hit 70, Lhuan-dre Pretorius 57, and Duan Jansen took 4/45.' },
  { title: 'South Africa vs Bangladesh — 2nd ODI', venue: "St George's Park, Gqeberha", date: '4 Dec 2026 · 5:00 PM IST', status: 'upcoming', label: 'Today · Toss done', summary: 'Bangladesh won the toss and chose to bowl first in windy conditions; Maharaj also wanted to bowl and expects turn later. Bangladesh need a win to keep the series alive. Khaled Ahmed came in for Taskin Ahmed; Tiaan van Vuuren was called into the squad but is not in the XI.' },
  { title: 'South Africa vs Bangladesh — 3rd ODI', venue: 'Newlands, Cape Town', date: '7 Dec 2026', status: 'upcoming', label: 'Scheduled', summary: 'The final ODI of the series moves to Cape Town. The result will be added here once the match is played and confirmed.' },
  { title: 'Australia vs England — 5th T20I', venue: 'Manuka Oval, Canberra', date: '2 Dec 2026', status: 'result', label: 'Result', summary: 'Australia finished with a win, but not the series. Mitchell Marsh scored 105 off 58 as Australia made 164 and bowled England out for 131. England had already sealed the series 3–2.' },
  { title: 'New Zealand vs India — 2nd Test', venue: 'Hagley Oval, Christchurch', date: '27 Nov – 1 Dec 2026', status: 'result', label: 'Drawn', summary: 'Rain cut short the final day in Christchurch. Rachin Ravindra scored 120 for New Zealand, Dhruv Jurel made 88 for India, and the two-Test series ended 0–0.' },
  { title: 'IPL 2027 Player Auction', venue: 'ITC Grand Goa', date: '16 Dec 2026 · 11:00 AM IST', status: 'upcoming', label: 'Upcoming event', summary: 'The mini-auction follows a trade window that closes on 9 Dec. In total, Rs 295.60 crore of purse remains across the ten teams, for 66 squad slots including 25 overseas places.' }
];

const POSTS = [
  { slug: 'odi-vs-t20i-explained', title: 'ODI vs T20I: what actually changes between the formats?', category: 'Explainer', date: '4 Dec 2026', minutes: 4, excerpt: 'Fifty overs against twenty, different fielding rules, different pacing — and why the same players can look like different cricketers.', body: ['An ODI gives each side 50 overs. A T20I gives each side 20. That one difference changes almost everything: in an ODI, a team can rebuild after early wickets; in a T20I, there is rarely time to recover.', 'The fielding restrictions differ too. In an ODI, only two fielders are allowed outside the 30-yard circle for the first 10 overs, then four for the middle overs and five for the last 10. In a T20I, the powerplay lasts six overs, with only two fielders outside the circle.', 'That is why pacing looks so different. A good ODI score is often built in phases — a steady start, acceleration in the middle, a push at the end. A T20I innings is acceleration from the start, and a single quiet over can decide the game.'] },
  { slug: 'mini-auction-vs-mega-auction', title: 'Mini-auction vs mega auction: how the IPL 2027 auction works', category: 'Tournament guide', date: '4 Dec 2026', minutes: 5, excerpt: 'Most squads are already set, so Goa is about filling gaps — not rebuilding ten teams from scratch.', body: ['A mega auction rebuilds squads: teams retain only a handful of players and most of the player pool goes under the hammer. A mini-auction, like the one on 16 December 2026, is different. Teams kept most of their squads at retention and now bid only for the remaining slots.', 'That is why the numbers look smaller. The final list has 282 players — 208 Indian and 74 overseas — chasing 66 slots, including 25 overseas places. The ten teams have Rs 295.60 crore left between them, with Lucknow holding the most at Rs 47.45 crore and Gujarat the least at Rs 8.75 crore.', 'Twenty-five players carry the top base price of Rs 2 crore, including Ben Stokes. No Bangladeshi player made the final shortlist, and the trade window closes on 9 December, before the briefing on 15 December. Prices on the day should only be reported once the auction confirms them.'] },
  { slug: 'dls-explained-plain-english', title: 'DLS, in plain English: how rain changes a target', category: 'Explainer', date: '4 Dec 2026', minutes: 4, excerpt: 'It is not about run rate. It is about resources — overs left plus wickets in hand.', body: ['The Duckworth-Lewis-Stern method resets a target when rain shortens a limited-overs match. It asks how much resource a team has left: overs remaining, combined with wickets in hand. A team at the start of an innings has 100% of its resources.', 'When the team batting second has fewer resources than the team batting first, the target is worked out from the ratio of those resources, plus one run. The par score — the score that ties the game at an interruption — is one run below the target.', 'A simple example: if the first team scores 180 in 20 overs and rain cuts the second innings to 15 overs, at about 83% resources, the par score is 149 and the target is 150. For a result, at least 20 overs must be possible for the side batting second in an ODI, and five in a T20I. DLS does not apply in Tests.'] },
  { slug: 'south-africa-bangladesh-odi-story', title: 'South Africa vs Bangladesh: how the ODI series started', category: 'Match story', date: '4 Dec 2026', minutes: 4, excerpt: 'A rotated home side, a captain leading from the front in a different role, and a chase built on a 124-run opening stand.', body: ['South Africa arrived in East London with a heavily rotated side, led by Keshav Maharaj, while several regulars were rested. Bangladesh, led by Litton Das, batted first on a slow, low pitch and made 245, with Towhid Hridoy scoring 68.', 'Duan Jansen took a career-best 4/45, and the chase was settled early. Quinton de Kock made 70 off 48 and Lhuan-dre Pretorius 57 off 37 in a 124-run opening stand, before Tristan de Zorzi finished unbeaten on 65.', 'The series moves to Gqeberha on 4 December and Cape Town on 7 December. South Africa are without Gerald Coetzee, who has an adductor injury, while Bangladesh are without Hasan Mahmud, who has an elbow injury.'] },
  { slug: 'england-t20i-series-win', title: 'England won the T20I series in Australia — then lost the last game', category: 'Match story', date: '4 Dec 2026', minutes: 4, excerpt: 'Three wins in a row settled the series before Canberra. The final game was Australia’s, and Mitchell Marsh’s.', body: ['England won the first three games of the five-match series, at Carrara, the Gabba and the SCG, to take an unassailable lead. Tom Banton captained for the first time during the series, and two young players, Thomas Rew and Asa Tribe, made their debuts.', 'Canberra belonged to Mitchell Marsh. His 105 off 58 was his second hundred in a row, and he finished the series with 287 runs. Australia posted 164 and bowled England out for 131 to win by 33 runs, with Sam Curran top-scoring for England with 44.', 'The final score was 3–2 to England. It was a reminder that a series can be decided before its last game — and that a dead rubber can still produce the best individual innings of the tour.'] },
  { slug: 'toss-pitch-conditions', title: 'Toss, pitch and conditions: what matters before the first ball', category: 'Explainer', date: '4 Dec 2026', minutes: 4, excerpt: 'A green pitch, a slow pitch and a cloudy morning do not decide a match — but they shape every decision that follows.', body: ['The toss is a choice about conditions, not just luck. A captain who bowls first is usually reading the pitch and the sky: moisture and cloud cover can help the ball move early, while a dry, flat pitch may only get easier to bat on.', 'Centurion gave a clear example in November. Aiden Markram won the toss on a green pitch and bowled, and Bangladesh were bowled out for 91 in 33.3 overs, with South Africa closing the day on 88/1. The pitch did not bat the whole innings — the decision, and the bowling that followed, did the work.', 'Conditions also change during a game. A pitch can slow down, dew can arrive under lights, and a total that looks safe in the afternoon can look short in the evening. That is why teams talk about the pitch at the toss, and then keep reading it all day.'] }
];

let activeFilter = 'all';
const matchList = document.querySelector('#match-list');
function renderMatches() {
  if (!matchList) return;
  const items = MATCHES.filter((m) => activeFilter === 'all' || m.status === activeFilter);
  matchList.innerHTML = items.map((m) => `
    <article class="match-row match-row--${m.status}">
      <div class="match-date">${m.date}<small>${m.venue}</small></div>
      <div><h3>${m.title}</h3><p>${m.summary}</p></div>
      <span class="pill ${m.status === 'upcoming' ? 'pill--upcoming' : ''}">${m.label}</span>
    </article>`).join('');
  const n = document.querySelector('#match-count');
  if (n) n.textContent = `Showing ${items.length} of ${MATCHES.length} matches and events.`;
}
document.querySelectorAll('.filter-btn').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach((x) => x.classList.remove('is-active'));
  b.classList.add('is-active'); activeFilter = b.dataset.filter; renderMatches();
}));
renderMatches();

function postCard(p, full) {
  const related = POSTS.filter((x) => x.slug !== p.slug).slice(0, 2)
    .map((x) => `<a href="blog.html#${x.slug}">${x.title}</a>`).join(' · ');
  return `<article class="post-card" data-search="${(p.title + ' ' + p.excerpt + ' ' + p.category).toLowerCase()}">
    <p class="post-meta"><b>${p.category}</b> · ${p.date} · ${p.minutes} min read</p>
    <h3>${p.title}</h3><p>${p.excerpt}</p>
    ${full ? `<div class="post-body">${p.body.map((x) => `<p>${x}</p>`).join('')}</div>
    <p class="post-related"><strong>Related:</strong> ${related} · <a href="index.html#matches">Match centre</a> · <a href="responsible-play.html">Responsible play</a></p>` : ''}
    <a class="read" href="blog.html#${p.slug}">${full ? 'Link to this article ↑' : 'Read article →'}</a>
  </article>`;
}
const blogGrid = document.querySelector('#blog-grid');
if (blogGrid) blogGrid.innerHTML = POSTS.slice(0, 3).map((p) => postCard(p, false)).join('');
const blogList = document.querySelector('#blog-list');
if (blogList) {
  blogList.innerHTML = POSTS.map((p) => `<div id="${p.slug}">${postCard(p, true)}</div>`).join('');
  const search = document.querySelector('#blog-search');
  const empty = document.querySelector('#blog-empty');
  search?.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase(); let visible = 0;
    blogList.querySelectorAll('.post-card').forEach((c) => {
      const show = !q || c.dataset.search.includes(q);
      c.parentElement.style.display = show ? '' : 'none'; if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  });
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' });
}
