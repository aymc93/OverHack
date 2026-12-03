/* ═══════════════════════════════════════════════
   OVERCRACK — script.js
   ═══════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   ██  JEU DU SOIR — MODIFIER ICI CHAQUE SOIR  ██
   ══════════════════════════════════════════════════════════
   Remplace title et download par le jeu du soir.
   Pour désactiver le bouton ce soir-là : download: ""
*/
const JEU_DU_SOIR = {
  title:    "",   // ← Nom du jeu ce soir
  download: "",   // ← Lien de téléchargement
};
/* ════════════════════════════════════════════════════════ */


/* ══════════════════════════════════════════════════════════
   ██  JEUX — MODIFIER ICI POUR AJOUTER / SUPPRIMER  ██
   ══════════════════════════════════════════════════════════

   Champs :
     title      : Nom affiché sur la tuile au hover
     img        : Chemin ou URL de l'image  (ex: "images/mkwii.jpg")
     fallback   : Emoji de secours si l'image ne charge pas
     color      : Couleur de fond si pas d'image  (ex: "#1a0035")
     download   : Lien de téléchargement  (ex: "https://…/jeu.zip")
     maxPlayers : Nombre de joueurs maximum ← NOUVEAU

   ⚠️  Vérifie et ajuste maxPlayers selon le vrai max de chaque jeu !
*/
const GAMES = [

  /* ── PAGE 1 ─────────────────────────────────────────── */
  {
    title:      "Pummel Party",
    img:        "images/pummelparty.png",
    fallback:   "",
    color:      "#1a0035",
    download:   "https://mega.nz/folder/YydAmLjC#BB46xByI6KnLzaXqFXYfiQ",
    maxPlayers: 8,
  },
  {
    title:      "Lethal Company",
    img:        "images/lethalcompany.png",
    fallback:   "",
    color:      "#1e0808",
    download:   "https://mega.nz/folder/47l3XCBQ#hxjPxWZohD3J_fIWP6Jrkg",
    maxPlayers: 8,
  },
  {
    title:      "YapYap",
    img:        "images/yapyap.png",
    fallback:   "",
    color:      "#c02000",
    download:   "https://mega.nz/folder/BJh3TQoY#eDHEEx1LNJ4-nmVnJw7sWw",
    maxPlayers: 4,
  },
  {
    title:      "Palword",
    img:        "images/palword.png",
    fallback:   "",
    color:      "#003c6e",
    download:   "https://gofile.io/d/wa9RdD",
    maxPlayers: 4,
  },
  {
    title:      "Super Battle Golf",
    img:        "images/superbattlegolf.jpg",
    fallback:   "",
    color:      "#00426e",
    download:   "https://mega.nz/folder/RQxBGTBC#rY7HT9U8JAvgrvSiS5wOCQ",
    maxPlayers: 8,
  },
  {
    title:      "Hytale",
    img:        "images/hytale.png",
    fallback:   "",
    color:      "#6e0058",
    download:   "https://mega.nz/folder/1SdGSLRK#s77hZlI8ILoE6E6--kuUaA",
    maxPlayers: 8,
  },
  {
    title:      "CloverPit",
    img:        "images/cloverpit.png",
    fallback:   "",
    color:      "#05053a",
    download:   "https://mega.nz/folder/ZcBBlSbS#J-ZMhAuaaa1YMSQ0cbqC4A",
    maxPlayers: 1,
  },
  {
    title:      "Mimesis",
    img:        "images/mimesis.png",
    fallback:   "",
    color:      "#08082a",
    download:   "https://mega.nz/folder/pABinYoK#nPfY3dSs-NAjHhajxnUK-g",
    maxPlayers: 4,
  },
  {
    title:      "Don't Scream Together",
    img:        "images/dontscreamtogether.png",
    fallback:   "",
    color:      "#0a1a0a",
    download:   "https://gofile.io/d/0vyanv",
    maxPlayers: 4,
  },
  {
    title:      "Lockdown Protocol",
    img:        "images/lockdownprotocol.png",
    fallback:   "",
    color:      "#0a1505",
    download:   "https://mega.nz/folder/Na1CnCQI#vMfk4q0vEH6Hf6T4O_tD7w",
    maxPlayers: 8,
  },
  {
    title:      "RV There Yet?",
    img:        "images/rvthereyet.png",
    fallback:   "",
    color:      "#0a0018",
    download:   "https://mega.nz/folder/kABmkA5K#W9msZRPDDfsY4hw2qzz_Wg",
    maxPlayers: 4,
  },
  {
    title:      "Dale and Dawson Stationery",
    img:        "images/daleanddawsonstationery.jpg",
    fallback:   "",
    color:      "#0d0d05",
    download:   "https://mega.nz/folder/9WQHhJjA#6vYiuUYk5dF7Z_rZ08ZjBA",
    maxPlayers: 18,
  },

  /* ── PAGE 2 ─────────────────────────────────────────── */

  {
    title:      "R.E.P.O",
    img:        "images/repo.png",
    fallback:   "",
    color:      "#1a0030",
    download:   "https://mega.nz/folder/aq5xlCbC#ObLKyVSETnPEDIggruY4jA",
    maxPlayers: 4,
  },
  {
    title:      "Keep Gambling",
    img:        "images/keepgambling.jpg",
    fallback:   "",
    color:      "#1a0900",
    download:   "https://drive.google.com/file/d/10BAxsqwGHhG3T70rSyzlSFJFKI6TYzmr/view?usp=drive_link",
    maxPlayers: 4,
  },
  {
    title:      "Gladio Mori",
    img:        "images/gladiomori.jpg",
    fallback:   "",
    color:      "#3d0038",
    download:   "https://drive.google.com/file/d/1zItYYlS510QIptsSM5s75bTNb8xR725D/view?usp=drive_link",
    maxPlayers: 4,
  },
  {
    title:      "DOOM Eternal",
    img:        "images/doometernal.jpg",
    fallback:   "",
    color:      "#2d0028",
    download:   "https://gofile.io/d/gNXsoa",
    maxPlayers: 1,
  },
  {
    title:      "DOOM + DOOM II",
    img:        "images/doom.png",
    fallback:   "",
    color:      "#1a1020",
    download:   "https://drive.google.com/file/d/1z2FnUVcTSQJE2wGk6x4Oj-cco1_PZL5F/view?usp=drive_link",
    maxPlayers: 1,
  },
  {
    title:      "Terraria",
    img:        "images/terraria.png",
    fallback:   "",
    color:      "#1a0a20",
    download:   "https://mega.nz/folder/pqh2QbhS#w5Fr4vEp1OyMLOo-fgBVIQ",
    maxPlayers: 8,
  },
  {
    title:      "Side Effect",
    img:        "images/sideeffect.png",
    fallback:   "",
    color:      "#001a30",
    download:   "https://drive.google.com/file/d/1nvACBdRba3eyFq3XcToeayFSvfy-7Qag/view?usp=drive_link",
    maxPlayers: 4,
  },
  {
    title:      "Gamble With Your Friends",
    img:        "images/GambleWithYourFriends.png",
    fallback:   "",
    color:      "#000a1a",
    download:   "https://drive.google.com/file/d/1I7vTcBUgpIuNmjKQ-Hr9CtGybU9qAVS8/view?usp=drive_link",
    maxPlayers: 6,
  },
  {
    title:      "Finals Week",
    img:        "images/finalsweek.jpg",
    fallback:   "",
    color:      "#001508",
    download:   "https://drive.google.com/file/d/1Yd9tsjV2V7yKI3IlSTpQCIjz4jdJ92jy/view?usp=sharing",
    maxPlayers: 4,
  },
    /*
  {
    title:      "Pikmin 2",
    img:        "images/pikmin2.jpg",
    fallback:   "🌼",
    color:      "#0a1800",
    download:   "#",
    maxPlayers: 2,
  },
  {
    title:      "The Last Story",
    img:        "images/laststory.jpg",
    fallback:   "📖",
    color:      "#00101a",
    download:   "#",
    maxPlayers: 6,
  },
  {
    title:      "Pandora's Tower",
    img:        "images/pandora.jpg",
    fallback:   "🗼",
    color:      "#1a0a00",
    download:   "#",
    maxPlayers: 1,
  },
  */

];
/* ══════════════════════════════════════════════════════════
   FIN CONFIGURATION
══════════════════════════════════════════════════════════ */


