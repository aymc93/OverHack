/* ═══════════════════════════════════════════════
   OVERCRACK — firebase.js
   Auth + Firestore + Storage
   ═══════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   ██  CONFIG — REMPLACE PAR TA CONFIG FIREBASE  ██
   ══════════════════════════════════════════════════════════
   Étapes :
   1. Va sur https://console.firebase.google.com
   2. Crée un projet → clique sur l'icône </> (app Web)
   3. Copie ta firebaseConfig ici
   4. Dans Firebase Console, active :
        Authentication  → Email/Password  ET  Google
        Firestore Database  (mode test pour débuter)
        Storage
   5. Firestore Rules → colle ces règles :

   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid} {
         allow read: if true;
         allow write: if request.auth != null && request.auth.uid == uid;
       }
       match /userFavorites/{docId} {
         allow read: if true;
         allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
         allow create: if request.auth != null && request.auth.uid == request.resource.data.uid;
       }
       match /userRatings/{docId} {
         allow read: if true;
         allow write: if request.auth != null
           && (resource == null || request.auth.uid == resource.data.uid);
       }
       match /gameStats/{gameId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
*/

var firebaseConfig = {
  apiKey:            "AIzaSyAF3Olgld-FqQ_CvCrBHMXJdfsn-eY-bkw",
  authDomain:        "overcrack-b80d8.firebaseapp.com",
  projectId:         "overcrack-b80d8",
  storageBucket:     "overcrack-b80d8.appspot.com",
  messagingSenderId: "465129298999",
  appId:             "1:465129298999:web:9f939f0f567314a9f573b2",
};
/* ════════════════════════════════════════════════════════ */

firebase.initializeApp(firebaseConfig);
var auth           = firebase.auth();
var db             = firebase.firestore();
var storage        = firebase.storage();
var googleProvider = new firebase.auth.GoogleAuthProvider();

/* ── ÉTAT GLOBAL ──────────────────────────────────────── */
var currentUser   = null;
var userFavorites = new Set();   // Set<gameId>
var userRatings   = {};          // { gameId: 1-5 }

