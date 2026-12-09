(function () {
  "use strict";

  const limit = 5;
  const epoch = Date.UTC(2026, 11, 9);
  const originalTopicCount = 7;
  const dayMs = 86400000;
  const formatter = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });

  function shuffleTopics(batch, topicCount) {
    const topics = Array.from({ length: topicCount }, (_, index) => index);
    let seed = Math.imul(batch + 1, 0x9e3779b9);
    for (let index = topics.length - 1; index > 0; index -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swap = Math.floor(seed / 0x100000000 * (index + 1));
      [topics[index], topics[swap]] = [topics[swap], topics[index]];
    }
    if (batch === 0) {
      // The launch board stays on December 9 so existing moves still belong to it.
      const launchIndex = topics.indexOf(0);
      [topics[0], topics[launchIndex]] = [topics[launchIndex], topics[0]];
    }
    return topics;
  }

  function topicIndex(dayNumber, topicCount) {
    if (dayNumber < 0) return ((dayNumber % originalTopicCount) + originalTopicCount) % originalTopicCount;

    const batch = Math.floor(dayNumber / topicCount);
    const offset = dayNumber % topicCount;
    const topics = shuffleTopics(batch, topicCount);
    if (offset < 2 && batch > 0 && topics[0] === shuffleTopics(batch - 1, topicCount).at(-1)) {
      // Swapping the first two topics leaves the next batch's boundary predictable.
      [topics[0], topics[1]] = [topics[1], topics[0]];
    }
    return topics[offset];
  }

  function daily(topicCount, date = new Date()) {
    const parts = Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, value]));
    const number = Math.floor((Date.UTC(+parts.year, +parts.month - 1, +parts.day) - epoch) / dayMs);
    const key = [parts.year, parts.month, parts.day].join("-");
    return {
      key,
      number: Math.max(1, number + 1),
      index: topicIndex(number, topicCount),
      label: new Date(key + "T12:00:00Z").toLocaleDateString("en-US", {
        month: "short", day: "numeric", timeZone: "UTC"
      })
    };
  }

  function evaluate(puzzle, moves) {
    const chosen = new Set(moves);
    const indexed = !puzzle.requires || chosen.has(puzzle.requires);
    const editScore = puzzle.edits.reduce((sum, edit) => sum + (chosen.has(edit.id) ? edit.impact : 0), 0);
    const pairScore = puzzle.pairs.reduce((sum, [first, second, value]) => {
      return sum + (chosen.has(first) && chosen.has(second) ? value : 0);
    }, 0);
    const score = puzzle.base + editScore + pairScore;
    const passed = puzzle.thresholds.findIndex(threshold => score >= threshold);
    return {
      rank: indexed ? (passed < 0 ? puzzle.thresholds.length + 1 : passed + 1) : null,
      answer: indexed && puzzle.answer.every(id => chosen.has(id)),
      citation: indexed && puzzle.citation.every(id => chosen.has(id))
    };
  }

  function summarize(puzzle, moves) {
    const start = evaluate(puzzle, []);
    const turns = moves.map((id, index) => ({
      ...evaluate(puzzle, moves.slice(0, index + 1)),
      edit: puzzle.edits.find(edit => edit.id === id)
    }));
    const ranked = [start, ...turns].map(turn => turn.rank).filter(rank => rank !== null);
    return { start, turns, current: turns.at(-1) ?? start, best: ranked.length ? Math.min(...ranked) : null };
  }

  function validateMoves(puzzle, stored) {
    if (!Array.isArray(stored) || stored.length > limit || new Set(stored).size !== stored.length) {
      return [];
    }
    return stored.every(id => puzzle.edits.some(edit => edit.id === id)) ? stored : [];
  }

  function rankLabel(rank) {
    return rank === null ? "Unranked" : "#" + rank;
  }

  globalThis.RankOneRules = { daily, evaluate, summarize, limit, validateMoves, rankLabel };
})();
