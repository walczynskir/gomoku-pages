(function (root) {
  'use strict';

  const { levels } = typeof module !== 'undefined' ? require('./computer.js') : root.FiveComputer;
  const validDifficulty = value => levels.includes(value);
  const outcomeMetrics = { win: 'wins', loss: 'losses', draw: 'draws' };

  function withDifficulty(outcome, difficulty) {
    return validDifficulty(difficulty) ? { ...outcome, difficulty } : outcome;
  }

  function validOutcome(record) {
    return record && ['win', 'loss', 'draw', 'unknown'].includes(record.outcome) &&
      ['natural', 'replaced', 'legacy'].includes(record.reason);
  }

  function restoreResults(saved) {
    const results = Object.create(null);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return results;
    for (const [id, record] of Object.entries(saved)) {
      if (validOutcome(record)) {
        results[id] = withDifficulty({ outcome: record.outcome, reason: record.reason }, record.difficulty);
      }
    }
    return results;
  }

  function naturalOutcome(game, playerMark, difficulty) {
    if (!game.result) return null;
    return withDifficulty({
      outcome: game.result === 'draw' ? 'draw' : game.result === playerMark ? 'win' : 'loss',
      reason: 'natural'
    }, difficulty);
  }

  function restoreSession(saved, game, playerMark, achievements, results, id) {
    const outcome = results[id] ?? (validOutcome(saved?.outcome) ? saved.outcome : null) ??
      (achievements.finished.has(id)
        ? { outcome: achievements.wins.has(id) ? 'win' : 'unknown', reason: 'legacy' }
        : naturalOutcome(game, playerMark, saved?.difficulty));
    const started = saved?.started === true || game.moves.length > 0 ||
      (Array.isArray(saved?.future) && saved.future.length > 0) || Boolean(outcome);
    return { started, outcome };
  }

  function replacementOutcome(session, difficulty) {
    return session.outcome ?? (session.started ? withDifficulty({ outcome: 'loss', reason: 'replaced' }, difficulty) : null);
  }

  function difficultyTotals(results) {
    const totals = {};
    for (const level of levels) {
      for (const metric of ['finished', 'wins', 'losses', 'draws']) totals[`${level}:${metric}`] = 0;
    }
    for (const { difficulty, outcome, reason } of Object.values(results)) {
      if (!validDifficulty(difficulty)) continue;
      if (reason !== 'replaced') totals[`${difficulty}:finished`]++;
      const metric = outcomeMetrics[outcome];
      if (metric) totals[`${difficulty}:${metric}`]++;
    }
    return totals;
  }

  const api = { restoreResults, restoreSession, naturalOutcome, replacementOutcome, validDifficulty, difficultyTotals };
  if (typeof module !== 'undefined') module.exports = api;
  else root.FiveResults = api;
})(globalThis);