/* ─── INIT ──────────────────────────────────────────────── */
const PER_PAGE = 12;
let currentPage = 0;

/* Date */
const DAYS = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const now  = new Date();
document.getElementById('barDate').textContent =
  `${DAYS[now.getDay()]} ${String(now.getDate()).padStart(2,'0')}/${String(now.getMonth()+1).padStart(2,'0')}`;

/* Jeu du soir */
(function initJDS() {
  const btn = document.getElementById('jdsSoir');
  const lbl = document.getElementById('jdsLabel');
  if (JEU_DU_SOIR.download && JEU_DU_SOIR.download !== '') {
    btn.href = JEU_DU_SOIR.download;
    lbl.textContent = JEU_DU_SOIR.title;
    if (JEU_DU_SOIR.download !== '#') btn.setAttribute('download', '');
  } else {
    btn.style.background    = 'linear-gradient(135deg,#333,#222)';
    btn.style.color         = '#888';
    btn.style.boxShadow     = 'none';
    btn.style.cursor        = 'default';
    btn.style.pointerEvents = 'none';
    btn.querySelector('.jds-pulse').style.display = 'none';
    lbl.textContent = 'Pas ce soir';
  }
})();

/* ─── BUILD TILES ──────────────────────────────────────── */
function makeCover(game) {
  if (game.img) {
    return `
      <div class="tile-cover">
        <img
          src="${game.img}"
          alt="${game.title}"
          loading="lazy"
          onerror="this.parentElement.innerHTML='<div class=\\'tile-fallback\\'
            style=\\'background:${game.color||'#111'};\\'>${game.fallback||'🎮'}</div>'"
        />
      </div>`;
  }
  return `
    <div class="tile-cover">
      <div class="tile-fallback" style="background:${game.color||'#111'};">
        ${game.fallback || '🎮'}
      </div>
    </div>`;
}