/* ── UTILS ─────────────────────────────────────────────── */
function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function showToast(msg, type) {
  var t = document.createElement('div');
  t.className = 'oc-toast' + (type === 'err' ? ' oc-toast-err' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(function () { t.classList.add('show'); });
  setTimeout(function () {
    t.classList.remove('show');
    setTimeout(function () { t.remove(); }, 380);
  }, 2800);
}

/* ── AUTH STATE ─────────────────────────────────────────── */
auth.onAuthStateChanged(function (user) {
  currentUser = user;
  var p;
  if (user) {
    p = db.collection('users').doc(user.uid).set({
      displayName: user.displayName || 'Joueur',
      photoURL:    user.photoURL    || '',
      email:       user.email,
    }, { merge: true }).then(function () { return loadUserData(); });
  } else {
    userFavorites.clear();
    userRatings = {};
    p = Promise.resolve();
  }
  p.then(function () {
    renderUserBtn();
    /* Rafraîchit la modal si un jeu est ouvert */
    var modal = document.getElementById('gameModal');
    var box   = document.getElementById('gameModalBox');
    if (modal && modal.classList.contains('open') && box && box.dataset.gameTitle) {
      var g = GAMES.find(function (g) { return g.title === box.dataset.gameTitle; });
      if (g) refreshGameModal(g);
    }
  });
});

function loadUserData() {
  if (!currentUser) return Promise.resolve();
  return Promise.all([
    db.collection('userFavorites').where('uid', '==', currentUser.uid).get(),
    db.collection('userRatings').where('uid', '==', currentUser.uid).get(),
  ]).then(function (snaps) {
    userFavorites.clear();
    snaps[0].forEach(function (d) { userFavorites.add(d.data().gameId); });
    userRatings = {};
    snaps[1].forEach(function (d) { userRatings[d.data().gameId] = d.data().rating; });
  });
}

/* ── BOUTON UTILISATEUR (barre) ──────────────────────────── */
function renderUserBtn() {
  var btn = document.getElementById('userBtn');
  if (!btn) return;
  if (currentUser) {
    var photo = currentUser.photoURL;
    btn.innerHTML = photo
      ? '<img src="' + photo + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">'
      : '<span class="user-btn-initial">' + (currentUser.displayName || 'J')[0].toUpperCase() + '</span>';
    btn.classList.add('logged-in');
  } else {
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    btn.classList.remove('logged-in');
  }
}

/* ── MODAL AUTH ─────────────────────────────────────────── */
var authMode = 'login';

function openAuthModal() {
  document.getElementById('authModal').classList.add('open');
  switchAuthMode('login');
  setTimeout(function () {
    var el = document.getElementById('authEmail');
    if (el) el.focus();
  }, 120);
}
function closeAuthModal() {
  document.getElementById('authModal').classList.remove('open');
  clearAuthError();
}
function switchAuthMode(mode) {
  authMode = mode;
  var isReg = mode === 'register';
  document.getElementById('authTabLogin').classList.toggle('active', !isReg);
  document.getElementById('authTabRegister').classList.toggle('active', isReg);
  document.getElementById('authNameRow').style.display = isReg ? 'flex' : 'none';
  document.getElementById('authSubmitBtn').textContent  = isReg ? "S'inscrire" : 'Se connecter';
  document.getElementById('authTitle').textContent      = isReg ? 'Créer un compte' : 'Connexion';
  clearAuthError();
}
function setAuthError(msg) {
  var el = document.getElementById('authError');
  el.textContent = msg;
  el.style.display = 'block';
}
function clearAuthError() {
  var el = document.getElementById('authError');
  if (!el) return;
  el.textContent = '';
  el.style.display = 'none';
}
function friendlyAuthError(code) {
  var map = {
    'auth/user-not-found':       'Aucun compte avec cet email.',
    'auth/wrong-password':       'Mot de passe incorrect.',
    'auth/email-already-in-use': 'Cet email est déjà utilisé.',
    'auth/weak-password':        'Mot de passe trop court (6 car. min).',
    'auth/invalid-email':        'Email invalide.',
    'auth/popup-closed-by-user': 'Connexion annulée.',
    'auth/invalid-credential':   'Email ou mot de passe incorrect.',
    'auth/too-many-requests':    'Trop de tentatives. Réessaie plus tard.',
  };
  return map[code] || 'Erreur. Réessaie.';
}
function submitAuth() {
  var email = document.getElementById('authEmail').value.trim();
  var pass  = document.getElementById('authPass').value;
  var name  = document.getElementById('authName').value.trim();
  clearAuthError();
  if (!email || !pass) { setAuthError('Remplis tous les champs.'); return; }
  var btn = document.getElementById('authSubmitBtn');
  btn.disabled = true;
  btn.textContent = '...';

  var p;
  if (authMode === 'register') {
    if (!name) { setAuthError('Entre un pseudo.'); btn.disabled = false; return; }
    p = auth.createUserWithEmailAndPassword(email, pass)
      .then(function (cred) {
        return cred.user.updateProfile({ displayName: name })
          .then(function () {
            return db.collection('users').doc(cred.user.uid).set({
              displayName: name, photoURL: '', email: email,
            });
          });
      })
      .then(function () { showToast('🎉 Compte créé !'); closeAuthModal(); });
  } else {
    p = auth.signInWithEmailAndPassword(email, pass)
      .then(function () { showToast('Bienvenue !'); closeAuthModal(); });
  }
  p.catch(function (e) {
    setAuthError(friendlyAuthError(e.code));
    btn.disabled = false;
    btn.textContent = authMode === 'register' ? "S'inscrire" : 'Se connecter';
  });
}
function signInWithGoogle() {
  auth.signInWithPopup(googleProvider)
    .then(function () { showToast('Bienvenue !'); closeAuthModal(); })
    .catch(function (e) { setAuthError(friendlyAuthError(e.code)); });
}

/* ── MODAL PROFIL ─────────────────────────────────────────── */
var profileTab = 'profile';

function openProfileModal() {
  if (!currentUser) { openAuthModal(); return; }
  profileTab = 'profile';
  document.getElementById('profileModal').classList.add('open');
  renderProfileContent();
}
function closeProfileModal() {
  document.getElementById('profileModal').classList.remove('open');
}

function renderProfileContent() {
  if (!currentUser) return;
  var box   = document.getElementById('profileBox');
  var photo = currentUser.photoURL;
  var name  = currentUser.displayName || 'Joueur';

  box.innerHTML =
    '<div class="prof-header">' +
      '<div class="prof-avatar-wrap">' +
        '<div class="prof-avatar">' +
          (photo
            ? '<img src="' + photo + '" alt="">'
            : '<span class="prof-avatar-init">' + name[0].toUpperCase() + '</span>') +
        '</div>' +
        '<label class="prof-avatar-edit" title="Changer la photo">📷' +
          '<input type="file" id="avatarInput" accept="image/*" style="display:none">' +
        '</label>' +
      '</div>' +
      '<div class="prof-name-area">' +
        '<div class="prof-name-row">' +
          '<input class="prof-name-input" id="profNameInput" type="text" value="' + name + '" maxlength="24">' +
          '<button class="prof-name-save" id="profNameSave" title="Enregistrer">✓</button>' +
        '</div>' +
        '<div class="prof-email">' + (currentUser.email || '') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="prof-tabs">' +
      '<button class="prof-tab' + (profileTab === 'profile'   ? ' active' : '') + '" data-tab="profile">Profil</button>' +
      '<button class="prof-tab' + (profileTab === 'favorites' ? ' active' : '') + '" data-tab="favorites">❤️ Favoris</button>' +
      '<button class="prof-tab' + (profileTab === 'ratings'   ? ' active' : '') + '" data-tab="ratings">⭐ Notes</button>' +
    '</div>' +
    '<div class="prof-body" id="profBody"></div>' +
    '<button class="prof-logout" id="profLogout">Se déconnecter</button>';

  document.querySelectorAll('.prof-tab').forEach(function (b) {
    b.addEventListener('click', function () {
      profileTab = b.dataset.tab;
      document.querySelectorAll('.prof-tab').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      renderProfileBody();
    });
  });
  document.getElementById('profNameSave').addEventListener('click', saveDisplayName);
  document.getElementById('profLogout').addEventListener('click', doSignOut);
  document.getElementById('avatarInput').addEventListener('change', uploadAvatar);
  renderProfileBody();
}

function renderProfileBody() {
  var body = document.getElementById('profBody');
  if (!body) return;

  if (profileTab === 'profile') {
    body.innerHTML =
      '<div class="prof-stats">' +
        '<div class="prof-stat"><div class="ps-val">' + userFavorites.size + '</div><div class="ps-lbl">Favoris</div></div>' +
        '<div class="prof-stat"><div class="ps-val">' + Object.keys(userRatings).length + '</div><div class="ps-lbl">Jeux notés</div></div>' +
      '</div>';

  } else if (profileTab === 'favorites') {
    var favGames = GAMES.filter(function (g) { return userFavorites.has(slugify(g.title)); });
    if (!favGames.length) {
      body.innerHTML = '<div class="prof-empty">Aucun favori pour l\'instant 💔</div>';
      return;
    }
    body.innerHTML = '<div class="prof-game-list">' + favGames.map(function (g) {
      return '<div class="prof-game-item" data-title="' + g.title + '">' +
        '<div class="pgi-cover" style="background:' + (g.color || '#111') + '">' +
          (g.img ? '<img src="' + g.img + '" alt="">' : (g.fallback || '🎮')) +
        '</div>' +
        '<div class="pgi-title">' + g.title + '</div>' +
        '<button class="pgi-rm" data-title="' + g.title + '">✕</button>' +
      '</div>';
    }).join('') + '</div>';

    body.querySelectorAll('.pgi-rm').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var g = GAMES.find(function (g) { return g.title === btn.dataset.title; });
        if (g) toggleFavorite(g).then(function () { return loadUserData(); }).then(renderProfileBody);
      });
    });
    body.querySelectorAll('.prof-game-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var g = GAMES.find(function (g) { return g.title === item.dataset.title; });
        if (g) { closeProfileModal(); openGameModal(g); }
      });
    });

  } else if (profileTab === 'ratings') {
    var ratedGames = GAMES.filter(function (g) { return userRatings[slugify(g.title)] !== undefined; });
    if (!ratedGames.length) {
      body.innerHTML = '<div class="prof-empty">Tu n\'as pas encore noté de jeux ⭐</div>';
      return;
    }
    body.innerHTML = '<div class="prof-game-list">' + ratedGames.map(function (g) {
      var rating = userRatings[slugify(g.title)] || 0;
      return '<div class="prof-game-item" data-title="' + g.title + '">' +
        '<div class="pgi-cover" style="background:' + (g.color || '#111') + '">' +
          (g.img ? '<img src="' + g.img + '" alt="">' : (g.fallback || '🎮')) +
        '</div>' +
        '<div class="pgi-title">' + g.title + '</div>' +
        '<div class="pgi-stars">★'.repeat(rating) + '☆'.repeat(5 - rating) + '</div>' +
      '</div>';
    }).join('') + '</div>';

    body.querySelectorAll('.prof-game-item').forEach(function (item) {
      item.addEventListener('click', function () {
        var g = GAMES.find(function (g) { return g.title === item.dataset.title; });
        if (g) { closeProfileModal(); openGameModal(g); }
      });
    });
  }
}

