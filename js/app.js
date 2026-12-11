/* ==========================================================================
   Application interactive d'apprentissage MBZUAI
   Variables globales autorisées uniquement : COURSE (externe) et App.
   ========================================================================== */

const App = (function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Constantes de stockage localStorage (préfixe "apprMBZ_")
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    progress: "apprMBZ_progress", // { [lessonOrRecapId]: { done: true, best: number } }
    mastery: "apprMBZ_mastery",   // { [partId]: { total: number, correct: number } }
    srs: "apprMBZ_srs_v2",        // { [sourceKey]: { level, due } } ; v2 car les indices ont changé avec le nouveau cours
    streak: "apprMBZ_streak"      // { count: number, lastDate: "YYYY-MM-DD" | null }
  };

  /* État courant de l'application */
  const state = {
    rootEl: null,
    session: null
  };

  /* ------------------------------------------------------------------------
     Utilitaires généraux et manipulation de dates locales
     ------------------------------------------------------------------------ */

  /** Échappe les caractères HTML spéciaux pour un affichage sûr. */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Transforme la syntaxe {{M:a,b;c,d}} en table HTML inline avec crochets. */
  function renderMatrices(text) {
    if (text === null || text === undefined) return "";
    return String(text).replace(/\{\{M:([^}]+)\}\}/g, function (_, body) {
      const rawRows = body.split(";");
      const rowsHtml = [];
      for (let r = 0; r < rawRows.length; r++) {
        const rowStr = rawRows[r].trim();
        if (!rowStr && r === rawRows.length - 1) continue;
        const cells = rawRows[r].split(",");
        let cellsHtml = "";
        for (let c = 0; c < cells.length; c++) {
          cellsHtml += "<td>" + cells[c].trim() + "</td>";
        }
        rowsHtml.push("<tr>" + cellsHtml + "</tr>");
      }
      return '<table class="matrix"><tbody>' + rowsHtml.join("") + "</tbody></table>";
    });
  }

  /** Prépare un texte HTML de confiance (q, options, html, points, pairs, explain). */
  function formatRichHtml(text) {
    return renderMatrices(text === null || text === undefined ? "" : String(text));
  }

  /** Prépare un item monospace (code) en échappant le HTML tout en gardant les matrices. */
  function formatMonoItem(text) {
    return renderMatrices(escapeHtml(text === null || text === undefined ? "" : String(text)));
  }

  /** Mélange de Fisher-Yates (retourne une nouvelle copie du tableau). */
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  /** Mélange une liste d'éléments de sorte qu'elle ne soit jamais déjà dans le bon ordre. */
  function shuffleNonIdentity(items) {
    const indexed = items.map(function (text, idx) {
      return { id: idx, text: String(text) };
    });
    if (indexed.length <= 1) return indexed;

    const distinctCount = new Set(indexed.map(function (it) { return it.text; })).size;
    if (distinctCount <= 1) return indexed;

    for (let attempt = 0; attempt < 25; attempt++) {
      const candidate = shuffle(indexed);
      const isSameOrder = candidate.every(function (it, idx) {
        return it.text === indexed[idx].text;
      });
      if (!isSameOrder) return candidate;
    }
    // Repli garanti différent si le hasard a échoué
    const fallback = indexed.slice(1).concat(indexed[0]);
    return fallback;
  }

  /** Retourne une date locale au format YYYY-MM-DD. */
  function toLocalDateStr(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  /** Retourne la date d'aujourd'hui au format YYYY-MM-DD. */
  function todayStr() {
    return toLocalDateStr(new Date());
  }

  /** Ajoute un nombre de jours (positif ou négatif) à une date YYYY-MM-DD. */
  function addDays(dateStr, days) {
    const parts = dateStr.split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2] + days);
    return toLocalDateStr(dt);
  }

  /* ------------------------------------------------------------------------
     Validation des réponses numériques et textuelles
     ------------------------------------------------------------------------ */

  /** Normalise et convertit une entrée numérique (gère virgule, U+2212, espaces, fraction a/b). */
  function parseNormalizedNumber(raw) {
    const norm = String(raw || "")
      .trim()
      .replace(/,/g, ".")
      .replace(/\u2212/g, "-")
      .replace(/\s+/g, "");

    if (!norm) return NaN;

    if (norm.indexOf("/") !== -1) {
      const parts = norm.split("/");
      if (parts.length !== 2 || !parts[0] || !parts[1]) return NaN;
      const numPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
      if (!numPattern.test(parts[0]) || !numPattern.test(parts[1])) return NaN;
      const num = Number(parts[0]);
      const den = Number(parts[1]);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return NaN;
      return num / den;
    }

    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(norm)) {
      return NaN;
    }
    return Number(norm);
  }

  /** Vérifie une question numérique selon la tolérance. */
  function isNumCorrect(rawInput, answer, tol) {
    const val = parseNormalizedNumber(rawInput);
    if (!Number.isFinite(val)) return false;
    const allowedTol = typeof tol === "number" ? tol : 1e-6 + 1e-6 * Math.abs(answer);
    return Math.abs(val - answer) <= allowedTol;
  }

  /** Normalise une chaîne pour les questions à trou (fill). */
  function normalizeFillText(raw) {
    return String(raw || "")
      .toLowerCase()
      .replace(/\u2212/g, "-")
      .replace(/\s+/g, "");
  }

  /** Vérifie une question fill par rapport à la liste des réponses acceptées. */
  function isFillCorrect(rawInput, answers) {
    const norm = normalizeFillText(rawInput);
    if (!norm || !Array.isArray(answers)) return false;
    return answers.some(function (ans) {
      return normalizeFillText(ans) === norm;
    });
  }

  /* ------------------------------------------------------------------------
     Gestion du localStorage (tolérante aux erreurs en navigation privée/file://)
     ------------------------------------------------------------------------ */

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* Ignorer silencieusement si localStorage est bloqué */
    }
  }

  function getProgress() {
    return loadStorage(STORAGE_KEYS.progress, {});
  }

  function saveLessonProgress(id, pct) {
    const progress = getProgress();
    const prev = progress[id];
    const best = prev && typeof prev.best === "number" ? Math.max(prev.best, pct) : pct;
    progress[id] = { done: true, best: best };
    saveStorage(STORAGE_KEYS.progress, progress);
  }

  function getMastery() {
    return loadStorage(STORAGE_KEYS.mastery, {});
  }

  function addMasteryStats(partStats) {
    const mastery = getMastery();
    Object.keys(partStats).forEach(function (partId) {
      const stat = partStats[partId];
      if (!mastery[partId]) {
        mastery[partId] = { total: 0, correct: 0 };
      }
      mastery[partId].total += stat.total;
      mastery[partId].correct += stat.correct;
    });
    saveStorage(STORAGE_KEYS.mastery, mastery);
  }

  function getTotalAnswered() {
    const mastery = getMastery();
    return Object.keys(mastery).reduce(function (sum, partId) {
      const item = mastery[partId];
      return sum + (item && typeof item.total === "number" ? item.total : 0);
    }, 0);
  }

  function getSrs() {
    return loadStorage(STORAGE_KEYS.srs, {});
  }

  function applySrsUpdates(updates) {
    if (!updates.length) return;
    const srs = getSrs();
    const today = todayStr();
    const tomorrow = addDays(today, 1);

    updates.forEach(function (entry) {
      const key = entry.key;
      if (entry.isReview) {
        if (entry.isCorrect) {
          const prevLevel = srs[key] && typeof srs[key].level === "number" ? srs[key].level : 0;
          const nextLevel = prevLevel + 1;
          if (nextLevel === 1) {
            srs[key] = { level: 1, due: addDays(today, 2) };
          } else if (nextLevel === 2) {
            srs[key] = { level: 2, due: addDays(today, 4) };
          } else {
            delete srs[key];
          }
        } else {
          srs[key] = { level: 0, due: tomorrow };
        }
      } else {
        /* Session normale : une erreur enregistre ou remet la question au niveau 0 pour demain */
        if (!entry.isCorrect) {
          srs[key] = { level: 0, due: tomorrow };
        }
      }
    });

    saveStorage(STORAGE_KEYS.srs, srs);
  }

  /** Retourne la liste des clés dues aujourd'hui ou avant, existant encore dans COURSE. */
  function getDueReviewItems() {
    const srs = getSrs();
    const today = todayStr();
    const items = [];
    Object.keys(srs).forEach(function (key) {
      const record = srs[key];
      if (!record || !record.due || record.due > today) return;
      const resolved = resolveStepByKey(key);
      if (resolved) {
        items.push(resolved);
      }
    });
    return items;
  }

  function getStreakData() {
    return loadStorage(STORAGE_KEYS.streak, { count: 0, lastDate: null });
  }

  /** Retourne la série active (0 si aucun jour terminé ni aujourd'hui ni hier). */
  function getEffectiveStreak() {
    const streak = getStreakData();
    if (!streak.lastDate || !streak.count) return 0;
    const today = todayStr();
    const yesterday = addDays(today, -1);
    if (streak.lastDate === today || streak.lastDate === yesterday) {
      return streak.count;
    }
    return 0;
  }

  function updateStreakOnComplete() {
    const streak = getStreakData();
    const today = todayStr();
    const yesterday = addDays(today, -1);
    if (streak.lastDate === today) {
      return streak.count || 1;
    }
    if (streak.lastDate === yesterday) {
      streak.count = (streak.count || 0) + 1;
    } else {
      streak.count = 1;
    }
    streak.lastDate = today;
    saveStorage(STORAGE_KEYS.streak, streak);
    return streak.count;
  }

  /* ------------------------------------------------------------------------
     Accès aux données du cours (COURSE)
     ------------------------------------------------------------------------ */

  function getCourse() {
    return (typeof COURSE !== "undefined" && Array.isArray(COURSE)) ? COURSE : [];
  }

  function findPart(partId) {
    const course = getCourse();
    for (let i = 0; i < course.length; i++) {
      if (course[i].id === partId) return course[i];
    }
    return null;
  }

  function findLesson(lessonId) {
    const course = getCourse();
    for (let i = 0; i < course.length; i++) {
      const part = course[i];
      const lessons = Array.isArray(part.lessons) ? part.lessons : [];
      for (let j = 0; j < lessons.length; j++) {
        if (lessons[j].id === lessonId) {
          return { part: part, lesson: lessons[j] };
        }
      }
    }
    return null;
  }

  function isGradedStep(step) {
    return Boolean(step && step.type !== "learn" && !step.pre);
  }

  /** Retrouve une étape à partir de sa clé "lessonId:index" ou "PART-recap:index". */
  function resolveStepByKey(key) {
    const sepIndex = key.lastIndexOf(":");
    if (sepIndex === -1) return null;
    const containerId = key.slice(0, sepIndex);
    const stepIndex = Number(key.slice(sepIndex + 1));
    if (!Number.isInteger(stepIndex) || stepIndex < 0) return null;

    if (containerId.endsWith("-recap")) {
      const partId = containerId.slice(0, -"-recap".length);
      const part = findPart(partId);
      if (!part || !part.recap || !Array.isArray(part.recap.quiz)) return null;
      const step = part.recap.quiz[stepIndex];
      if (!step) return null;
      return { partId: part.id, step: step, sourceKey: key, isRetry: false };
    }

    const found = findLesson(containerId);
    if (!found || !Array.isArray(found.lesson.steps)) return null;
    const step = found.lesson.steps[stepIndex];
    if (!step) return null;
    return { partId: found.part.id, step: step, sourceKey: key, isRetry: false };
  }

  /** Tire jusqu'à 10 étapes notées (hors learn et pre) en mélangeant toutes les parties. */
  function buildMixedSteps(limit) {
    const course = getCourse();
    const buckets = [];

    course.forEach(function (part) {
      const partItems = [];
      const lessons = Array.isArray(part.lessons) ? part.lessons : [];
      lessons.forEach(function (lesson) {
        const steps = Array.isArray(lesson.steps) ? lesson.steps : [];
        steps.forEach(function (step, idx) {
          if (isGradedStep(step)) {
            partItems.push({
              partId: part.id,
              step: step,
              sourceKey: lesson.id + ":" + idx,
              isRetry: false
            });
          }
        });
      });

      if (part.recap && Array.isArray(part.recap.quiz)) {
        part.recap.quiz.forEach(function (step, idx) {
          if (isGradedStep(step)) {
            partItems.push({
              partId: part.id,
              step: step,
              sourceKey: part.id + "-recap:" + idx,
              isRetry: false
            });
          }
        });
      }

      if (partItems.length > 0) {
        buckets.push(shuffle(partItems));
      }
    });

    /* Tour à tour entre parties mélangées pour assurer la diversité des thèmes */
    const picked = [];
    const shuffledBuckets = shuffle(buckets);
    let addedInRound = true;
    while (picked.length < limit && addedInRound) {
      addedInRound = false;
      for (let i = 0; i < shuffledBuckets.length && picked.length < limit; i++) {
        if (shuffledBuckets[i].length > 0) {
          picked.push(shuffledBuckets[i].pop());
          addedInRound = true;
        }
      }
    }

    return shuffle(picked);
  }

  /* ------------------------------------------------------------------------
     Navigation par hash
     ------------------------------------------------------------------------ */

  function navigate(hash) {
    if (window.location.hash === hash) {
      handleRoute();
    } else {
      window.location.hash = hash;
    }
  }

  function parseRoute() {
    const rawHash = window.location.hash || "#/";
    const clean = rawHash.replace(/^#/, "") || "/";
    const parts = clean.split("/").filter(Boolean);

    if (parts.length === 0) return { name: "home" };
    if (parts[0] === "part" && parts[1]) return { name: "part", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "lesson" && parts[1]) return { name: "lesson", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "recap" && parts[1]) return { name: "recap", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "course" && parts[1]) return { name: "course", id: decodeURIComponent(parts[1]) };
    if (parts[0] === "review") return { name: "review" };
    if (parts[0] === "mixed") return { name: "mixed" };
    return { name: "home" };
  }

  function handleRoute() {
    const route = parseRoute();
    const currentHash = window.location.hash || "#/";

    if (route.name === "home") {
      state.session = null;
      renderHome();
      return;
    }

    if (route.name === "part") {
      state.session = null;
      renderPart(route.id);
      return;
    }

    if (route.name === "course") {
      state.session = null;
      renderCourse(route.id);
      return;
    }

    /* Routes de session : si la session active correspond déjà à cette route, ne pas la réinitialiser */
    if (state.session && state.session.hash === currentHash) {
      if (state.session.finished) {
        renderSessionComplete();
      } else {
        renderSession();
      }
      return;
    }

    startSessionFromRoute(route, currentHash);
  }

  /* ------------------------------------------------------------------------
     Rendu de l'écran d'accueil (#/)
     ------------------------------------------------------------------------ */

  function renderHome() {
    const course = getCourse();
    const progress = getProgress();
    const mastery = getMastery();
    const dueItems = getDueReviewItems();
    const dueCount = dueItems.length;
    const streak = getEffectiveStreak();
    const totalAnswered = getTotalAnswered();

    const reviewCardHtml = dueCount > 0
      ? '<button type="button" id="btn-review" class="review-card is-due">' +
          '<div class="review-card-main">' +
            '<span class="review-badge">À faire</span>' +
            '<div class="review-title">Révision du jour (' + dueCount + ")</div>" +
            '<div class="review-sub">Consolide tes questions manquées</div>' +
          "</div>" +
          '<span class="review-arrow" aria-hidden="true">→</span>' +
        "</button>"
      : '<div class="review-card is-empty">' +
          '<div class="review-card-main">' +
            '<div class="review-title">Rien à réviser aujourd\'hui</div>' +
            '<div class="review-sub">Tes révisions sont à jour</div>' +
          "</div>" +
        "</div>";

    const partsHtml = course.map(function (part) {
      const lessons = Array.isArray(part.lessons) ? part.lessons : [];
      const doneLessons = lessons.filter(function (l) {
        return progress[l.id] && progress[l.id].done;
      }).length;
      const partMastery = mastery[part.id];
      const masteryPct = partMastery && partMastery.total > 0
        ? Math.round((partMastery.correct / partMastery.total) * 100)
        : 0;
      const color = part.color || "#2563EB";
      const subtitle = part.short ? '<div class="part-short">' + escapeHtml(part.short) + "</div>" : "";

      return (
        '<button type="button" class="part-card" data-part-id="' + escapeHtml(part.id) + '">' +
          '<div class="part-banner" style="background:' + escapeHtml(color) + '"></div>' +
          '<div class="part-body">' +
            '<div class="part-head">' +
              '<span class="part-icon" aria-hidden="true">' + escapeHtml(part.icon || "📘") + "</span>" +
              '<div class="part-titles">' +
                '<div class="part-title">' + escapeHtml(part.title || part.id) + "</div>" +
                subtitle +
              "</div>" +
            "</div>" +
            '<div class="part-meta">' +
              "<span>" + doneLessons + "/" + lessons.length + " leçons</span>" +
              "<span>Maîtrise : " + masteryPct + "%</span>" +
            "</div>" +
            '<div class="progress-track">' +
              '<div class="progress-fill" style="width:' + masteryPct + "%;background:" + escapeHtml(color) + '"></div>' +
            "</div>" +
          "</div>" +
        "</button>"
      );
    }).join("");

    state.rootEl.innerHTML =
      '<div class="screen home-screen">' +
        '<header class="home-header">' +
          '<h1 class="home-title">Apprendre pour le test MBZUAI</h1>' +
          '<div class="stats-row">' +
            '<div class="stat-pill" title="Série de jours consécutifs">' +
              '<span aria-hidden="true">🔥</span> ' + streak + (streak > 1 ? " jours" : " jour") +
            "</div>" +
            '<div class="stat-pill" title="Questions notées répondues">' +
              "✓ " + totalAnswered + (totalAnswered > 1 ? " questions" : " question") +
            "</div>" +
          "</div>" +
        "</header>" +

        '<section class="home-actions">' +
          reviewCardHtml +
          '<button type="button" id="btn-mixed" class="btn btn-primary">' +
            "🎲 Entraînement mélangé (10 questions)" +
          "</button>" +
        "</section>" +

        '<section class="parts-list" aria-label="Parties du programme">' +
          partsHtml +
        "</section>" +

        '<footer class="home-footer">' +
          '<a class="sim-link" href="https://paul-kombetto1.github.io/simulateur-mbzuai/" target="_blank" rel="noopener noreferrer">' +
            "Passer au simulateur de test →" +
          "</a>" +
        "</footer>" +
      "</div>";

    const reviewBtn = document.getElementById("btn-review");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", function () {
        navigate("#/review");
      });
    }

    const mixedBtn = document.getElementById("btn-mixed");
    if (mixedBtn) {
      mixedBtn.addEventListener("click", function () {
        navigate("#/mixed");
      });
    }

    const partCards = state.rootEl.querySelectorAll(".part-card");
    partCards.forEach(function (card) {
      card.addEventListener("click", function () {
        const partId = card.getAttribute("data-part-id");
        navigate("#/part/" + encodeURIComponent(partId));
      });
    });

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Rendu de la page d'une partie (#/part/:id)
     ------------------------------------------------------------------------ */

  function renderPart(partId) {
    const part = findPart(partId);
    if (!part) {
      navigate("#/");
      return;
    }

    const progress = getProgress();
    const lessons = Array.isArray(part.lessons) ? part.lessons : [];
    const color = part.color || "#2563EB";

    /* Repère la première leçon non terminée pour la mettre en avant */
    let nextUndoneId = null;
    for (let i = 0; i < lessons.length; i++) {
      const done = progress[lessons[i].id] && progress[lessons[i].id].done;
      if (!done) {
        nextUndoneId = lessons[i].id;
        break;
      }
    }

    const pathHtml = lessons.map(function (lesson, idx) {
      const rec = progress[lesson.id];
      const isDone = Boolean(rec && rec.done);
      const isNext = lesson.id === nextUndoneId;
      const circleContent = isDone ? "✓" : String(idx + 1);
      const stateClass = isDone ? "is-done" : (isNext ? "is-next" : "");
      const lsteps = Array.isArray(lesson.steps) ? lesson.steps : [];
      const nCours = lsteps.filter(function (st) { return st.type === "learn"; }).length;
      const nExo = lsteps.length - nCours;
      const countsHtml = '<span class="lesson-counts">📖 ' + nCours + " fiches de cours · ✍️ " + nExo + " exercices</span>";
      const scoreHtml = countsHtml + (isDone
        ? '<span class="lesson-best">Meilleur : ' + rec.best + "%</span>"
        : (isNext ? '<span class="lesson-next-tag">Prochaine leçon</span>' : ""));

      return (
        '<button type="button" class="path-node ' + stateClass + '" data-lesson-id="' + escapeHtml(lesson.id) + '">' +
          '<div class="path-circle" style="' +
            (isDone || isNext ? "border-color:" + escapeHtml(color) + ";" : "") +
            (isDone ? "background:" + escapeHtml(color) + ";color:#fff;" : "") +
            (isNext ? "color:" + escapeHtml(color) + ";" : "") +
          '">' + circleContent + "</div>" +
          '<div class="path-info">' +
            '<div class="path-title">' + escapeHtml(lesson.title || lesson.id) + "</div>" +
            scoreHtml +
          "</div>" +
        "</button>"
      );
    }).join("");

    /* Carte Récapitulatif */
    let recapHtml = "";
    if (part.recap) {
      const recapId = part.id + "-recap";
      const recapProgress = progress[recapId];
      const points = Array.isArray(part.recap.points) ? part.recap.points : [];
      const pointsHtml = points.map(function (pt) {
        return "<li>" + formatRichHtml(pt) + "</li>";
      }).join("");
      const recapScore = recapProgress && recapProgress.done
        ? '<div class="recap-best">✓ Quiz réussi — Meilleur : ' + recapProgress.best + "%</div>"
        : "";
      const hasQuiz = Array.isArray(part.recap.quiz) && part.recap.quiz.length > 0;

      recapHtml =
        '<section class="recap-card">' +
          '<h2 class="recap-heading">Récapitulatif</h2>' +
          (points.length ? '<ol class="recap-points">' + pointsHtml + "</ol>" : "") +
          recapScore +
          (hasQuiz
            ? '<button type="button" id="btn-recap-quiz" class="btn btn-primary" style="background:' + escapeHtml(color) + '">' +
                "Quiz récapitulatif" +
              "</button>"
            : "") +
        "</section>";
    }

    state.rootEl.innerHTML =
      '<div class="screen part-screen">' +
        '<div class="top-nav">' +
          '<button type="button" id="btn-back-home" class="btn-back">← Retour</button>' +
        "</div>" +

        '<header class="part-detail-header" style="border-top: 5px solid ' + escapeHtml(color) + '">' +
          '<div class="part-detail-title-row">' +
            '<span class="part-detail-icon" aria-hidden="true">' + escapeHtml(part.icon || "📘") + "</span>" +
            '<h1 class="part-detail-title">' + escapeHtml(part.title || part.id) + "</h1>" +
          "</div>" +
          (part.why
            ? '<p class="part-why"><strong>Pourquoi en IA :</strong> ' + escapeHtml(part.why) + "</p>"
            : "") +
          '<p class="part-howto">Chaque leçon commence par le cours, puis quelques exercices pour vérifier que c\'est compris.</p>' +
          '<button type="button" id="btn-read-course" class="btn btn-secondary">📖 Lire tout le cours de cette partie</button>' +
        "</header>" +

        '<section class="lesson-path" aria-label="Parcours des leçons">' +
          pathHtml +
        "</section>" +

        recapHtml +
      "</div>";

    document.getElementById("btn-back-home").addEventListener("click", function () {
      navigate("#/");
    });

    state.rootEl.querySelectorAll(".path-node").forEach(function (node) {
      node.addEventListener("click", function () {
        const lid = node.getAttribute("data-lesson-id");
        navigate("#/lesson/" + encodeURIComponent(lid));
      });
    });

    const recapBtn = document.getElementById("btn-recap-quiz");
    if (recapBtn) {
      recapBtn.addEventListener("click", function () {
        navigate("#/recap/" + encodeURIComponent(part.id));
      });
    }

    document.getElementById("btn-read-course").addEventListener("click", function () {
      navigate("#/course/" + encodeURIComponent(part.id));
    });

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Lecture du cours complet d'une partie (#/course/:id) : toutes les fiches, sans quiz
     ------------------------------------------------------------------------ */

  function renderCourse(partId) {
    const part = findPart(partId);
    if (!part) {
      navigate("#/");
      return;
    }
    const color = part.color || "#2563EB";
    const lessons = Array.isArray(part.lessons) ? part.lessons : [];

    const tocHtml = lessons.map(function (lesson, idx) {
      return '<li><a href="#" data-goto="sec-' + escapeHtml(lesson.id) + '">' +
        escapeHtml(lesson.title || lesson.id) + "</a></li>";
    }).join("");

    const sectionsHtml = lessons.map(function (lesson, idx) {
      const cards = (Array.isArray(lesson.steps) ? lesson.steps : []).filter(function (st) {
        return st.type === "learn";
      });
      const cardsHtml = cards.map(function (st) {
        return '<div class="learn-card course-card">' +
            '<h3 class="learn-title">' + formatRichHtml(st.title || "") + "</h3>" +
            '<div class="learn-html">' + formatRichHtml(st.html || "") + "</div>" +
          "</div>";
      }).join("");
      return '<section class="course-section" id="sec-' + escapeHtml(lesson.id) + '">' +
          '<h2 class="course-lesson-title" style="color:' + escapeHtml(color) + '">Leçon ' + (idx + 1) + " · " + escapeHtml(lesson.title || lesson.id) + "</h2>" +
          cardsHtml +
          '<button type="button" class="btn btn-primary course-practice" data-lesson-id="' + escapeHtml(lesson.id) + '" style="background:' + escapeHtml(color) + '">✍️ Faire la leçon avec ses exercices</button>' +
        "</section>";
    }).join("");

    const points = part.recap && Array.isArray(part.recap.points) ? part.recap.points : [];
    const recapHtml = points.length
      ? '<section class="course-section"><h2 class="course-lesson-title" style="color:' + escapeHtml(color) + '">À retenir</h2>' +
          '<div class="learn-card course-card"><ol class="recap-points">' +
          points.map(function (pt) { return "<li>" + formatRichHtml(pt) + "</li>"; }).join("") +
          "</ol></div></section>"
      : "";

    state.rootEl.innerHTML =
      '<div class="screen course-screen">' +
        '<div class="top-nav">' +
          '<button type="button" id="btn-back-part" class="btn-back">← Retour</button>' +
        "</div>" +
        '<header class="part-detail-header" style="border-top: 5px solid ' + escapeHtml(color) + '">' +
          '<div class="part-detail-title-row">' +
            '<span class="part-detail-icon" aria-hidden="true">' + escapeHtml(part.icon || "📘") + "</span>" +
            '<h1 class="part-detail-title">Cours : ' + escapeHtml(part.title || part.id) + "</h1>" +
          "</div>" +
          '<ol class="course-toc">' + tocHtml + "</ol>" +
        "</header>" +
        sectionsHtml +
        recapHtml +
      "</div>";

    document.getElementById("btn-back-part").addEventListener("click", function () {
      navigate("#/part/" + encodeURIComponent(part.id));
    });
    state.rootEl.querySelectorAll("[data-goto]").forEach(function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        const target = document.getElementById(a.getAttribute("data-goto"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    state.rootEl.querySelectorAll(".course-practice").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigate("#/lesson/" + encodeURIComponent(btn.getAttribute("data-lesson-id")));
      });
    });

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Initialisation et gestion de session
     ------------------------------------------------------------------------ */

  function startSessionFromRoute(route, currentHash) {
    let queue = [];
    let title = "";
    let backHash = "#/";
    let progressId = null;
    let mode = route.name;

    if (route.name === "lesson") {
      const found = findLesson(route.id);
      if (!found) {
        navigate("#/");
        return;
      }
      title = found.lesson.title || found.lesson.id;
      backHash = "#/part/" + encodeURIComponent(found.part.id);
      progressId = found.lesson.id;
      const steps = Array.isArray(found.lesson.steps) ? found.lesson.steps : [];
      queue = steps.map(function (step, idx) {
        return {
          partId: found.part.id,
          step: step,
          sourceKey: found.lesson.id + ":" + idx,
          isRetry: false
        };
      });
    } else if (route.name === "recap") {
      const part = findPart(route.id);
      if (!part || !part.recap || !Array.isArray(part.recap.quiz)) {
        navigate("#/");
        return;
      }
      title = "Quiz récapitulatif — " + (part.title || part.id);
      backHash = "#/part/" + encodeURIComponent(part.id);
      progressId = part.id + "-recap";
      queue = part.recap.quiz.map(function (step, idx) {
        return {
          partId: part.id,
          step: step,
          sourceKey: part.id + "-recap:" + idx,
          isRetry: false
        };
      });
    } else if (route.name === "review") {
      title = "Révision du jour";
      backHash = "#/";
      queue = shuffle(getDueReviewItems());
    } else if (route.name === "mixed") {
      title = "Entraînement mélangé";
      backHash = "#/";
      queue = buildMixedSteps(10);
    }

    if (queue.length === 0) {
      renderEmptySession(title, backHash, mode === "review");
      return;
    }

    state.session = {
      hash: currentHash,
      mode: mode,
      title: title,
      backHash: backHash,
      progressId: progressId,
      queue: queue,
      doneCount: 0,
      gradedTotal: 0,
      firstTryCorrect: 0,
      partStats: {},
      srsUpdates: [],
      currentPrepared: prepareStep(queue[0]),
      verified: false,
      isCorrect: false,
      finished: false
    };

    renderSession();
  }

  function renderEmptySession(title, backHash, isReview) {
    const msg = isReview
      ? "Rien à réviser aujourd'hui !"
      : "Aucune question disponible pour cette session.";
    state.rootEl.innerHTML =
      '<div class="screen empty-screen">' +
        '<div class="empty-card">' +
          "<h1>" + escapeHtml(title) + "</h1>" +
          "<p>" + escapeHtml(msg) + "</p>" +
          '<button type="button" id="btn-empty-back" class="btn btn-primary">Retour</button>' +
        "</div>" +
      "</div>";
    document.getElementById("btn-empty-back").addEventListener("click", function () {
      navigate(backHash);
    });
  }

  /** Prépare l'état interactif d'une étape (mélanges effectués une seule fois). */
  function prepareStep(item) {
    const step = item.step;
    const prepared = {
      item: item,
      step: step
    };

    if (step.type === "mcq") {
      const opts = Array.isArray(step.options) ? step.options : [];
      prepared.options = shuffle(
        opts.map(function (text, idx) {
          return { text: text, origIndex: idx };
        })
      );
      prepared.selectedOrig = null;
    } else if (step.type === "tf") {
      prepared.selected = null;
    } else if (step.type === "num" || step.type === "fill") {
      prepared.value = "";
    } else if (step.type === "order") {
      const items = Array.isArray(step.items) ? step.items : [];
      prepared.bank = shuffleNonIdentity(items);
      prepared.placed = [];
    } else if (step.type === "match") {
      const pairs = Array.isArray(step.pairs) ? step.pairs : [];
      prepared.rightItems = shuffle(
        pairs.map(function (pair, idx) {
          return { text: pair[1], origIdx: idx };
        })
      );
      prepared.matched = []; // { leftIdx, rightPos, rightOrigIdx, colorIdx }
      prepared.pendingLeft = null;
      prepared.pendingRight = null;
    }

    return prepared;
  }

  /** Indique si l'utilisateur a fourni une réponse complète pour activer "Vérifier". */
  function canVerify() {
    const s = state.session;
    if (!s || s.verified || s.finished) return false;
    const p = s.currentPrepared;
    const type = p.step.type;

    if (type === "learn") return true;
    if (type === "mcq") return p.selectedOrig !== null;
    if (type === "tf") return p.selected !== null;
    if (type === "num" || type === "fill") return p.value.trim().length > 0;
    if (type === "order") return p.placed.length === (p.step.items || []).length;
    if (type === "match") return p.matched.length === (p.step.pairs || []).length;
    return false;
  }

  /* ------------------------------------------------------------------------
     Rendu d'une étape de session
     ------------------------------------------------------------------------ */

  function renderSession() {
    const s = state.session;
    const p = s.currentPrepared;
    const item = p.item;
    const step = p.step;
    const pct = Math.round((s.doneCount / s.queue.length) * 100);

    const badges = [];
    if (step.type === "learn") {
      badges.push('<span class="step-badge badge-cours">📖 Cours</span>');
    } else if (!step.pre) {
      badges.push('<span class="step-badge badge-exo">✍️ Exercice</span>');
    }
    if (step.pre) {
      badges.push('<span class="step-badge badge-pre">Devine d\'abord 🤔</span>');
    }
    if (item.isRetry) {
      badges.push('<span class="step-badge badge-retry">On réessaie</span>');
    }
    const badgesHtml = badges.length ? '<div class="step-badges">' + badges.join("") + "</div>" : "";

    let bodyHtml = "";
    if (step.type === "learn") {
      bodyHtml =
        '<div class="learn-card">' +
          '<h2 class="learn-title">' + formatRichHtml(step.title || "") + "</h2>" +
          '<div class="learn-html">' + formatRichHtml(step.html || "") + "</div>" +
        "</div>";
    } else {
      bodyHtml =
        '<div class="question-block">' +
          '<div class="question-text">' + formatRichHtml(step.q || "") + "</div>" +
          (step.code !== undefined && step.code !== null ? '<pre class="code" id="step-code"></pre>' : "") +
          '<div id="step-interactive" class="step-interactive"></div>' +
        "</div>";
    }

    const footerHtml = !s.verified
      ? (step.type === "learn"
          ? '<div class="session-footer"><div class="session-footer-inner">' +
              '<button type="button" id="btn-learn-continue" class="btn btn-primary">Continuer</button>' +
            "</div></div>"
          : '<div class="session-footer"><div class="session-footer-inner">' +
              '<button type="button" id="btn-verify" class="btn btn-primary"' +
                (canVerify() ? "" : " disabled") + ">Vérifier</button>" +
            "</div></div>")
      : renderFeedbackPanelHtml(p, s.isCorrect);

    state.rootEl.innerHTML =
      '<div class="screen session-screen">' +
        '<header class="session-header">' +
          '<button type="button" id="session-close-btn" class="close-btn" aria-label="Quitter la session">✕</button>' +
          '<div class="session-progress-track" aria-label="Progression">' +
            '<div class="session-progress-fill" style="width:' + pct + '%"></div>' +
          "</div>" +
          '<span class="session-counter">' + (s.doneCount + 1) + "/" + s.queue.length + "</span>" +
        "</header>" +

        '<main class="session-body" id="session-body">' +
          badgesHtml +
          bodyHtml +
        "</main>" +

        footerHtml +
      "</div>";

    /* Injection sûre de step.code via textContent */
    if (step.code !== undefined && step.code !== null) {
      const codeEl = document.getElementById("step-code");
      if (codeEl) codeEl.textContent = String(step.code);
    }

    /* Rendu de la partie interactive selon le type d'étape */
    if (step.type !== "learn") {
      renderInteractiveWidget(p, s.verified);
    }

    /* Événements globaux de session */
    document.getElementById("session-close-btn").addEventListener("click", function () {
      if (window.confirm("Quitter la session ? Ta progression dans cette session ne sera pas enregistrée.")) {
        state.session = null;
        navigate(s.backHash);
      }
    });

    const learnBtn = document.getElementById("btn-learn-continue");
    if (learnBtn) {
      learnBtn.addEventListener("click", continueSession);
    }

    const verifyBtn = document.getElementById("btn-verify");
    if (verifyBtn) {
      verifyBtn.addEventListener("click", verifyCurrentStep);
    }

    const continueBtn = document.getElementById("btn-feedback-continue");
    if (continueBtn) {
      continueBtn.addEventListener("click", continueSession);
    }

    adjustSessionBottomPadding();
  }

  /** Ajuste dynamiquement le padding bas pour que le panneau fixe ne masque jamais le contenu. */
  function adjustSessionBottomPadding() {
    window.requestAnimationFrame(function () {
      const bodyEl = document.getElementById("session-body");
      const panelEl = document.querySelector(".feedback-panel, .session-footer");
      if (bodyEl && panelEl) {
        bodyEl.style.paddingBottom = (panelEl.offsetHeight + 28) + "px";
      }
    });
  }

  function updateVerifyButtonState() {
    const btn = document.getElementById("btn-verify");
    if (btn) {
      btn.disabled = !canVerify();
    }
  }

  /* ------------------------------------------------------------------------
     Rendu des widgets interactifs par type d'étape
     ------------------------------------------------------------------------ */

  function renderInteractiveWidget(p, verified) {
    const container = document.getElementById("step-interactive");
    if (!container) return;
    const step = p.step;

    if (step.type === "mcq") {
      container.innerHTML = '<div class="options-list">' + p.options.map(function (opt) {
        const isSel = p.selectedOrig === opt.origIndex;
        const isRightOpt = opt.origIndex === step.answer;
        let cls = "option-btn";
        if (verified) {
          if (isRightOpt) cls += " is-correct";
          else if (isSel) cls += " is-wrong";
        } else if (isSel) {
          cls += " is-selected";
        }
        return (
          '<button type="button" class="' + cls + '" data-orig="' + opt.origIndex + '"' +
            (verified ? " disabled" : "") + ">" +
            formatRichHtml(opt.text) +
          "</button>"
        );
      }).join("") + "</div>";

      if (!verified) {
        container.querySelectorAll(".option-btn").forEach(function (btn) {
          btn.addEventListener("click", function () {
            p.selectedOrig = Number(btn.getAttribute("data-orig"));
            renderInteractiveWidget(p, false);
            updateVerifyButtonState();
          });
        });
      }
      return;
    }

    if (step.type === "tf") {
      const choices = [
        { val: true, label: "Vrai" },
        { val: false, label: "Faux" }
      ];
      container.innerHTML = '<div class="tf-grid">' + choices.map(function (ch) {
        const isSel = p.selected === ch.val;
        const isRightOpt = ch.val === step.answer;
        let cls = "option-btn tf-btn";
        if (verified) {
          if (isRightOpt) cls += " is-correct";
          else if (isSel) cls += " is-wrong";
        } else if (isSel) {
          cls += " is-selected";
        }
        return (
          '<button type="button" class="' + cls + '" data-tf="' + String(ch.val) + '"' +
            (verified ? " disabled" : "") + ">" +
            ch.label +
          "</button>"
        );
      }).join("") + "</div>";

      if (!verified) {
        container.querySelectorAll(".tf-btn").forEach(function (btn) {
          btn.addEventListener("click", function () {
            p.selected = btn.getAttribute("data-tf") === "true";
            renderInteractiveWidget(p, false);
            updateVerifyButtonState();
          });
        });
      }
      return;
    }

    if (step.type === "num" || step.type === "fill") {
      const inputModeAttr = step.type === "num" ? ' inputmode="decimal"' : "";
      const placeholder = step.type === "num" ? "Ex : 3.5 ou 7/2" : "Ta réponse...";
      let inputCls = "text-input";
      if (verified) {
        inputCls += state.session.isCorrect ? " is-correct" : " is-wrong";
      }
      container.innerHTML =
        '<input type="text" id="step-text-input" class="' + inputCls + '"' +
          inputModeAttr +
          ' autocomplete="off" autocapitalize="none" spellcheck="false"' +
          ' placeholder="' + placeholder + '"' +
          (verified ? " disabled" : "") + ">";

      const inputEl = document.getElementById("step-text-input");
      inputEl.value = p.value;
      if (!verified) {
        inputEl.addEventListener("input", function () {
          p.value = inputEl.value;
          updateVerifyButtonState();
        });
        inputEl.focus();
      }
      return;
    }

    if (step.type === "order") {
      const monoClass = step.mono ? " is-mono" : "";
      const formatChip = step.mono ? formatMonoItem : formatRichHtml;

      const placedHtml = p.placed.length
        ? p.placed.map(function (tok, idx) {
            return (
              '<button type="button" class="order-chip is-placed' + monoClass + '" data-placed-idx="' + idx + '"' +
                (verified ? " disabled" : "") + ">" +
                formatChip(tok.text) +
              "</button>"
            );
          }).join("")
        : '<span class="order-placeholder">Touche les éléments ci-dessous dans le bon ordre</span>';

      const bankHtml = p.bank.map(function (tok, idx) {
        return (
          '<button type="button" class="order-chip' + monoClass + '" data-bank-idx="' + idx + '"' +
            (verified ? " disabled" : "") + ">" +
            formatChip(tok.text) +
          "</button>"
        );
      }).join("");

      container.innerHTML =
        '<div class="order-label">Ta réponse :</div>' +
        '<div class="order-zone answer-zone' + monoClass + '">' + placedHtml + "</div>" +
        '<div class="order-label">Éléments disponibles :</div>' +
        '<div class="order-zone bank-zone' + monoClass + '">' + bankHtml + "</div>";

      if (!verified) {
        container.querySelectorAll("[data-bank-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const idx = Number(btn.getAttribute("data-bank-idx"));
            const tok = p.bank.splice(idx, 1)[0];
            if (tok) p.placed.push(tok);
            renderInteractiveWidget(p, false);
            updateVerifyButtonState();
          });
        });

        container.querySelectorAll("[data-placed-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const idx = Number(btn.getAttribute("data-placed-idx"));
            const tok = p.placed.splice(idx, 1)[0];
            if (tok) p.bank.push(tok);
            renderInteractiveWidget(p, false);
            updateVerifyButtonState();
          });
        });
      }
      return;
    }

    if (step.type === "match") {
      const pairs = Array.isArray(step.pairs) ? step.pairs : [];

      const leftHtml = pairs.map(function (pair, leftIdx) {
        const matchObj = p.matched.find(function (m) { return m.leftIdx === leftIdx; });
        let cls = "match-item";
        if (matchObj) {
          cls += " pair-c" + (matchObj.colorIdx % 8);
          if (verified) {
            const isPairOk = pairs[leftIdx][1] === pairs[matchObj.rightOrigIdx][1];
            cls += isPairOk ? " is-correct" : " is-wrong";
          }
        } else if (p.pendingLeft === leftIdx) {
          cls += " is-pending";
        }
        return (
          '<button type="button" class="' + cls + '" data-left-idx="' + leftIdx + '"' +
            (verified ? " disabled" : "") + ">" +
            formatRichHtml(pair[0]) +
          "</button>"
        );
      }).join("");

      const rightHtml = p.rightItems.map(function (rItem, rightPos) {
        const matchObj = p.matched.find(function (m) { return m.rightPos === rightPos; });
        let cls = "match-item";
        if (matchObj) {
          cls += " pair-c" + (matchObj.colorIdx % 8);
          if (verified) {
            const isPairOk = pairs[matchObj.leftIdx][1] === pairs[matchObj.rightOrigIdx][1];
            cls += isPairOk ? " is-correct" : " is-wrong";
          }
        } else if (p.pendingRight === rightPos) {
          cls += " is-pending";
        }
        return (
          '<button type="button" class="' + cls + '" data-right-pos="' + rightPos + '"' +
            (verified ? " disabled" : "") + ">" +
            formatRichHtml(rItem.text) +
          "</button>"
        );
      }).join("");

      container.innerHTML =
        '<div class="match-hint">Associe chaque élément de gauche à son correspondant à droite.</div>' +
        '<div class="match-grid">' +
          '<div class="match-col">' + leftHtml + "</div>" +
          '<div class="match-col">' + rightHtml + "</div>" +
        "</div>";

      if (!verified) {
        container.querySelectorAll("[data-left-idx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            handleMatchLeftClick(p, Number(btn.getAttribute("data-left-idx")));
          });
        });
        container.querySelectorAll("[data-right-pos]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            handleMatchRightClick(p, Number(btn.getAttribute("data-right-pos")));
          });
        });
      }
    }
  }

  function nextAvailablePairColor(matched) {
    const used = new Set(matched.map(function (m) { return m.colorIdx; }));
    let c = 0;
    while (used.has(c)) c++;
    return c;
  }

  function handleMatchLeftClick(p, leftIdx) {
    const existingIdx = p.matched.findIndex(function (m) { return m.leftIdx === leftIdx; });
    if (existingIdx !== -1) {
      /* Défait la paire existante */
      p.matched.splice(existingIdx, 1);
      p.pendingLeft = null;
      p.pendingRight = null;
    } else if (p.pendingRight !== null) {
      const rightPos = p.pendingRight;
      const rightItem = p.rightItems[rightPos];
      p.matched.push({
        leftIdx: leftIdx,
        rightPos: rightPos,
        rightOrigIdx: rightItem.origIdx,
        colorIdx: nextAvailablePairColor(p.matched)
      });
      p.pendingLeft = null;
      p.pendingRight = null;
    } else {
      p.pendingLeft = p.pendingLeft === leftIdx ? null : leftIdx;
    }
    renderInteractiveWidget(p, false);
    updateVerifyButtonState();
  }

  function handleMatchRightClick(p, rightPos) {
    const existingIdx = p.matched.findIndex(function (m) { return m.rightPos === rightPos; });
    if (existingIdx !== -1) {
      /* Défait la paire existante */
      p.matched.splice(existingIdx, 1);
      p.pendingLeft = null;
      p.pendingRight = null;
    } else if (p.pendingLeft !== null) {
      const leftIdx = p.pendingLeft;
      const rightItem = p.rightItems[rightPos];
      p.matched.push({
        leftIdx: leftIdx,
        rightPos: rightPos,
        rightOrigIdx: rightItem.origIdx,
        colorIdx: nextAvailablePairColor(p.matched)
      });
      p.pendingLeft = null;
      p.pendingRight = null;
    } else {
      p.pendingRight = p.pendingRight === rightPos ? null : rightPos;
    }
    renderInteractiveWidget(p, false);
    updateVerifyButtonState();
  }

  /* ------------------------------------------------------------------------
     Vérification et panneau de feedback
     ------------------------------------------------------------------------ */

  function evaluatePreparedStep(p) {
    const step = p.step;
    if (step.type === "mcq") {
      return p.selectedOrig === step.answer;
    }
    if (step.type === "tf") {
      return p.selected === step.answer;
    }
    if (step.type === "num") {
      return isNumCorrect(p.value, step.answer, step.tol);
    }
    if (step.type === "fill") {
      return isFillCorrect(p.value, step.answers);
    }
    if (step.type === "order") {
      const items = Array.isArray(step.items) ? step.items : [];
      return p.placed.length === items.length && p.placed.every(function (tok, idx) {
        return tok.text === String(items[idx]);
      });
    }
    if (step.type === "match") {
      const pairs = Array.isArray(step.pairs) ? step.pairs : [];
      return p.matched.length === pairs.length && p.matched.every(function (m) {
        return pairs[m.leftIdx][1] === pairs[m.rightOrigIdx][1];
      });
    }
    return false;
  }

  function renderExpectedAnswerHtml(step) {
    if (step.type === "mcq") {
      return '<div class="feedback-answer"><strong>Bonne réponse :</strong> ' +
        formatRichHtml(step.options[step.answer]) + "</div>";
    }
    if (step.type === "tf") {
      return '<div class="feedback-answer"><strong>Bonne réponse :</strong> ' +
        (step.answer ? "Vrai" : "Faux") + "</div>";
    }
    if (step.type === "num") {
      return '<div class="feedback-answer"><strong>Bonne réponse :</strong> ' +
        escapeHtml(String(step.answer)) + "</div>";
    }
    if (step.type === "fill") {
      const expected = Array.isArray(step.answers) && step.answers.length ? step.answers[0] : "";
      return '<div class="feedback-answer"><strong>Bonne réponse :</strong> ' +
        escapeHtml(String(expected)) + "</div>";
    }
    if (step.type === "order") {
      const items = Array.isArray(step.items) ? step.items : [];
      if (step.mono) {
        return '<div class="feedback-answer"><strong>Bon ordre :</strong>' +
          '<pre class="code feedback-code">' + escapeHtml(items.join("\n")) + "</pre></div>";
      }
      return '<div class="feedback-answer"><strong>Bon ordre :</strong> ' +
        items.map(formatRichHtml).join(" → ") + "</div>";
    }
    if (step.type === "match") {
      const pairs = Array.isArray(step.pairs) ? step.pairs : [];
      const listHtml = pairs.map(function (pair) {
        return "<li>" + formatRichHtml(pair[0]) + " ↔ " + formatRichHtml(pair[1]) + "</li>";
      }).join("");
      return '<div class="feedback-answer"><strong>Bonnes paires :</strong>' +
        '<ul class="feedback-pairs">' + listHtml + "</ul></div>";
    }
    return "";
  }

  function renderFeedbackPanelHtml(p, isCorrect) {
    const step = p.step;
    let panelClass = "feedback-panel ";
    let title = "";

    if (isCorrect) {
      panelClass += "is-correct";
      title = "Bravo !";
    } else if (step.pre) {
      panelClass += "is-pre";
      title = "Pas grave, c'est pour éveiller ta curiosité";
    } else {
      panelClass += "is-wrong";
      title = "Pas tout à fait";
    }

    const expectedHtml = !isCorrect ? renderExpectedAnswerHtml(step) : "";
    const explainHtml = step.explain
      ? '<div class="feedback-explain">' + formatRichHtml(step.explain) + "</div>"
      : "";

    return (
      '<div class="' + panelClass + '" role="status" aria-live="polite">' +
        '<div class="feedback-inner">' +
          '<div class="feedback-title">' + escapeHtml(title) + "</div>" +
          expectedHtml +
          explainHtml +
          '<button type="button" id="btn-feedback-continue" class="btn feedback-btn">Continuer</button>' +
        "</div>" +
      "</div>"
    );
  }

  function verifyCurrentStep() {
    const s = state.session;
    if (!s || s.verified || !canVerify()) return;

    const p = s.currentPrepared;
    const item = p.item;
    const step = p.step;
    const ok = evaluatePreparedStep(p);

    s.verified = true;
    s.isCorrect = ok;

    /* Comptabilisation des statistiques et répétition espacée uniquement au 1er passage des questions notées */
    if (isGradedStep(step) && !item.isRetry) {
      s.gradedTotal += 1;
      if (!s.partStats[item.partId]) {
        s.partStats[item.partId] = { total: 0, correct: 0 };
      }
      s.partStats[item.partId].total += 1;

      if (ok) {
        s.firstTryCorrect += 1;
        s.partStats[item.partId].correct += 1;
      } else {
        /* Question ratée remise UNE seule fois à la fin de la file */
        s.queue.push({
          partId: item.partId,
          step: step,
          sourceKey: item.sourceKey,
          isRetry: true
        });
      }

      s.srsUpdates.push({
        key: item.sourceKey,
        isReview: s.mode === "review",
        isCorrect: ok
      });
    }

    renderSession();
  }

  function continueSession() {
    const s = state.session;
    if (!s || s.finished) return;
    const step = s.currentPrepared.step;
    if (step.type !== "learn" && !s.verified) return;

    s.doneCount += 1;
    if (s.doneCount >= s.queue.length) {
      finishSession();
      return;
    }

    s.currentPrepared = prepareStep(s.queue[s.doneCount]);
    s.verified = false;
    s.isCorrect = false;
    renderSession();
    window.scrollTo(0, 0);
  }

  function finishSession() {
    const s = state.session;
    s.finished = true;

    const pct = s.gradedTotal > 0
      ? Math.round((s.firstTryCorrect / s.gradedTotal) * 100)
      : 100;

    if (s.progressId) {
      saveLessonProgress(s.progressId, pct);
    }
    addMasteryStats(s.partStats);
    applySrsUpdates(s.srsUpdates);
    updateStreakOnComplete();

    renderSessionComplete();
  }

  function renderSessionComplete() {
    const s = state.session;
    const pct = s.gradedTotal > 0
      ? Math.round((s.firstTryCorrect / s.gradedTotal) * 100)
      : 100;

    const emoji = pct >= 80 ? "🎉" : (pct >= 50 ? "👏" : "💪");
    const scoreLine = s.gradedTotal > 0
      ? '<div class="complete-score">' + s.firstTryCorrect + " / " + s.gradedTotal + " (" + pct + "%)</div>" +
        '<div class="complete-sub">Réussites du premier coup</div>'
      : '<div class="complete-score">100%</div>' +
        '<div class="complete-sub">Toutes les cartes ont été lues</div>';

    state.rootEl.innerHTML =
      '<div class="screen complete-screen">' +
        '<div class="complete-card">' +
          '<div class="celebrate-emoji" aria-hidden="true">' + emoji + "</div>" +
          '<h1 class="complete-title">Session terminée !</h1>' +
          '<div class="complete-lesson">' + escapeHtml(s.title) + "</div>" +
          scoreLine +
          '<div class="complete-actions">' +
            '<button type="button" id="btn-restart" class="btn btn-primary">Recommencer</button>' +
            '<button type="button" id="btn-complete-back" class="btn btn-secondary">Retour</button>' +
          "</div>" +
        "</div>" +
      "</div>";

    document.getElementById("btn-restart").addEventListener("click", function () {
      const targetHash = s.hash;
      state.session = null;
      navigate(targetHash);
    });

    document.getElementById("btn-complete-back").addEventListener("click", function () {
      const back = s.backHash;
      state.session = null;
      navigate(back);
    });

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Raccourci clavier Entrée = Vérifier / Continuer
     ------------------------------------------------------------------------ */

  function onGlobalKeyDown(e) {
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    const s = state.session;
    if (!s || s.finished) return;

    const target = e.target;
    if (target && (target.id === "session-close-btn" || target.tagName === "A")) return;

    e.preventDefault();
    if (s.verified || s.currentPrepared.step.type === "learn") {
      continueSession();
    } else if (canVerify()) {
      verifyCurrentStep();
    }
  }

  /* ------------------------------------------------------------------------
     Initialisation de l'application
     ------------------------------------------------------------------------ */

  function init() {
    state.rootEl = document.getElementById("app");
    if (!state.rootEl) return;

    window.addEventListener("hashchange", handleRoute);
    document.addEventListener("keydown", onGlobalKeyDown);

    if (!window.location.hash) {
      window.location.hash = "#/";
    } else {
      handleRoute();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  return {
    init: init,
    _state: state /* exposé pour les tests automatiques */
  };
})();