function playersBadge(game) {
  const n = game.maxPlayers || 1;
  const label = n >= 8 ? `👥 ${n}+` : (n === 1 ? '👤 Solo' : `👥 ${n}`);
  return `<div class="tile-players">${label}</div>`;
}

const track      = document.getElementById('pagesTrack');
const dotsEl     = document.getElementById('pageDots');
const totalPages = Math.ceil(GAMES.length / PER_PAGE);

for (let p = 0; p < totalPages; p++) {
  const page  = document.createElement('div');
  page.className = 'page';
  const slice = GAMES.slice(p * PER_PAGE, (p + 1) * PER_PAGE);

  slice.forEach((g, i) => {
    const div = document.createElement('div');
    div.className = 'tile';
    div.style.animationDelay = (i * 40) + 'ms';
    div.innerHTML = `${makeCover(g)}${playersBadge(g)}<div class="tile-name">${g.title}</div>`;
    div.addEventListener('click', () => openGameModal(g));
    page.appendChild(div);
  });

  // Fill empty slots on last page
  const remainder = slice.length % PER_PAGE;
  if (p === totalPages - 1 && remainder !== 0) {
    for (let e = 0; e < PER_PAGE - remainder; e++) {
      const empty = document.createElement('div');
      empty.className = 'tile tile-empty';
      page.appendChild(empty);
    }
  }

  track.appendChild(page);

  // Dot
  const dot = document.createElement('div');
  dot.className = 'dot' + (p === 0 ? ' active' : '');
  dot.addEventListener('click', () => goTo(p));
  dotsEl.appendChild(dot);
}

/* ─── NAVIGATION ───────────────────────────────────────── */
const navL = document.getElementById('navLeft');
const navR = document.getElementById('navRight');
navR.disabled = totalPages <= 1;

