(function () {
  "use strict";

  const { puzzles, practice } = globalThis.RankOnePuzzles;
  const topics = globalThis.RankOneTopics;
  const { makeTopicPuzzle } = globalThis.RankOneTopicPuzzle;
  const { daily, summarize, limit, validateMoves, rankLabel } = globalThis.RankOneRules;
  const dailyTopicCount = puzzles.length + topics.length;
  const byId = id => document.getElementById(id);
  const modeButtons = [...document.querySelectorAll("[data-mode]")];
  const viewButtons = [...document.querySelectorAll("[data-view]")];
  const keyPrefix = "rank-one:v1:";
  const hints = {
    "carry-on": {
      table: "Travelers still need to compare bags against the different size limits.",
      measure: "The guide still relies on dimensions supplied by the brands.",
      answer: "Readers still have to work out which bag to pick.",
      strict: "People flying with tighter allowances could use a specific recommendation."
    },
    "bike-chain": {
      diagnosis: "The page still treats several different symptoms as the same problem.",
      answer: "Readers still have to scroll past the introduction to start troubleshooting.",
      example: "The guide still needs a real repair to demonstrate the checks.",
      steps: "After identifying the cause, a rider still needs a clear next step."
    },
    bread: {
      causes: "The guide still assumes there is one cause for every gummy loaf.",
      photos: "A baker could use a visual way to tell the causes apart.",
      test: "The advice could use results from controlled test bakes.",
      answer: "The first checks are still hard to find."
    },
    bus: {
      index: "The leftover noindex tag is still keeping the page out of results.",
      answer: "Riders still need to know whether the route runs on Sundays.",
      schedule: "The timetable is still locked inside an image.",
      source: "Riders still need a way to verify that the timetable is current."
    },
    desk: {
      filter: "Some of the recommended models will not fit the opening.",
      fit: "Readers still have to work out total clearances themselves.",
      measure: "The posted dimensions still skip real assembled clearance.",
      answer: "Readers who want a quick recommendation still have to sift through the list."
    },
    garden: {
      symptoms: "The page still offers little help identifying causes of yellow leaves.",
      pot: "The advice still mixes containers with garden beds.",
      photos: "Original images would help readers tell similar symptoms apart.",
      answer: "The first useful check is still hard to find."
    },
    library: {
      answer: "The page still leaves nonresidents guessing whether they can apply.",
      checklist: "The fee and document requirements are still tucked away in a PDF.",
      policy: "The membership conditions could use a clear source and revision date.",
      exceptions: "Applicants still need to know how the exceptions work."
    },
    "practice-coffee": {
      answer: "A brewer still needs a starting amount for a one-liter press.",
      table: "People who prefer a different strength still need usable ratios.",
      test: "The recommendations could use evidence from measured brews.",
      guide: "Readers still need to know how to adapt the recipe."
    }
  };

  let day = daily(dailyTopicCount);
  let dailyPuzzle = getDailyPuzzle();
  let dailyMoves = readDaily();
  let practiceMoves = [];
  let mode = "daily";
  let view = "results";
  let selected = null;

  function escape(text) {
    return String(text).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function getDailyPuzzle() {
    const topicPosition = day.index - puzzles.length;
    return puzzles[day.index] ?? makeTopicPuzzle(topics[topicPosition], topicPosition);
  }

  function readDaily() {
    try {
      return validateMoves(dailyPuzzle, JSON.parse(localStorage.getItem(keyPrefix + day.key)));
    } catch {
      return [];
    }
  }

  function refreshDay() {
    const next = daily(dailyTopicCount);
    if (next.key === day.key) return false;
    day = next;
    dailyPuzzle = getDailyPuzzle();
    dailyMoves = readDaily();
    if (mode === "daily") {
      selected = null;
      view = "results";
      render();
    }
    return true;
  }

  function currentGame() {
    return mode === "daily"
      ? { puzzle: dailyPuzzle, moves: dailyMoves }
      : { puzzle: practice, moves: practiceMoves };
  }

  function render() {
    const { puzzle, moves } = currentGame();
    const outcome = summarize(puzzle, moves);
    const finished = moves.length === limit;
    modeButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.mode === mode));
    byId("query").textContent = puzzle.query;
    byId("brief").textContent = puzzle.brief;
    byId("mission-site").textContent = puzzle.site + " · " + puzzle.domain;
    byId("mission-label").textContent = mode === "daily" ? "Daily puzzle " + day.number + " · " + day.label : "Practice puzzle";
    byId("best-rank").textContent = rankLabel(outcome.best);
    byId("best-rank").classList.toggle("is-unranked", outcome.best === null);
    byId("current-rank").textContent = rankLabel(outcome.current.rank);
    byId("current-rank").classList.toggle("is-unranked", outcome.current.rank === null);
    byId("attempts").innerHTML = Array.from({ length: limit }, (_, index) => {
      const turn = outcome.turns[index];
      return turn
        ? `<li class="played ${turn.rank === 1 ? "first" : ""}" aria-label="Move ${index + 1}: ${rankLabel(turn.rank)}">${turn.rank === null ? "NR" : rankLabel(turn.rank)}</li>`
        : `<li aria-label="Move ${index + 1} unused">–</li>`;
    }).join("");
    byId("bonuses").innerHTML = [
      ["Answer picked", outcome.current.answer],
      ["Source cited", outcome.current.citation]
    ].map(([label, earned]) => `<span class="bonus ${earned ? "earned" : ""}"><strong>${label}</strong><span>${earned ? "Earned" : "Available"}</span></span>`).join("");
    renderEvidence(puzzle, outcome);
    renderDeck(puzzle, moves, finished);
    renderFeedback(puzzle, moves, outcome, finished);
    renderRecap(outcome, finished);
  }

  function renderEvidence(puzzle, outcome) {
    const applied = outcome.turns.map(turn => turn.edit);
    const title = applied.find(edit => edit.id === "title")?.preview ?? puzzle.title;
    const snippet = applied.find(edit => edit.id === "snippet")?.preview ?? puzzle.intro;
    const standing = outcome.current.rank;
    const entries = puzzle.competitors.map(([name, headline, detail], index) => ({
      rank: standing !== null && standing <= index + 1 ? index + 2 : index + 1,
      name, headline, detail
    }));
    entries.push({ rank: standing, name: puzzle.site, headline: title, detail: snippet, self: true });
    entries.sort((first, second) => (first.rank ?? Infinity) - (second.rank ?? Infinity));

    byId("results-view").innerHTML = `<ol class="result-list">${entries.map(entry => `
      <li class="result ${entry.self ? "self" : ""}">
        <span class="result-rank" aria-label="${rankLabel(entry.rank)}">${entry.rank === null ? "NR" : rankLabel(entry.rank)}</span>
        <div>
          <p class="result-source">${escape(entry.name)}${entry.self ? '<span class="you">Your page</span>' : ""}</p>
          <h3>${escape(entry.headline)}</h3>
          <p>${entry.rank === null ? '<span class="unranked-note">Unranked. </span>' : ""}${escape(entry.detail)}</p>
        </div>
      </li>`).join("")}</ol>`;

    const lead = applied.find(edit => edit.id === "answer");
    const appliedNotes = applied.filter(edit => edit.id !== "title" && edit.id !== "answer");
    byId("page-view").innerHTML = `<div class="page-content">
      <p class="page-path">${escape(puzzle.domain)} / ${escape(puzzle.path)}</p>
      <h2>${escape(title)}</h2>
      ${lead ? `<div class="applied"><strong>${escape(lead.label)}</strong><p>${escape(lead.preview)}</p></div>` : ""}
      <p>${escape(puzzle.intro)}</p>
      <h3>Original sections</h3>
      <ul>${puzzle.sections.map(section => `<li>${escape(section)}</li>`).join("")}</ul>
      ${appliedNotes.length ? `<h3>Other changes you made</h3>${appliedNotes.map(edit =>
        `<div class="applied"><strong>${escape(edit.label)}</strong><p>${escape(edit.preview)}</p></div>`).join("")}` : ""}
      <div class="audit-box">
        <h3>Starting audit</h3>
        <ul>${puzzle.audit.map(item => `<li>${escape(item)}</li>`).join("")}</ul>
      </div>
    </div>`;
    renderView();
  }

  function renderView() {
    viewButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.view === view));
    byId("results-view").hidden = view !== "results";
    byId("page-view").hidden = view !== "page";
  }

  function renderDeck(puzzle, moves, finished) {
    const remaining = limit - moves.length;
    byId("remaining").textContent = remaining + (remaining === 1 ? " move left" : " moves left");
    byId("edits-title").textContent = finished ? "Your edit deck" : "Choose an edit";
    byId("deck").innerHTML = puzzle.edits.map(edit => {
      const turn = moves.indexOf(edit.id);
      const expanded = selected === edit.id;
      return `<button type="button" class="edit-card ${turn >= 0 ? "is-used" : ""}" data-edit="${edit.id}"
        aria-expanded="${expanded}" ${expanded ? 'aria-controls="edit-preview"' : ""} ${turn >= 0 || finished ? "disabled" : ""}>
        <span>${escape(edit.label)}</span>
        <span class="card-type">${turn >= 0 ? `Move ${turn + 1}` : edit.type}</span>
      </button>
      ${expanded ? `<div class="preview" id="edit-preview">
        <p>${escape(edit.preview)}</p>
        <button type="button" class="primary" id="play-edit">Play this edit</button>
      </div>` : ""}`;
    }).join("");
  }

  function renderFeedback(puzzle, moves, outcome, finished) {
    const feedback = byId("feedback");
    const latest = outcome.turns.at(-1);
    feedback.hidden = !latest;
    if (!latest) {
      feedback.textContent = "";
      return;
    }
    const previous = outcome.turns.at(-2) ?? outcome.start;
    const movement = latest.rank === previous.rank
      ? `Held at ${rankLabel(latest.rank).toLowerCase()}`
      : `${rankLabel(previous.rank)} → ${rankLabel(latest.rank)}`;
    const newBonus = [
      latest.answer && !previous.answer ? "Answer picked." : "",
      latest.citation && !previous.citation ? "Source cited." : ""
    ].filter(Boolean).join(" ");
    const lead = puzzle.leads.find(id => !moves.includes(id));
    const nextClue = lead && !finished ? (puzzle.hints ?? hints[puzzle.id])[lead] : "";
    feedback.innerHTML = `<strong>Move ${moves.length} · ${movement}</strong>`
      + escape([latest.edit.effect, newBonus, nextClue].filter(Boolean).join(" "));
  }

  function renderRecap(outcome, finished) {
    const recap = byId("recap");
    recap.hidden = !finished;
    if (!finished) return;
    const improvements = outcome.turns.map((turn, index) => {
      const previous = outcome.turns[index - 1] ?? outcome.start;
      return turn.rank !== null && previous.rank !== null ? previous.rank - turn.rank : 0;
    });
    const jump = Math.max(0, ...improvements);
    const bestMove = jump > 0 ? outcome.turns[improvements.indexOf(jump)].edit.label : "";
    const bestText = outcome.best === 1 ? "You reached #1" : `Best rank · ${rankLabel(outcome.best)}`;
    recap.innerHTML = `<div class="recap-top">
      <h2 id="recap-title" tabindex="-1">${bestText}</h2>
      <div class="recap-actions">
        <button type="button" class="primary" id="share-result">Copy score</button>
        ${mode === "practice" ? '<button type="button" class="secondary" id="restart-practice">Play again</button>' : ""}
      </div>
    </div>
    <p>Five moves played.${bestMove ? ` Biggest climb · ${escape(bestMove)} moved you up ${jump} ${jump === 1 ? "position" : "positions"}.` : ""}</p>
    <details><summary>Review your moves</summary><ol>
      ${outcome.turns.map(turn => `<li><strong>${escape(turn.edit.label)}</strong> · ${rankLabel(turn.rank)}. ${escape(turn.edit.effect)}</li>`).join("")}
    </ol></details>
    <textarea class="share-copy" id="share-copy" aria-label="Score to copy" readonly rows="3" hidden></textarea>
    <span id="share-status" role="status"></span>`;
  }

  function playEdit() {
    if (mode === "daily" && refreshDay()) return;
    const { puzzle, moves } = currentGame();
    if (!selected || moves.length >= limit || moves.includes(selected)) return;
    if (!puzzle.edits.some(edit => edit.id === selected)) return;
    moves.push(selected);
    selected = null;
    if (mode === "daily") {
      try {
        localStorage.setItem(keyPrefix + day.key, JSON.stringify(moves));
      } catch {
        // The open game still works when storage is unavailable.
      }
    }
    view = "results";
    render();
    if (moves.length === limit) {
      byId("recap-title").focus();
    } else {
      byId("feedback").focus();
    }
  }

  async function shareResult() {
    const { puzzle, moves } = currentGame();
    if (moves.length !== limit) return;
    const outcome = summarize(puzzle, moves);
    const date = mode === "daily" ? `Daily ${day.number} · ${day.label}` : "Practice";
    const bonuses = [outcome.current.answer ? "Answer picked" : "", outcome.current.citation ? "Source cited" : ""].filter(Boolean);
    const text = [
      `Rank One · ${date} · Best ${rankLabel(outcome.best)}`,
      [outcome.start, ...outcome.turns].map(turn => rankLabel(turn.rank)).join(" → "),
      bonuses.join(" · ")
    ].filter(Boolean).join("\n");
    const input = byId("share-copy");
    const status = byId("share-status");
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Score copied.";
    } catch {
      input.value = text;
      input.hidden = false;
      input.focus();
      input.select();
      status.textContent = "Your score is ready to copy.";
    }
  }

  modeButtons.forEach(button => button.addEventListener("click", () => {
    refreshDay();
    mode = button.dataset.mode;
    selected = null;
    view = "results";
    render();
  }));
  viewButtons.forEach(button => button.addEventListener("click", () => {
    view = button.dataset.view;
    renderView();
  }));
  byId("deck").addEventListener("click", event => {
    if (event.target.closest("#play-edit")) {
      playEdit();
      return;
    }
    const card = event.target.closest("[data-edit]");
    if (!card || card.disabled || (mode === "daily" && refreshDay())) return;
    selected = selected === card.dataset.edit ? null : card.dataset.edit;
    const { puzzle, moves } = currentGame();
    renderDeck(puzzle, moves, false);
    byId("deck").querySelector('[data-edit="' + card.dataset.edit + '"]').focus({ preventScroll: true });
  });
  byId("recap").addEventListener("click", event => {
    if (event.target.id === "share-result") shareResult();
    if (event.target.id === "restart-practice" && mode === "practice") {
      practiceMoves = [];
      view = "results";
      selected = null;
      render();
      byId("deck").querySelector("button").focus();
    }
  });
  byId("help-button").addEventListener("click", () => byId("help-dialog").showModal());
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshDay();
  });
  window.addEventListener("storage", event => {
    if (event.key !== keyPrefix + day.key) return;
    dailyMoves = readDaily();
    if (mode === "daily") {
      selected = null;
      render();
    }
  });
  window.setInterval(refreshDay, 60000);
  render();
})();
