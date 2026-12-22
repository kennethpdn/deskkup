/* =========================================================
   Deskkup — Refonte « L'atelier solaire » · interactions
   Quiz 4 questions (solo / équipe) · Configurateur · Panier
   ========================================================= */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WA_NUMBER = '2290198272189';
  const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  const fmt = (n) => `${n.toLocaleString('fr-FR').replace(/[\u202F\u00A0]/g, ' ')} F`;
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 3200);
  }

  /* ---------- Catalogue ---------- */
  /* 12 finitions = les 12 bureaux du catalogue Deskkup (plateau × couleur de piétement) */
  const FINISHES = {
    'teck-black': { label: 'Teck & Noir', base: 160000, image: 'assets/products/desk-teck-black.png', sub: 'Bois massif · piétement noir' },
    'teck-white': { label: 'Teck & Blanc', base: 160000, image: 'assets/products/desk-teck-white.png', sub: 'Bois massif · piétement blanc' },
    'melina-black': { label: 'Mélina & Noir', base: 150000, image: 'assets/products/desk-melina-black.png', sub: 'Bois massif · piétement noir' },
    'melina-white': { label: 'Mélina & Blanc', base: 150000, image: 'assets/products/desk-melina-white.png', sub: 'Bois massif · piétement blanc' },
    'hdf-noir-black': { label: 'HDF Noir & Noir', base: 130000, image: 'assets/products/desk-hdf-noir-black.png', sub: 'Noir mat · piétement noir' },
    'hdf-noir-white': { label: 'HDF Noir & Blanc', base: 130000, image: 'assets/products/desk-hdf-noir-white.png', sub: 'Noir mat · piétement blanc' },
    'hdf-blanc-black': { label: 'HDF Blanc & Noir', base: 130000, image: 'assets/products/desk-hdf-blanc-black.png', sub: 'Blanc mat · piétement noir' },
    'hdf-blanc-white': { label: 'HDF Blanc & Blanc', base: 130000, image: 'assets/products/desk-hdf-blanc-white.png', sub: 'Blanc mat · piétement blanc' },
    'hdf-clair-black': { label: 'HDF Clair & Noir', base: 130000, image: 'assets/products/desk-hdf-clair-black.png', sub: 'Beige crème · piétement noir' },
    'hdf-clair-white': { label: 'HDF Clair & Blanc', base: 130000, image: 'assets/products/desk-hdf-clair-white.png', sub: 'Beige crème · piétement blanc' },
    'hdf-marron-black': { label: 'HDF Marron & Noir', base: 130000, image: 'assets/products/desk-hdf-marron-black.png', sub: 'Chocolat · piétement noir' },
    'hdf-marron-white': { label: 'HDF Marron & Blanc', base: 130000, image: 'assets/products/desk-hdf-marron-white.png', sub: 'Chocolat · piétement blanc' },
  };
  const DIMS = {
    '120': { label: '120 × 60 cm', short: '120 × 60', extra: 0 },
    '160': { label: '160 × 70 cm', short: '160 × 70', extra: 15000 },
  };
  const ADDONS = {
    monitor: { title: 'Moniteur incurvé 34″ VA', short: 'Moniteur incurvé 34″', meta: '34″ 3440×1440 · dalle VA 144 Hz · sur commande', price: 200000, image: 'assets/products/monitor-34.png', status: 'Sur commande', group: 'monitor' },
    'monitor-hp': { title: 'Moniteur incurvé 34″ VA + haut-parleurs', short: 'Moniteur 34″ + haut-parleurs', meta: '34″ 3440×1440 · dalle VA 144 Hz · audio intégré · bientôt', price: 210000, image: 'assets/products/monitor-34-hp.png', status: 'Bientôt', group: 'monitor' },
    lamp: { title: 'Lampadaire Tripode', short: 'Lampadaire Tripode', meta: 'Trépied bois foncé · abat-jour crème · sur commande', price: 45000, image: 'assets/products/tripod-lamp.png', status: 'Sur commande' },
    'lx87-green': { title: 'Clavier mécanique LX87 – Forest Green', short: 'Clavier LX87 Forest Green', meta: '87 touches · switches HIFI silencieux · en stock', price: 35000, image: 'assets/products/keyboard-lx87-green.png', status: 'Disponible' },
    'lx87-white': { title: 'Clavier mécanique LX87 – Cheese White', short: 'Clavier LX87 Cheese White', meta: '87 touches · PBT Cheese White · en stock', price: 35000, image: 'assets/products/keyboard-lx87-white.png', status: 'Disponible' },
    lx106: { title: 'Clavier mécanique LX106 – Noir', short: 'Clavier LX106 Noir', meta: '106 touches · batterie 8 000 mAh · en stock', price: 40000, image: 'assets/products/keyboard-lx106-black.png', status: 'Disponible' },
    'lx106-white': { title: 'Clavier mécanique LX106 – Blanc', short: 'Clavier LX106 Blanc', meta: '106 touches · touches PBT bicolores · en stock', price: 40000, image: 'assets/products/keyboard-lx106-white.png', status: 'Disponible' },
    headset: { title: 'Casque sans fil LDON R5', short: 'Casque LDON R5', meta: 'Audio 40 mm · micro détachable · en stock', price: 30000, image: 'assets/products/headset-ldon-r5.png', status: 'Disponible' },
    deskpad: { title: 'Tapis de bureau Desk Pad', short: 'Tapis de bureau Desk Pad', meta: 'Grand format · glisse fluide · en stock', price: 7000, image: 'assets/products/desk-pad.png', status: 'Disponible' },
    caisson: { title: 'Caisson 3 tiroirs', short: 'Caisson 3 tiroirs', meta: 'Sur roulettes · serrure centralisée · sur commande', price: 40000, image: 'assets/products/caisson.png', status: 'Sur commande' },
  };
  Object.entries(ADDONS).forEach(([id, addon]) => { addon.id = id; });

  /* =========================================================
     RÉVÉLATION AU SCROLL
     ========================================================= */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-inview'));
  }

  /* =========================================================
     HEADER + MENU MOBILE
     ========================================================= */
  const header = $('#site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');

  function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
    $$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  }

  /* =========================================================
     QUIZ — 4 QUESTIONS, 2 BRANCHES
     ========================================================= */
  const Q_PROFILE = {
    key: 'profile',
    title: 'Vous équipez…',
    sub: 'Pour savoir si on parle d’un poste ou de tout un espace.',
    options: [
      { value: 'solo', title: 'Moi seul', sub: 'Mon poste à la maison, en freelance ou au bureau' },
      { value: 'team', title: 'Mon équipe (2–10)', sub: 'Quelques postes à équiper ou à remplacer', branch: 'team' },
      { value: 'open', title: 'Open space (10+)', sub: 'Un plateau, un étage, plusieurs espaces', branch: 'team' },
    ],
  };

  const SOLO_QUESTIONS = [
    {
      key: 'usage',
      title: 'Vous travaillez surtout…',
      sub: 'Ce que votre bureau doit vraiment porter, au quotidien.',
      options: [
        { value: 'ecom', title: 'Avec des clients et des commandes', sub: 'Boutique en ligne, messages, colis, tableurs' },
        { value: 'digital', title: 'Devant plusieurs écrans', sub: 'Code, design, montage, données — trois fenêtres ouvertes' },
        { value: 'creator', title: 'Avec l’image, le son, la caméra', sub: 'Contenu, création, studio maison' },
        { value: 'bureau', title: 'Sur des projets et des dossiers', sub: 'Conseil, gestion, études, écriture, administratif' },
      ],
    },
    {
      key: 'current',
      title: 'Aujourd’hui, votre bureau, c’est…',
      sub: 'On adapte le format à ce que vous avez déjà.',
      options: [
        { value: 'starter', title: 'Une table ou un bureau partagé', sub: 'Pas encore un vrai poste à moi' },
        { value: 'classic', title: 'Un bureau classique, à hauteur fixe', sub: 'Il fait le travail, mais il ne bouge pas' },
        { value: 'motorized', title: 'Déjà un assis-debout', sub: 'Je cherche à fiabiliser ou à changer de matière' },
      ],
    },
    {
      key: 'priority',
      title: 'Votre priorité pour ce poste ?',
      sub: 'Le curseur qui départage tout le reste.',
      options: [
        { value: 'price', title: 'Le prix juste pour commencer', sub: 'L’essentiel : moteur fiable 70 kg, garantie 12 mois' },
        { value: 'wood', title: 'La chaleur du bois massif', sub: 'Teck ou Mélina, veinage unique, fini à la main' },
        { value: 'power', title: 'De la marge pour tout installer', sub: 'Grand plateau 160 × 70, plusieurs écrans, support écran inclus' },
      ],
    },
  ];

  const TEAM_QUESTIONS = [
    {
      key: 'teamContext',
      title: 'Votre équipe travaille surtout…',
      sub: 'Le lieu et l’usage guident l’aménagement.',
      options: [
        { value: 'open', title: 'Dans un open space à réaménager', sub: 'Plateau ouvert, plusieurs îlots de travail' },
        { value: 'closed', title: 'Dans des bureaux fermés', sub: 'Postes dédiés, 2 à 10 personnes' },
        { value: 'studio', title: 'Dans un studio ou une équipe digitale', sub: 'Création, e-commerce, tech — postes évolutifs' },
      ],
    },
    {
      key: 'teamSize',
      title: 'Combien de postes, à vue de nez ?',
      sub: 'Un ordre de grandeur suffit pour cadrer la proposition.',
      options: [
        { value: '2–4', title: '2 à 4 postes', sub: 'Un petit bureau ou une équipe resserrée' },
        { value: '5–10', title: '5 à 10 postes', sub: 'Un plateau ou plusieurs bureaux à équiper' },
        { value: '10+', title: '10 postes et plus', sub: 'Open space, étage ou plusieurs espaces' },
      ],
    },
    {
      key: 'teamPriority',
      title: 'Votre priorité pour ce projet ?',
      sub: 'On construit la proposition autour de ce point.',
      options: [
        { value: 'price', title: 'Le budget par poste', sub: 'Équiper juste, sans sacrifier le moteur et la garantie' },
        { value: 'wood', title: 'La chaleur du bois massif', sub: 'Teck ou Mélina pour tous les postes' },
        { value: 'global', title: 'Un espace complet, clés en main', sub: 'Bureaux, circulation, câbles, écrans : on pense l’ensemble' },
      ],
    },
  ];

  const USAGE_COPY = {
    ecom: { short: 'e-commerce', line: 'de la place pour le laptop, les colis, les cahiers et le téléphone qui n’arrête pas.' },
    digital: { short: 'digital', line: 'assez de recul pour deux ou trois écrans, clavier et souris compris.' },
    creator: { short: 'création de contenu', line: 'un plateau stable pour le micro, la caméra et le carnet — et de quoi se lever entre deux prises.' },
    bureau: { short: 'travail de bureau', line: 'un vrai poste à vous, pour les dossiers, les appels et les journées qui s’allongent.' },
  };

  const MATERIAL_LINE = {
    'hdf-noir-black': 'HDF Noir & Noir : finition mate, piètement acier noir — sobre et facile à accorder.',
    'teck-black': 'Teck & Noir : bois massif, veinage unique, piètement acier noir — il se patine avec le temps.',
    'melina-black': 'Mélina & Noir : bois local teinté miel, piètement acier noir — chaleureux et robuste.',
  };

  const TEAM_CTX = {
    open: {
      label: 'Open space',
      headline: 'Un open space pour',
      lede: 'Pour un plateau à réaménager, on pense les îlots, la circulation, les câbles et les écrans avant de choisir les bureaux.',
      img: 'assets/photos/quiz-team.webp',
      alt: 'Équipe de quatre personnes travaillant ensemble dans un open space lumineux',
    },
    closed: {
      label: 'Bureaux fermés',
      headline: 'Des bureaux pour',
      lede: 'Pour une équipe de 2 à 10 personnes, chaque poste est équipé au même niveau de confort, livré et installé.',
      img: 'assets/photos/team-wide.webp',
      alt: 'Équipe travaillant à ses bureaux dans un espace lumineux',
    },
    studio: {
      label: 'Studio / équipe digitale',
      headline: 'Un studio pour',
      lede: 'Pour une équipe création, e-commerce ou tech, on compose des postes évolutifs, prêts pour les écrans et les rythmes qui changent.',
      img: 'assets/photos/quiz-team.webp',
      alt: 'Équipe digitale réunie autour d’une table de travail',
    },
  };

  const SIZE_COPY = {
    '2–4': { text: '2 à 4 postes', min: 2 },
    '5–10': { text: '5 à 10 postes', min: 5 },
    '10+': { text: '10 postes et plus', min: 10 },
  };

  const TEAM_PRIORITY = {
    price: {
      label: 'Budget par poste',
      line: 'Bureaux recommandés : gamme HDF (Noir, Blanc, Clair ou Marron, piétement noir ou blanc) — dès 130 000 F par poste en 120 × 60 cm.',
      strong: (min) => `Dès ${fmt(min * 130000)}`,
      note: (min) => `${min} postes × 130 000 F (HDF Noir & Noir 120 × 60)`,
    },
    wood: {
      label: 'Bois massif local',
      line: 'Bureaux recommandés : Teck ou Mélina massif — dès 150 000 F par poste, veinage unique.',
      strong: (min) => `Dès ${fmt(min * 150000)}`,
      note: (min) => `${min} postes × 150 000 F (Mélina 120 × 60)`,
    },
    global: {
      label: 'Espace complet, clés en main',
      line: 'Bureaux et aménagement : gamme HDF, Teck ou Mélina selon les zones, câbles et circulation pensée par notre équipe.',
      strong: () => 'Sur devis',
      note: () => 'Tarif volume, aménagement et installation inclus dans la proposition',
    },
  };

  const quizState = { step: 0, branch: null, answers: {}, locked: false };

  const quizLayout = $('#quiz-layout');
  const quizStage = $('#quiz-stage');
  const quizResultWrap = $('#quiz-result-wrap');
  const quizCount = $('#quiz-count');
  const quizBar = $('#quiz-bar');
  const quizBack = $('#quiz-back');
  const quizVisualImg = $('#quiz-visual-img');
  const quizVisualTag = $('#quiz-visual-tag');

  if (quizStage) quizStage.tabIndex = -1;
  if (quizResultWrap) quizResultWrap.tabIndex = -1;

  function questions() {
    return [Q_PROFILE, ...(quizState.branch === 'team' ? TEAM_QUESTIONS : SOLO_QUESTIONS)];
  }

  function setQuizVisual(branch, profileValue) {
    if (!quizVisualImg) return;
    if (branch === 'team') {
      quizVisualImg.src = 'assets/photos/quiz-team.webp';
      quizVisualImg.alt = 'Équipe de quatre personnes travaillant ensemble dans un open space lumineux';
      quizVisualTag.textContent = profileValue === 'open' ? 'Pour mon équipe · open space' : 'Pour mon équipe · 2–10 postes';
    } else {
      quizVisualImg.src = 'assets/photos/quiz-solo.webp';
      quizVisualImg.alt = 'Créative travaillant sur tablette et ordinateur dans un intérieur lumineux';
      quizVisualTag.textContent = 'Pour moi · 1 poste';
    }
  }

  function renderQuestion(moveFocus = false) {
    const q = questions()[quizState.step];
    if (!q) return;

    quizCount.textContent = `Question 0${quizState.step + 1} / 04`;
    quizBar.style.width = `${((quizState.step + 1) / 4) * 100}%`;
    quizBack.hidden = quizState.step === 0;

    quizStage.innerHTML = `
      <h3 class="quiz-question" id="quiz-q-title">${q.title}</h3>
      <p class="quiz-sub">${q.sub || ''}</p>
      <div class="quiz-options" role="group" aria-labelledby="quiz-q-title">
        ${q.options.map((o, i) => `
          <button class="quiz-option" type="button" data-value="${o.value}">
            <span class="quiz-option-key" aria-hidden="true">${String.fromCharCode(65 + i)}</span>
            <span class="quiz-option-copy"><strong>${o.title}</strong><small>${o.sub || ''}</small></span>
            <span class="quiz-option-arrow" aria-hidden="true">${ARROW}</span>
          </button>`).join('')}
      </div>`;

    $$('.quiz-option', quizStage).forEach((btn) => {
      btn.addEventListener('click', () => choose(btn.dataset.value, btn));
    });

    if (moveFocus) quizStage.focus({ preventScroll: true });
  }

  function choose(value, btn) {
    if (quizState.locked) return;
    const q = questions()[quizState.step];
    if (!q) return;
    const opt = q.options.find((o) => o.value === value);
    if (!opt) return;

    quizState.locked = true;
    quizState.answers[q.key] = value;

    $$('.quiz-option', quizStage).forEach((b) => {
      b.disabled = true;
      b.classList.toggle('is-selected', b === btn);
    });

    if (quizState.step === 0) {
      quizState.branch = opt.branch === 'team' ? 'team' : 'solo';
      setQuizVisual(quizState.branch, opt.value);
    }

    window.setTimeout(() => {
      quizState.locked = false;
      if (quizState.step < 3) {
        quizState.step += 1;
        renderQuestion(true);
      } else {
        renderResult();
      }
    }, reduceMotion ? 60 : 280);
  }

  function soloResultHTML() {
    const a = quizState.answers;
    const usage = USAGE_COPY[a.usage] || USAGE_COPY.bureau;
    const dim = a.current === 'starter' ? '120' : '160';
    let finish = 'hdf-noir-black';
    if (a.priority === 'wood') finish = 'teck-black';
    if (a.priority === 'power') finish = 'melina-black';

    const f = FINISHES[finish];
    const d = DIMS[dim];
    const price = f.base + d.extra;

    const point1 = dim === '160'
      ? `<strong>${d.label}</strong>, support écran inclus : ${usage.line}`
      : `<strong>${d.label}</strong>, format compact : ${usage.line}`;
    const point2 = 'Monomoteur 70 kg : de 72 cm assis à 120 cm debout, garantie moteur 12 mois.';
    const point3 = MATERIAL_LINE[finish];

    let advice;
    if (dim === '120' && a.priority === 'price') {
      advice = 'Envie de plus de place ? L’option 160 × 70 cm est à +15 000 F dans le configurateur. Toutes les finitions HDF (Blanc, Clair, Marron, piétement noir ou blanc) sont au même prix. Vous pouvez aussi y ajouter écran incurvé 34″, clavier mécanique, lampadaire, tapis ou caisson.';
    } else if (dim === '160' && a.priority === 'price') {
      advice = 'Budget plus serré ? Le HDF Noir & Noir 120 × 60 démarre à 130 000 F. Toutes les finitions HDF (Blanc, Clair, Marron, piétement noir ou blanc) sont au même prix — et le setup (écran, clavier, lumière, rangement) s’ajoute dans le configurateur.';
    } else {
      advice = 'Dans le configurateur, changez de finition, passez en 160 × 70 cm (+15 000 F), réglez la hauteur — et ajoutez écran incurvé 34″, clavier mécanique, lampadaire, tapis ou caisson.';
    }

    const message = `Bonjour Deskkup, le quiz de votre site me conseille le ${f.label} en ${d.label} (${fmt(price)}). Je voudrais en savoir plus et connaître le délai.`;

    return `
      <div class="quiz-result">
        <div class="quiz-result-main">
          <p class="quiz-result-kicker">Votre recommandation · Poste solo</p>
          <h3 class="quiz-result-title">Votre poste : <em>${f.label}</em>, ${d.label}.</h3>
          <p class="quiz-result-lede">Un bureau pensé pour votre usage, réglable de 72 à 120 cm, livré et installé à Cotonou.</p>
          <ul class="quiz-result-points">
            <li>${point1}</li>
            <li>${point2}</li>
            <li>${point3}</li>
            <li>${advice}</li>
          </ul>
          <p class="quiz-result-price">
            <strong>${fmt(price)}</strong>
            <span>Livré et installé à Cotonou · garantie moteur 12 mois</span>
          </p>
          <div class="quiz-result-actions">
            <button class="btn btn--ink" type="button" data-result-action="preset" data-finish="${finish}" data-dim="${dim}">
              Voir dans le configurateur ${ARROW}
            </button>
            <a class="btn btn--ghost" href="${waLink(message)}" target="_blank" rel="noopener">Recevoir ce conseil sur WhatsApp</a>
            <button class="link-btn" type="button" data-result-action="restart">Recommencer le quiz</button>
          </div>
        </div>
        <figure class="quiz-result-media">
          <img src="${f.image}" alt="Bureau assis-debout ${f.label}" width="600" height="600">
          <figcaption>Aperçu indicatif · ${f.label}, ${d.label}</figcaption>
        </figure>
      </div>`;
  }

  function teamResultHTML() {
    const a = quizState.answers;
    const ctx = TEAM_CTX[a.teamContext] || TEAM_CTX.closed;
    const size = SIZE_COPY[a.teamSize] || SIZE_COPY['2–4'];
    const prio = TEAM_PRIORITY[a.teamPriority] || TEAM_PRIORITY.price;

    const contextSentence = `Projet ${ctx.label} pour ${size.text} — priorité : ${prio.label}. Bureaux et setup complet (écrans, claviers, éclairage, rangement) à chiffrer.`;
    const message = `Bonjour Deskkup, le quiz de votre site m’oriente vers un projet ${ctx.label} (${size.text}), priorité ${prio.label}. Je voudrais une proposition chiffrée.`;

    return `
      <div class="quiz-result">
        <div class="quiz-result-main">
          <p class="quiz-result-kicker">Votre projet · Équipe</p>
          <h3 class="quiz-result-title">${ctx.headline} <em>${size.text}</em>.</h3>
          <p class="quiz-result-lede">${ctx.lede}</p>
          <ul class="quiz-result-points">
            <li>${prio.line}</li>
            <li>Livraison et installation sur site : montage inclus avec les bureaux complets.</li>
            <li>Fabrication sur mesure possible selon l’espace ; dimensions et finitions adaptées à votre plan.</li>
            <li>Setup complet possible dans la même proposition : écrans incurvés 34″, éclairage, claviers mécaniques, casque, tapis et caissons.</li>
            <li>Pas de paiement en ligne : proposition chiffrée, puis commande finalisée sur WhatsApp.</li>
          </ul>
          <p class="quiz-result-price">
            <strong>${prio.strong(size.min)}</strong>
            <span>${prio.note(size.min)}</span>
          </p>
          <div class="quiz-result-actions">
            <button class="btn btn--ink" type="button" data-result-action="team-lead" data-lead-context="${escAttr(contextSentence)}">
              Recevoir ma proposition ${ARROW}
            </button>
            <a class="btn btn--ghost" href="${waLink(message)}" target="_blank" rel="noopener">Continuer sur WhatsApp</a>
            <button class="link-btn" type="button" data-result-action="restart">Recommencer le quiz</button>
          </div>
        </div>
        <figure class="quiz-result-media">
          <img src="${ctx.img}" alt="${ctx.alt}" width="600" height="600">
          <figcaption>Visuel d’ambiance · ${ctx.label}</figcaption>
        </figure>
      </div>`;
  }

  function renderResult() {
    quizResultWrap.innerHTML = quizState.branch === 'team' ? teamResultHTML() : soloResultHTML();
    quizLayout.hidden = true;
    quizResultWrap.hidden = false;

    $$('[data-result-action]', quizResultWrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.resultAction;
        if (action === 'preset') {
          applyPreset(btn.dataset.finish, btn.dataset.dim);
          toast(`Configuration chargée : ${FINISHES[config.finish].label} · ${DIMS[config.dim].short} cm`);
          $('#configurateur').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        } else if (action === 'team-lead') {
          openLead(btn.dataset.leadContext);
        } else if (action === 'restart') {
          restartQuiz();
        }
      });
    });

    quizResultWrap.focus({ preventScroll: true });
    quizResultWrap.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function restartQuiz() {
    quizState.step = 0;
    quizState.branch = null;
    quizState.answers = {};
    quizState.locked = false;
    quizResultWrap.hidden = true;
    quizResultWrap.innerHTML = '';
    quizLayout.hidden = false;
    setQuizVisual('solo', 'solo');
    renderQuestion(true);
    quizLayout.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  if (quizStage) {
    quizBack.addEventListener('click', () => {
      if (quizState.step > 0 && !quizState.locked) {
        quizState.step -= 1;
        renderQuestion(true);
      }
    });
    renderQuestion();
  }

  /* =========================================================
     CONFIGURATEUR
     ========================================================= */
  const config = { finish: 'hdf-noir-black', dim: '120', height: 72, addons: new Set() };

  const configImage = $('#config-image');
  const previewReadout = $('#preview-readout');
  const previewCaption = $('#preview-caption');
  const rulerMarker = $('#ruler-marker');
  const configPrice = $('#config-price');
  const configNote = $('#config-note');
  const heightInput = $('#config-height');
  const heightValue = $('#config-height-value');
  const heightStateEl = $('#config-height-state');

  function heightLabel(h) {
    if (h <= 84) return 'Assis';
    if (h >= 106) return 'Debout';
    return 'En mouvement';
  }

  function updateHeightUI() {
    const h = config.height;
    const label = heightLabel(h);
    const pos = (h - 72) / (120 - 72);

    if (heightInput) heightInput.value = String(h);
    if (heightValue) heightValue.textContent = `${h} cm`;
    if (previewReadout) previewReadout.textContent = `${h} cm · ${label}`;
    if (heightStateEl) heightStateEl.textContent = `Position : ${label.toLowerCase()}, ${h} centimètres`;
    if (rulerMarker) rulerMarker.style.top = `${(86 - pos * 72).toFixed(1)}%`;
    if (heightInput) heightInput.setAttribute('aria-valuetext', `${h} centimètres, ${label.toLowerCase()}`);
  }

  function configPricing() {
    const f = FINISHES[config.finish];
    const d = DIMS[config.dim];
    const addonList = Array.from(config.addons).map((id) => ADDONS[id]).filter(Boolean);
    const deskPrice = f.base + d.extra;
    const addonTotal = addonList.reduce((sum, a) => sum + a.price, 0);
    return { f, d, addonList, deskPrice, addonTotal, total: deskPrice + addonTotal };
  }

  function updateConfig() {
    const { f, d, addonList, total } = configPricing();
    if (!f || !d) return;

    if (configImage) {
      configImage.src = f.image;
      configImage.alt = `Bureau assis-debout ${f.label}`;
    }
    if (previewCaption) previewCaption.textContent = `${f.label} · ${d.short} cm`;
    if (configPrice) configPrice.innerHTML = `${total.toLocaleString('fr-FR').replace(/[\u202F\u00A0]/g, ' ')} <small>F</small>`;
    if (configNote) {
      configNote.textContent = addonList.length
        ? `${f.label} · ${d.label} · + ${addonList.length} option${addonList.length > 1 ? 's' : ''}`
        : `${f.label} · ${d.label} · monomoteur 70 kg inclus`;
    }

    $$('.finish-option').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.finish === config.finish)));
    $$('.radio-card').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dim === config.dim)));
    $$('.addon-option').forEach((b) => b.setAttribute('aria-pressed', String(config.addons.has(b.dataset.addon))));

    updateHeightUI();
  }

  function applyPreset(finish, dim) {
    if (FINISHES[finish]) config.finish = finish;
    if (DIMS[String(dim)]) config.dim = String(dim);
    updateConfig();
  }

  $$('.finish-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      config.finish = btn.dataset.finish;
      updateConfig();
    });
  });
  $$('.radio-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      config.dim = btn.dataset.dim;
      updateConfig();
    });
  });
  $$('.addon-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const addon = ADDONS[btn.dataset.addon];
      if (!addon) return;
      if (config.addons.has(addon.id)) {
        config.addons.delete(addon.id);
      } else {
        if (addon.group) {
          Array.from(config.addons).forEach((id) => {
            if (ADDONS[id] && ADDONS[id].group === addon.group) config.addons.delete(id);
          });
        }
        config.addons.add(addon.id);
      }
      updateConfig();
    });
  });
  if (heightInput) {
    config.height = Number(heightInput.value) || 72;
    heightInput.addEventListener('input', () => {
      config.height = Number(heightInput.value);
      updateHeightUI();
    });
  }
  $$('[data-preset-finish]').forEach((a) => {
    a.addEventListener('click', () => {
      applyPreset(a.dataset.presetFinish, a.dataset.presetDim);
      toast(`Réglé sur ${FINISHES[config.finish].label} · ${DIMS[config.dim].short} cm`);
    });
  });
  updateConfig();

  /* ---------- Copier la configuration ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        ta.remove();
      }
    });
  }

  const copyConfigBtn = $('#copy-config');
  if (copyConfigBtn) {
    copyConfigBtn.addEventListener('click', () => {
      const { f, d, addonList, total } = configPricing();
      const addonsText = addonList.length
        ? ` Options setup : ${addonList.map((a) => `${a.title} (${fmt(a.price)})`).join(', ')}.`
        : '';
      const text = `Bonjour Deskkup, je suis intéressé(e) par : bureau ${f.label}, ${d.label}, hauteur ${config.height} cm (${heightLabel(config.height).toLowerCase()}).${addonsText} Total affiché : ${fmt(total)}.`;
      copyText(text)
        .then(() => toast('Configuration copiée — collez-la sur WhatsApp'))
        .catch(() => toast('Copie impossible sur ce navigateur'));
    });
  }

  /* =========================================================
     PANIER (DRAWER)
     ========================================================= */
  const CART_KEY = 'deskkup-cart-v1';
  let cart = [];
  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(saved)) cart = saved.filter((i) => i && typeof i.price === 'number' && typeof i.qty === 'number');
  } catch (err) { cart = []; }

  const drawer = $('#cart-drawer');
  const overlay = $('#drawer-overlay');
  const cartOpenBtn = $('#cart-open');
  const cartCloseBtn = $('#cart-close');
  const cartBody = $('#cart-body');
  const cartTitleCount = $('#cart-title-count');
  const cartTotalEl = $('#cart-total');
  const cartWa = $('#cart-wa');
  const cartCountBadge = $('#cart-count');
  const cartClearBtn = $('#cart-clear');

  let overlayTimer = null;

  function cartTotals() {
    return cart.reduce((acc, item) => {
      acc.count += item.qty;
      acc.total += item.qty * item.price;
      return acc;
    }, { count: 0, total: 0 });
  }

  function renderCart() {
    const { count, total } = cartTotals();

    if (cartCountBadge) {
      cartCountBadge.textContent = String(count);
      cartCountBadge.hidden = count === 0;
    }
    if (cartTitleCount) cartTitleCount.textContent = `(${count})`;
    if (cartTotalEl) cartTotalEl.textContent = fmt(total);

    if (cartBody) {
      if (!cart.length) {
        cartBody.innerHTML = '<p class="cart-empty">Votre panier est vide. Composez votre bureau et votre setup dans le configurateur, ou ajoutez un accessoire depuis l’écosystème.</p>';
      } else {
        cartBody.innerHTML = cart.map((item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="" width="66" height="66">
            <div class="cart-item-info">
              <strong>${item.title}</strong>
              <small>${item.meta}</small>
              <span class="cart-qty">
                <button type="button" data-cart-action="dec" data-id="${item.id}" aria-label="Retirer un exemplaire de ${item.title}">−</button>
                <span aria-label="Quantité">${item.qty}</span>
                <button type="button" data-cart-action="inc" data-id="${item.id}" aria-label="Ajouter un exemplaire de ${item.title}">+</button>
              </span>
            </div>
            <div class="cart-item-side">
              <span class="cart-item-price">${fmt(item.price * item.qty)}</span>
              <button class="cart-remove" type="button" data-cart-action="remove" data-id="${item.id}">Retirer</button>
            </div>
          </div>`).join('');
      }
    }

    if (cartWa) {
      if (cart.length) {
        const lines = cart.map((i) => `• ${i.qty} × ${i.title} — ${i.meta} (${fmt(i.price * i.qty)})`).join('\n');
        cartWa.href = waLink(`Bonjour Deskkup, je souhaite commander :\n${lines}\n\nTotal affiché : ${fmt(total)}.\nMerci de me confirmer le délai, la livraison et le paiement.`);
      } else {
        cartWa.href = waLink('Bonjour Deskkup, j’ai une question sur vos bureaux assis-debout.');
      }
    }
  }

  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) { /* stockage indisponible */ }
    renderCart();
  }

  function openCart() {
    if (!drawer) return;
    window.clearTimeout(overlayTimer);
    renderCart();
    overlay.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    window.requestAnimationFrame(() => overlay.classList.add('is-open'));
    document.body.classList.add('no-scroll');
    if (cartCloseBtn) cartCloseBtn.focus({ preventScroll: true });
  }

  function closeCart(returnFocus = true) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    overlayTimer = window.setTimeout(() => { overlay.hidden = true; }, 380);
    if (returnFocus && cartOpenBtn) cartOpenBtn.focus({ preventScroll: true });
  }

  function pushCartItem(item) {
    const existing = cart.find((i) => i.id === item.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...item, qty: 1 });
  }

  function addonCartItem(addon) {
    return { id: addon.id, title: addon.title, meta: addon.meta, price: addon.price, image: addon.image };
  }

  function addCurrentToCart() {
    const { f, d, addonList } = configPricing();
    pushCartItem({
      id: `${config.finish}-${config.dim}`,
      title: `Bureau ${f.label} assis-debout`,
      meta: `${d.label} · monomoteur 70 kg · garantie moteur 12 mois`,
      price: f.base + d.extra,
      image: f.image,
    });
    addonList.forEach((a) => pushCartItem(addonCartItem(a)));
    saveCart();
    openCart();
    toast(addonList.length
      ? `${f.label} + ${addonList.length} option${addonList.length > 1 ? 's' : ''} setup ajoutés au panier`
      : `${f.label} · ${d.short} cm ajouté au panier`);
  }

  const addToCartBtn = $('#add-to-cart');
  if (addToCartBtn) addToCartBtn.addEventListener('click', addCurrentToCart);
  $$('[data-eco-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const addon = ADDONS[btn.dataset.ecoAdd];
      if (!addon) return;
      pushCartItem(addonCartItem(addon));
      saveCart();
      openCart();
      toast(`${addon.short} ajouté au panier`);
    });
  });
  if (cartOpenBtn) cartOpenBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => closeCart());
  if (overlay) overlay.addEventListener('click', () => closeCart());
  if (cartClearBtn) {
    cartClearBtn.addEventListener('click', () => {
      cart = [];
      saveCart();
      toast('Panier vidé');
    });
  }
  if (cartBody) {
    cartBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const idx = cart.findIndex((i) => i.id === btn.dataset.id);
      if (idx === -1) return;
      const item = cart[idx];
      const action = btn.dataset.cartAction;
      if (action === 'inc') item.qty += 1;
      else if (action === 'dec') item.qty = Math.max(1, item.qty - 1);
      else if (action === 'remove') cart.splice(idx, 1);
      saveCart();
    });
  }
  renderCart();

  /* =========================================================
     ERGONOMIE — TOGGLE ASSIS / DEBOUT
     ========================================================= */
  const ERGO_TEXTS = {
    seated: '72 cm : avant-bras à plat, épaules relâchées, écran à hauteur des yeux. La position pour creuser un dossier, coder ou écrire.',
    standing: '120 cm : le dos droit, le poids réparti sur les deux pieds, la circulation qui repart. Idéal pour les appels, les revues et les idées qui fusent.',
  };
  const ergoText = $('#ergo-text');
  const ergoReadout = $('#ergo-readout');
  const ergoMarker = $('#ergo-marker');
  const ergoImgSeated = $('#ergo-img-seated');
  const ergoImgStanding = $('#ergo-img-standing');

  function setErgo(mode) {
    const standing = mode === 'standing';
    $$('.ergo-toggle button').forEach((b) => {
      const on = b.dataset.ergo === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (ergoImgSeated) ergoImgSeated.classList.toggle('is-active', !standing);
    if (ergoImgStanding) ergoImgStanding.classList.toggle('is-active', standing);
    if (ergoReadout) ergoReadout.textContent = standing ? '120 cm · Debout' : '72 cm · Assis';
    if (ergoText) ergoText.textContent = standing ? ERGO_TEXTS.standing : ERGO_TEXTS.seated;
    if (ergoMarker) ergoMarker.style.top = standing ? '14%' : '86%';
  }
  $$('.ergo-toggle button').forEach((b) => b.addEventListener('click', () => setErgo(b.dataset.ergo)));
  setErgo('seated');

  /* =========================================================
     FAQ — ACCORDÉON
     ========================================================= */
  const faqDetails = $$('.faq-list details');
  faqDetails.forEach((d) => {
    d.addEventListener('toggle', () => {
      if (d.open) faqDetails.forEach((other) => { if (other !== d) other.open = false; });
    });
  });

  /* =========================================================
     MODALE PRO / LEAD
     ========================================================= */
  const leadDialog = $('#lead-dialog');
  const leadForm = $('#lead-form');
  const leadSuccess = $('#lead-success');
  const leadWa = $('#lead-wa-link');
  const leadContext = $('#lead-context');
  const leadClose = $('#lead-close');
  const leadAgain = $('#lead-again');
  let lastLeadContext = '';

  function openLead(context) {
    if (!leadDialog) return;
    lastLeadContext = context || 'Projet d’équipement d’espaces de travail (open space, bureaux en volume ou sur mesure).';
    if (leadContext) leadContext.textContent = lastLeadContext;
    leadForm.reset();
    if (leadForm.elements.message) leadForm.elements.message.value = lastLeadContext;
    leadForm.hidden = false;
    leadSuccess.hidden = true;

    if (typeof leadDialog.showModal === 'function') {
      if (!leadDialog.open) leadDialog.showModal();
    } else {
      leadDialog.setAttribute('open', '');
    }
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      if (leadForm.elements.name) leadForm.elements.name.focus({ preventScroll: true });
    }, 60);
  }

  function closeLead() {
    if (!leadDialog) return;
    if (typeof leadDialog.close === 'function' && leadDialog.open) leadDialog.close();
    else leadDialog.removeAttribute('open');
    document.body.classList.remove('no-scroll');
  }

  $$('[data-open-lead]').forEach((btn) => {
    btn.addEventListener('click', () => openLead(btn.dataset.leadContext));
  });
  if (leadClose) leadClose.addEventListener('click', closeLead);
  if (leadDialog) {
    leadDialog.addEventListener('click', (e) => { if (e.target === leadDialog) closeLead(); });
    leadDialog.addEventListener('close', () => document.body.classList.remove('no-scroll'));
  }
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(leadForm);
      const name = String(data.get('name') || '').trim();
      const org = String(data.get('org') || '').trim();
      const contact = String(data.get('contact') || '').trim();
      const message = String(data.get('message') || '').trim() || lastLeadContext;

      const lines = [
        'Bonjour Deskkup,',
        '',
        `Je suis ${name}${org ? ` (${org})` : ''}.`,
        `Projet : ${message}`,
        `Pour me recontacter : ${contact}`,
        '',
        'Merci !',
      ];
      leadWa.href = waLink(lines.join('\n'));
      leadForm.hidden = true;
      leadSuccess.hidden = false;
      leadWa.focus({ preventScroll: true });
    });
  }
  if (leadAgain) {
    leadAgain.addEventListener('click', () => {
      leadSuccess.hidden = true;
      leadForm.hidden = false;
      if (leadForm.elements.message) leadForm.elements.message.focus({ preventScroll: true });
    });
  }

  /* =========================================================
     ÉCHAP — FERME PANIER / MENU
     ========================================================= */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer && drawer.classList.contains('is-open')) closeCart();
    if (mobileMenu && !mobileMenu.hidden) setMenu(false);
  });
})();