function goTo(p) {
  currentPage = p;
  track.style.transform = `translateX(-${p * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) =>
    d.classList.toggle('active', i === p)
  );
  navL.disabled = p === 0;
  navR.disabled = p === totalPages - 1;

  const tiles = track.querySelectorAll('.page')[p]
    .querySelectorAll('.tile:not(.tile-empty)');
  tiles.forEach((t, i) => {
    t.style.animation = 'none';
    void t.offsetWidth;
    t.style.animation = '';
    t.style.animationDelay = (i * 40) + 'ms';
  });
}

navL.addEventListener('click', () => { if (currentPage > 0) goTo(currentPage - 1); });
navR.addEventListener('click', () => { if (currentPage < totalPages - 1) goTo(currentPage + 1); });

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft'  && currentPage > 0)            goTo(currentPage - 1);
  if (e.key === 'ArrowRight' && currentPage < totalPages-1) goTo(currentPage + 1);
  if (e.key === 'Escape') { closeSearch(); closeRandom(); closeGameModal(); }
});

/* ─── RANDOM OVERLAY ───────────────────────────────────── */
const randomOverlay  = document.getElementById('randomOverlay');
const playerSlider   = document.getElementById('playerSlider');
const playerCountEl  = document.getElementById('playerCount');
const randomResultEl = document.getElementById('randomResult');

function openRandom() {
  randomOverlay.classList.add('open');
  randomResultEl.innerHTML = '';
  updateSliderTrack();
}
function closeRandom() {
  randomOverlay.classList.remove('open');
}

document.getElementById('wiiBtn').addEventListener('click', openRandom);
document.getElementById('closeRandom').addEventListener('click', closeRandom);
randomOverlay.addEventListener('click', e => { if (e.target === randomOverlay) closeRandom(); });

function updateSliderTrack() {
  const v   = parseInt(playerSlider.value);
  const pct = (v / 8) * 100;
  playerSlider.style.setProperty('--pct', pct);
  playerCountEl.textContent = v === 0 ? 'Tous' : (v >= 8 ? '8+' : `${v}+`);
}

playerSlider.addEventListener('input', () => {
  updateSliderTrack();
  randomResultEl.innerHTML = '';
});

document.getElementById('randomLaunch').addEventListener('click', () => {
  const minPlayers = parseInt(playerSlider.value);
  const pool = GAMES.filter(g =>
    minPlayers === 0 || ((g.maxPlayers || 1) >= minPlayers)
  );

  if (!pool.length) {
    randomResultEl.innerHTML = '<div class="random-empty">Aucun jeu pour ce nombre 😢<br>Essaie un filtre plus bas !</div>';
    return;
  }

  const pick = pool[Math.floor(Math.random() * pool.length)];
  const n    = pick.maxPlayers || 1;
  const playersLabel = n >= 8 ? `👥 ${n}+ joueurs max` : (n === 1 ? '👤 Solo' : `👥 ${n} joueurs max`);

  randomResultEl.innerHTML = `
    <div class="random-card">
      ${makeCover(pick)}
      <div class="random-card-info">
        <div class="random-card-title">${pick.title}</div>
        <div class="random-card-players">${playersLabel}</div>
        ${pick.download && pick.download !== '#'
          ? `<a class="random-card-dl" href="${pick.download}" target="_blank">⬇ Télécharger</a>`
          : '<span class="random-card-nodl">Pas de lien dispo</span>'}
      </div>
    </div>`;
});

/* ─── BUBBLES ──────────────────────────────────────────── */
(function spawnBubbles() {
  const wrap = document.getElementById('bubbles');
  const colors = [
    'rgba(255,45,85,.3)',
    'rgba(0,229,192,.2)',
    'rgba(255,45,85,.12)',
    'rgba(255,255,255,.07)',
  ];
  const sizes     = [10, 16, 24, 32, 42, 58];
  const durations = [10, 14, 18, 22, 26];
  const delays    = [0, 2, 4, 6, 8, 10, 12, 14, 16];

  for (let i = 0; i < 26; i++) {
    const b = document.createElement('div');
    b.className = 'bubble';
    const s = sizes[i % sizes.length];
    const c = colors[i % colors.length];
    b.style.cssText = `
      width:${s}px; height:${s}px;
      left:${Math.random() * 100}%;
      bottom:-${s}px;
      background:${c};
      animation-duration:${durations[i % durations.length]}s;
      animation-delay:${delays[i % delays.length]}s;
    `;
    wrap.appendChild(b);
  }
})();

/* ─── GAME MODAL ────────────────────────────────────────── */
const gameModal    = document.getElementById('gameModal');
const gameModalBox = document.getElementById('gameModalBox');

function openGameModal(g) {
  const n = g.maxPlayers || 1;
  const playersLabel = n >= 8 ? `👥 ${n}+ joueurs max` : (n === 1 ? '👤 Solo' : `👥 ${n} joueurs max`);
  const coverHtml = g.img
    ? `<img src="${g.img}" alt="${g.title}"
         onerror="this.parentElement.innerHTML='<div class=\\'gm-cover-fallback\\'
           style=\\'background:${g.color||'#111'};\\'>${g.fallback||'🎮'}</div>'">`
    : `<div class="gm-cover-fallback" style="background:${g.color||'#111'};">${g.fallback||'🎮'}</div>`;
  const dlHtml = (g.download && g.download !== '#')
    ? `<a class="gm-dl" href="${g.download}" target="_blank">⬇ Télécharger</a>`
    : `<div class="gm-nodl">Pas de lien disponible</div>`;

  gameModalBox.dataset.gameTitle = g.title;
  gameModalBox.innerHTML = `
    <div class="gm-cover">${coverHtml}<div class="gm-cover-shine"></div></div>
    <div class="gm-body">
      <div class="gm-title">${g.title}</div>
      <div class="gm-players">${playersLabel}</div>
      ${dlHtml}
      <div id="gmCommunity"><div class="gm-community-loading">⏳</div></div>
    </div>`;
  gameModal.classList.add('open');
  if (typeof refreshGameModal === 'function') refreshGameModal(g);
}
function closeGameModal() {
  gameModal.classList.remove('open');
  delete gameModalBox.dataset.gameTitle;
}