function saveDisplayName() {
  var input = document.getElementById('profNameInput');
  var name  = input.value.trim();
  if (!name || name === currentUser.displayName) return;
  currentUser.updateProfile({ displayName: name })
    .then(function () { return db.collection('users').doc(currentUser.uid).update({ displayName: name }); })
    .then(function () { renderUserBtn(); showToast('Pseudo mis à jour ✓'); });
}

function uploadAvatar(e) {
  var file = e.target.files[0];
  if (!file) return;
  showToast('Upload en cours...');
  var ref = storage.ref('avatars/' + currentUser.uid);
  ref.put(file)
    .then(function () { return ref.getDownloadURL(); })
    .then(function (url) {
      return currentUser.updateProfile({ photoURL: url })
        .then(function () {
          return db.collection('users').doc(currentUser.uid).update({ photoURL: url });
        })
        .then(function () { renderUserBtn(); renderProfileContent(); showToast('Photo mise à jour ✓'); });
    })
    .catch(function (e) { console.error('Upload error:', e); showToast('Erreur upload : ' + (e.message || e.code), 'err'); });
}

function doSignOut() {
  auth.signOut().then(function () { closeProfileModal(); showToast('À bientôt !'); });
}

/* ── FAVORIS ──────────────────────────────────────────────── */
function toggleFavorite(g) {
  if (!currentUser) { openAuthModal(); return Promise.resolve(); }
  var gameId  = slugify(g.title);
  var docId   = currentUser.uid + '_' + gameId;
  var docRef  = db.collection('userFavorites').doc(docId);
  var statRef = db.collection('gameStats').doc(gameId);
  var inc     = firebase.firestore.FieldValue.increment;

  if (userFavorites.has(gameId)) {
    return docRef.delete()
      .then(function () { return statRef.set({ favoriteCount: inc(-1) }, { merge: true }); })
      .then(function () { userFavorites.delete(gameId); showToast('Retiré des favoris'); refreshGameModal(g); });
  } else {
    return docRef.set({ uid: currentUser.uid, gameId: gameId, addedAt: firebase.firestore.FieldValue.serverTimestamp() })
      .then(function () { return statRef.set({ favoriteCount: inc(1) }, { merge: true }); })
      .then(function () { userFavorites.add(gameId); showToast('❤️ Ajouté aux favoris !'); refreshGameModal(g); });
  }
}

