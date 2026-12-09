"use strict";

const assert = require("node:assert/strict");
require("./puzzles.js");
require("./topics.js");
require("./topic-puzzle.js");
require("./rules.js");

const { puzzles, practice } = globalThis.RankOnePuzzles;
const topics = globalThis.RankOneTopics;
const { makeTopicPuzzle } = globalThis.RankOneTopicPuzzle;
const { daily, evaluate, summarize, limit, validateMoves } = globalThis.RankOneRules;

function subsets(ids, start = 0, cards = []) {
  const choices = [cards];
  if (cards.length === limit) return choices;
  for (let index = start; index < ids.length; index += 1) {
    choices.push(...subsets(ids, index + 1, [...cards, ids[index]]));
  }
  return choices;
}

assert.equal(puzzles.length, 7);
assert(topics.length >= 1000);
const generated = topics.map(makeTopicPuzzle);
const dailyPuzzles = [...puzzles, ...generated];
assert.equal(new Set(dailyPuzzles.map(puzzle => puzzle.query)).size, dailyPuzzles.length);
assert.equal(new Set(dailyPuzzles.map(puzzle => puzzle.id)).size, dailyPuzzles.length);
for (const puzzle of [...dailyPuzzles, practice]) {
  const ids = puzzle.edits.map(edit => edit.id);
  assert.equal(ids.length, 8, puzzle.id);
  assert.equal(new Set(ids).size, ids.length, puzzle.id);
  assert(puzzle.thresholds.every((score, index, scores) => !index || scores[index - 1] > score), puzzle.id);
  const referenced = [
    ...puzzle.pairs.flatMap(pair => pair.slice(0, 2)),
    ...puzzle.answer, ...puzzle.citation, ...puzzle.leads
  ];
  if (puzzle.requires) referenced.push(puzzle.requires);
  assert(referenced.every(id => ids.includes(id)), puzzle.id);

  const boards = subsets(ids);
  const wins = boards.filter(moves => evaluate(puzzle, moves).rank === 1);
  const earliestWin = Math.min(...wins.map(moves => moves.length));
  const bestRoutes = wins.filter(moves => moves.length === earliestWin);
  const winningRoutes = wins.filter(moves => !wins.some(other =>
    other.length < moves.length && other.every(id => moves.includes(id))
  ));
  assert(winningRoutes.length >= 2, `${puzzle.id} needs two distinct winning routes`);
  assert(wins.some(moves => {
    const result = evaluate(puzzle, moves);
    return result.answer && result.citation;
  }), `${puzzle.id} needs a route to #1 plus both bonuses`);
  for (const moves of boards) {
    assert.deepEqual(evaluate(puzzle, moves), evaluate(puzzle, [...moves].reverse()), puzzle.id);
  }
  if (puzzle === practice || !puzzle.id.startsWith("topic-")) {
    console.log(`${puzzle.id}: ${boards.length} states, #1 in ${earliestWin}, ${bestRoutes.length} shortest paths, ${winningRoutes.length} distinct winning routes`);
  }
}

const launch = Date.parse("2026-12-08T16:00:00Z");
const count = dailyPuzzles.length;
const calendarDay = (offset, milliseconds = 0) => daily(count, new Date(launch + offset * 86400000 + milliseconds));
const firstSchedule = Array.from({ length: count }, (_, offset) => calendarDay(offset).index);
const secondSchedule = Array.from({ length: count }, (_, offset) => calendarDay(offset + count).index);

assert.deepEqual(firstSchedule.slice(0, 4), [0, 752, 823, 1020]);
assert.equal(calendarDay(1, -1).key, "2026-12-09");
assert.equal(calendarDay(1).key, "2026-12-10");
assert.equal(calendarDay(1).number, 2);
assert.equal(calendarDay(1).index, calendarDay(1, 12 * 60 * 60 * 1000).index);
assert.equal(new Set(firstSchedule).size, count);
assert.equal(new Set(secondSchedule).size, count);
assert.notDeepEqual(firstSchedule, secondSchedule);
for (let batch = 1; batch <= 200; batch += 1) {
  const start = batch * count;
  assert.notEqual(calendarDay(start - 1).index, calendarDay(start).index);
  assert.notEqual(calendarDay(start).index, calendarDay(start + 1).index);
}

console.log(`Verified ${count} distinct daily topics and 200 shuffle boundaries.`);
assert.deepEqual(validateMoves(practice, ["speed", "speed"]), []);
assert.deepEqual(validateMoves(practice, ["unknown"]), []);
assert.deepEqual(validateMoves(practice, ["answer", "table"]), ["answer", "table"]);

const carryOn = summarize(puzzles[0], ["table", "measure", "answer", "title", "speed"]);
assert.deepEqual(carryOn.turns.map(turn => turn.rank), [3, 2, 2, 1, 1]);
assert.equal(carryOn.best, 1);
assert.equal(carryOn.current.answer, true);
assert.equal(carryOn.current.citation, true);

const bus = summarize(puzzles.find(puzzle => puzzle.id === "bus"), ["schedule", "answer", "index"]);
assert.equal(bus.start.rank, null);
assert.equal(bus.turns[1].rank, null);
assert.equal(bus.turns[1].answer, false);
assert.equal(bus.current.answer, true);

const garden = summarize(puzzles.find(puzzle => puzzle.id === "garden"), ["embed"]);
assert(garden.current.rank > garden.start.rank);
assert.equal(garden.best, garden.start.rank);
console.log("Solvability, storage validation, movement, bonus, and best-rank checks passed.");