document.getElementById('closeModal').addEventListener('click', closeGameModal);
gameModal.addEventListener('click', e => { if (e.target === gameModal) closeGameModal(); });

/* ─── SEARCH ───────────────────────────────────────────── */
const overlay   = document.getElementById('searchOverlay');
const searchInp = document.getElementById('searchInput');
const searchRes = document.getElementById('searchResults');

let searchMinPlayers = 0;

document.querySelectorAll('.sf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    searchMinPlayers = parseInt(btn.dataset.min);
    renderResults(searchInp.value.trim().toLowerCase());
  });
});

function openSearch() {
  overlay.classList.add('open');
  setTimeout(() => searchInp.focus(), 100);
}
function closeSearch() {
  overlay.classList.remove('open');
  searchInp.value = '';
  renderResults('');
}

document.getElementById('searchBtn').addEventListener('click', openSearch);
document.getElementById('closeSearch').addEventListener('click', closeSearch);
overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
searchInp.addEventListener('input', () =>
  renderResults(searchInp.value.trim().toLowerCase())
);

function renderResults(q) {
  searchRes.innerHTML = '';
  if (!q && searchMinPlayers === 0) return;
  const hits = GAMES.filter(g => {
    const matchTitle = !q || g.title.toLowerCase().includes(q);
    const matchPlayers = searchMinPlayers === 0 || (g.maxPlayers || 1) >= searchMinPlayers;
    return matchTitle && matchPlayers;
  });
  if (!hits.length) {
    searchRes.innerHTML = '<div class="search-empty">Aucun résultat 👾</div>';
    return;
  }
  hits.forEach((g, i) => {
    const div = document.createElement('div');
    div.className = 's-tile';
    div.style.animationDelay = (i * 30) + 'ms';
    div.innerHTML = `${makeCover(g)}${playersBadge(g)}<div class="tile-name">${g.title}</div>`;
    div.addEventListener('click', () => openGameModal(g));
    searchRes.appendChild(div);
  });
}

/* ─── THEME ────────────────────────────────────────────── */
const html    = document.documentElement;
const iconSun  = document.getElementById('iconSun');
const iconMoon = document.getElementById('iconMoon');

function applyTheme(t) {
  html.setAttribute('data-theme', t);
  localStorage.setItem('wii-theme', t);
  iconSun.style.display  = t === 'dark'  ? 'block' : 'none';
  iconMoon.style.display = t === 'light' ? 'block' : 'none';
}

document.getElementById('themeBtn').addEventListener('click', () => {
  applyTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

applyTheme(localStorage.getItem('wii-theme') || 'dark');