/* ── NOTATION ─────────────────────────────────────────────── */
function rateGame(g, rating) {
  if (!currentUser) { openAuthModal(); return; }
  var gameId  = slugify(g.title);
  var docId   = currentUser.uid + '_' + gameId;
  var prev    = userRatings[gameId] || 0;
  var statRef = db.collection('gameStats').doc(gameId);
  var inc     = firebase.firestore.FieldValue.increment;
  var batch   = db.batch();

  batch.set(db.collection('userRatings').doc(docId), {
    uid: currentUser.uid, gameId: gameId, rating: rating,
    ratedAt: firebase.firestore.FieldValue.serverTimestamp(),
  });
  if (prev === 0) {
    batch.set(statRef, { ratingSum: inc(rating), ratingCount: inc(1) }, { merge: true });
  } else {
    batch.set(statRef, { ratingSum: inc(rating - prev) }, { merge: true });
  }
  batch.commit().then(function () {
    userRatings[gameId] = rating;
    showToast('⭐ Note ' + rating + '/5 enregistrée !');
    refreshGameModal(g);
  });
}

/* ── SECTION COMMUNAUTÉ (modal jeu) ─────────────────────── */
function refreshGameModal(g) {
  var el = document.getElementById('gmCommunity');
  if (!el) return;
  var gameId = slugify(g.title);

  db.collection('gameStats').doc(gameId).get().then(function (doc) {
    var stats    = doc.exists ? doc.data() : {};
    var favCount = stats.favoriteCount || 0;
    var ratCount = stats.ratingCount   || 0;
    var ratAvg   = ratCount > 0 ? stats.ratingSum / ratCount : null;
    var isFav    = userFavorites.has(gameId);
    var myRating = userRatings[gameId] || 0;

    var starsHtml = [1, 2, 3, 4, 5].map(function (n) {
      return '<span class="gm-star' + (n <= myRating ? ' active' : '') + '" data-val="' + n + '">★</span>';
    }).join('');

    var avgHtml = ratAvg !== null
      ? '<span class="gm-avg">⭐ ' + ratAvg.toFixed(1) + '<span class="gm-avg-sub"> / ' + ratCount + ' vote' + (ratCount > 1 ? 's' : '') + '</span></span>'
      : '<span class="gm-avg-none">Pas encore noté</span>';

    var loginHint = currentUser
      ? ''
      : '<div class="gm-login-hint" id="gmLoginHint">Connecte-toi pour noter et mettre en favori</div>';

    el.innerHTML =
      '<div class="gm-community-row">' +
        '<button class="gm-fav-btn' + (isFav ? ' active' : '') + '" id="gmFavBtn">' +
          (isFav ? '❤️ Favori' : '🤍 Ajouter aux favoris') +
          (favCount > 0 ? '<span class="gm-fav-count">' + favCount + '</span>' : '') +
        '</button>' +
      '</div>' +
      '<div class="gm-rating-row">' +
        '<span class="gm-rating-label">Ta note :</span>' +
        '<div class="gm-stars" id="gmStars">' + starsHtml + '</div>' +
        avgHtml +
      '</div>' +
      loginHint;

    var favBtn = document.getElementById('gmFavBtn');
    if (favBtn) favBtn.addEventListener('click', function () { toggleFavorite(g); });

    var starsEl = document.getElementById('gmStars');
    if (starsEl) {
      starsEl.querySelectorAll('.gm-star').forEach(function (star) {
        star.addEventListener('click', function () { rateGame(g, parseInt(star.dataset.val)); });
        star.addEventListener('mouseenter', function () {
          var val = parseInt(star.dataset.val);
          starsEl.querySelectorAll('.gm-star').forEach(function (s, i) {
            s.classList.toggle('hover', i < val);
          });
        });
      });
      starsEl.addEventListener('mouseleave', function () {
        starsEl.querySelectorAll('.gm-star').forEach(function (s) { s.classList.remove('hover'); });
      });
    }

    var hint = document.getElementById('gmLoginHint');
    if (hint) hint.addEventListener('click', openAuthModal);
  });
}

/* ── CLASSEMENT ───────────────────────────────────────────── */
function openLeaderboard() {
  document.getElementById('leaderboardModal').classList.add('open');
  var body = document.getElementById('leaderboardBody');
  body.innerHTML = '<div class="lb-loading">Chargement...</div>';

  db.collection('gameStats').get().then(function (snap) {
    var stats = {};
    snap.forEach(function (d) { stats[d.id] = d.data(); });

    var sorted = GAMES.map(function (g) {
      var id  = slugify(g.title);
      var s   = stats[id] || {};
      var avg = s.ratingCount > 0 ? s.ratingSum / s.ratingCount : 0;
      return { g: g, avg: avg, favCount: s.favoriteCount || 0, ratingCount: s.ratingCount || 0 };
    }).sort(function (a, b) { return b.avg - a.avg || b.favCount - a.favCount; });

    body.innerHTML = sorted.map(function (item, i) {
      var g      = item.g;
      var medal  = ['🥇', '🥈', '🥉'][i] || ('#' + (i + 1));
      var avgStr = item.ratingCount > 0 ? item.avg.toFixed(1) : '—';
      return '<div class="lb-row" data-title="' + g.title + '">' +
        '<div class="lb-rank">' + medal + '</div>' +
        '<div class="lb-cover" style="background:' + (g.color || '#111') + '">' +
          (g.img ? '<img src="' + g.img + '" alt="">' : (g.fallback || '🎮')) +
        '</div>' +
        '<div class="lb-info">' +
          '<div class="lb-title">' + g.title + '</div>' +
          '<div class="lb-meta">⭐ ' + avgStr + ' &nbsp;·&nbsp; ❤️ ' + item.favCount + '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    body.querySelectorAll('.lb-row').forEach(function (row) {
      row.addEventListener('click', function () {
        closeLeaderboard();
        var g = GAMES.find(function (g) { return g.title === row.dataset.title; });
        if (g) openGameModal(g);
      });
    });
  });
}
function closeLeaderboard() {
  document.getElementById('leaderboardModal').classList.remove('open');
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {
  var userBtn = document.getElementById('userBtn');
  if (userBtn) userBtn.addEventListener('click', function () {
    if (currentUser) openProfileModal(); else openAuthModal();
  });

  var el;
  if ((el = document.getElementById('authTabLogin')))    el.addEventListener('click', function () { switchAuthMode('login'); });
  if ((el = document.getElementById('authTabRegister'))) el.addEventListener('click', function () { switchAuthMode('register'); });
  if ((el = document.getElementById('authSubmitBtn')))   el.addEventListener('click', submitAuth);
  if ((el = document.getElementById('authGoogleBtn')))   el.addEventListener('click', signInWithGoogle);
  if ((el = document.getElementById('closeAuth')))       el.addEventListener('click', closeAuthModal);
  if ((el = document.getElementById('authModal')))       el.addEventListener('click', function (e) { if (e.target === el) closeAuthModal(); });

  if ((el = document.getElementById('closeProfile')))    el.addEventListener('click', closeProfileModal);
  if ((el = document.getElementById('profileModal')))    el.addEventListener('click', function (e) { if (e.target === el) closeProfileModal(); });

  if ((el = document.getElementById('leaderboardBtn')))  el.addEventListener('click', openLeaderboard);
  if ((el = document.getElementById('closeLeaderboard')))el.addEventListener('click', closeLeaderboard);
  if ((el = document.getElementById('leaderboardModal')))el.addEventListener('click', function (e) { if (e.target === el) closeLeaderboard(); });

  ['authEmail', 'authPass', 'authName'].forEach(function (id) {
    var inp = document.getElementById(id);
    if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submitAuth(); });
  });
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeAuthModal(); closeProfileModal(); closeLeaderboard(); }
});
