import { bindGamePageFullscreen } from './vendor/games-chest-ui/game-page.js?v=1.51.0-305997c5930b';
import { bindSettingsInfo, mountSettingsDialog } from './vendor/games-chest-ui/shared-settings.js?v=1.51.0-305997c5930b';
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const { sizes, create, play, restore } = FiveEngine;
  const { levels, chooseMove } = FiveComputer;
  const { restoreProgress, rewardProgress, recordResult, serializeProgress } = FiveAchievements;
  const { restoreResults, restoreSession, naturalOutcome, replacementOutcome, difficultyTotals } = FiveResults;
  const { languages, catalog, addLanguages } = DominoI18n;
  const keys = {
    game: 'piec-w-rzedzie-game-v1',
    prefs: 'piec-w-rzedzie-preferences-v1',
    achievements: 'piec-w-rzedzie-achievements-v1',
    results: 'piec-w-rzedzie-results-v1',
    profile: 'piec-w-rzedzie-profile-v1'
  };
  const { catalogue } = GamesChestThemeGallery;
  const localId = id => ({ classic: 'sage', sage: 'herbal', 'starry-sky': 'night-sky' })[id] ?? id;
  const basic = (catalogue.selectableIds ?? catalogue.standardIds).map(id => [localId(id), id]);
  const featured = basic.slice(0, 4);
  const rewards = catalogue.scenicIds.map(id => [localId(id), id, FiveAchievements.themeRules[localId(id)]]);
  const illustrations = new Map(rewards.map(([id, slot]) => [id, slot]));
  const themeLabel = id => catalogue.name(themes.find(entry => entry[0] === id)?.[1] ?? id);
  const themes = [...basic, ...rewards];
  const sameDeviceTouch = matchMedia('(any-pointer: coarse)');
  const board = $('board');
  const restartDialog = $('restart');
  const showNewGameDialog = GamesChestNewGameDialog.mount(restartDialog, { sharedWindow: true });
  const restartForm = restartDialog.querySelector('form');
  const newGameOptions = $('new-game-options');
  const newGameError = $('new-game-error');
  const otherMark = mark => mark === 'X' ? 'O' : 'X';
  const markColors = $('mark-colors');
  const theme = $('theme');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const confirmMove = $('confirm-move');
  const undoButton = $('undo');
  const redoButton = $('redo');
  const updateNewGame = GamesChestNewGame.mount($('new-game-controls'), {
    startId: 'new-game', dialog: $('restart'), optionsId: 'new-size'
  });
  const refreshToolbar = GamesChestToolbar.mount(document.querySelector('.game-toolbar'));

  const profileStorage = FiveProfileStorage.create(localStorage, keys);

  const storageErrors = new Set();

  function read(key) {
    try {
      const value = profileStorage.read(key);
      storageErrors.delete(key);
      $('storage-message').hidden = storageErrors.size === 0;
      return value;
    } catch {
      storageErrors.add(key);
      $('storage-message').hidden = false;
      return null;
    }
  }

  let preferencesSaveFailed = false;

  function save(key, value) {
    try {
      profileStorage.write(key, value);
      storageErrors.delete(key);
      $('storage-message').hidden = storageErrors.size === 0;
      if (key === 'prefs') { preferencesSaveFailed = false; renderSettings(); }
      return true;
    } catch {
      storageErrors.add(key);
      $('storage-message').hidden = false;
      if (key === 'prefs') { preferencesSaveFailed = true; renderSettings(); }
      return false;
    }
  }

  const savedPrefs = read('prefs');
  const savedAchievements = read('achievements');
  const achievements = restoreProgress(savedAchievements);
  const previousUnlocks = achievements.unlockedThemes.size;
  rememberUnlocked();
  if (Array.isArray(savedAchievements) || achievements.unlockedThemes.size !== previousUnlocks) save('achievements', serializeProgress(achievements));
  const available = entry => !entry[2] || achievements.unlockedThemes.has(entry[0]) || rewardProgress(achievements, entry[2]).unlocked;
  const validTheme = id => themes.some(entry => entry[0] === id && available(entry));
  const savedTheme = savedPrefs?.theme === 'contrast' ? savedPrefs.previousTheme : savedPrefs?.theme;
  const prefs = {
    language: languages.includes(savedPrefs?.language) ? savedPrefs.language : 'pl',
    theme: validTheme(savedTheme) ? savedTheme : 'sage',
    contrast: savedPrefs?.contrast === true || savedPrefs?.theme === 'contrast',
    size: sizes.includes(savedPrefs?.size) ? savedPrefs.size : sizes[0],
    playerMark: savedPrefs?.playerMark === 'O' ? 'O' : 'X',
    starterRule: savedPrefs?.starterRule === 'alternate' ? 'alternate' : 'loser',
    difficulty: levels.includes(savedPrefs?.difficulty) ? savedPrefs.difficulty : 'medium',
    large: savedPrefs?.large === true,
    markColors: savedPrefs?.markColors === true,
    history: savedPrefs?.history === true,
    sliding: savedPrefs?.sliding === true
  };
  const savedGame = read('game');
  const restored = restore(savedGame?.size, savedGame?.moves, savedGame?.starter, savedGame?.sliding, savedGame?.slidingMoves);
  if (restored && !sizes.includes(savedPrefs?.size)) prefs.size = restored.size;
  const newId = () => globalThis.crypto.randomUUID?.() ??
    Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)), value => value.toString(16)).join('-');
  let playerMark = restored ? (savedGame.playerMark === 'O' ? 'O' : 'X') : prefs.playerMark;
  let game = restored ?? create(prefs.size, playerMark, prefs.sliding);
  let gameId = restored && typeof savedGame.id === 'string' ? savedGame.id : newId();
  // Only older saves without a difficulty need the legacy preference as a fallback.
  let level = levels.includes(savedGame?.difficulty) && restored ? savedGame.difficulty : prefs.difficulty;
  let starterRule = ['loser', 'alternate'].includes(savedGame?.starterRule) && restored ? savedGame.starterRule : prefs.starterRule;
  let activeSliding = restored && typeof savedGame.activeSliding === 'boolean' ? savedGame.activeSliding : prefs.sliding;
  const results = restoreResults(read('results'));
  let session = restoreSession(restored ? { ...savedGame, difficulty: level } : null,
    game, playerMark, achievements, results, gameId);
  const sideOf = mark => mark === playerMark ? 'player' : 'computer';
  let lastLoserSide = null;
  if (['player', 'computer'].includes(savedGame?.lastLoserSide)) {
    lastLoserSide = savedGame.lastLoserSide;
  } else if (['X', 'O'].includes(savedGame?.lastLoser)) {
    lastLoserSide = sideOf(savedGame.lastLoser);
  }
  // An older record only knows the latest loser, which may be this game's result.
  let previousLoserSide = Object.hasOwn(savedGame ?? {}, 'previousLoserSide')
    ? (['player', 'computer'].includes(savedGame.previousLoserSide) ? savedGame.previousLoserSide : null)
    : (game.line.length ? null : lastLoserSide);
  let future = [];
  let futureSliding = [];
  if (restored && Array.isArray(savedGame.future) && savedGame.future.length <= game.cells.length - game.moves.length) {
    const replayOptions = Array.isArray(savedGame.futureSliding) ? savedGame.futureSliding
      : savedGame.future.map(() => game.sliding);
    if (restore(game.size, [...game.moves, ...savedGame.future], game.starter, game.sliding,
      [...game.slidingMoves, ...replayOptions])) {
      future = savedGame.future;
      futureSliding = replayOptions;
    }
  }
  rememberLoser();
  let computerTimer = null;
  let computerWorker = null;
  const computerTurn = () => Boolean(level && game.turn !== playerMark && !game.result);

  let selected = null;
  let active = 0;
  let cells = [];

  function t(key, values = {}) {
    const row = FiveStrings[key] ?? catalog[key];
    return (row?.[languages.indexOf(prefs.language)] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(values[name]));
  }

  const backupSchema = {
    game: 'gomoku', languages,
    options: {
      size: value => sizes.includes(value), difficulty: value => levels.includes(value),
      starterRule: value => ['loser','alternate'].includes(value), playerMark: value => ['X','O'].includes(value),
      markColors: value => typeof value === 'boolean', history: value => typeof value === 'boolean', sliding: value => typeof value === 'boolean'
    }, validProgress: FiveProgressBackup.validProgress, readLegacy: FiveProgressBackup.readLegacy
  };
  let backupCandidate = null, backupRead = 0, backupMessage = null;
  const backupCopy = () => progressTransferStrings[prefs.language] ?? progressTransferStrings.en;
  const backupErrors = () => preferencesTransferStrings[prefs.language] ?? preferencesTransferStrings.en;
  const backupExtra = () => FiveBackupStrings[prefs.language] ?? FiveBackupStrings.en;
  const currentProgress = () => FiveProgressBackup.capture(results, achievements, achievements.unlockedThemes);
  function renderBackup() {
    const copy = backupCopy();
    $('backup-title').textContent = copy[0];
    $('backup-scope').textContent = copy[3];
    $('backup-export').textContent = copy[1];
    $('backup-import').textContent = copy[2];
    $('backup-status').textContent = backupMessage === 'success' ? copy[4] : backupMessage ? backupErrors()[backupMessage] : '';
  }
  function backupPlan(candidate) {
    const merged = FiveProgressBackup.merge(currentProgress(), candidate);
    const resolved = GamesChestPreferences.resolveTheme(candidate.preferences, prefs.theme,
      id => themes.some(entry => entry[0] === id), id => !FiveProgressBackup.rewardIds.includes(id) || merged.unlockedThemes.includes(id));
    return { merged, resolved };
  }
  function renderBackupConfirmation() {
    const copy = backupCopy(), extra = backupExtra(), { merged, resolved } = backupPlan(backupCandidate);
    const before = FiveProgressBackup.summary(currentProgress()), after = FiveProgressBackup.summary(merged);
    $('backup-confirm-scope').textContent = copy[6];
    $('backup-config').textContent = extra[4] + ': ' + extra[5] + '. ' +
      backupCandidate.preferences.language + ' · ' + (themes.find(entry => entry[0] === backupCandidate.preferences.theme)?.[1]
        ? themeLabel(backupCandidate.preferences.theme) : backupCandidate.preferences.theme) + ' · ' +
      backupCandidate.preferences.size + '×' + backupCandidate.preferences.size;
    $('backup-summary').textContent = copy[12] + ': ' +
      [[extra[0],'finished'],[copy[9],'wins'],[copy[10],'losses'],[extra[1],'draws'],[copy[11],'unlocked']]
        .map(([label,key]) => label + ' ' + before[key] + ' / ' + after[key]).join(' · ') + '. ' + extra[2] + ': ' + merged.conflicts;
    $('backup-note').textContent = extra[3];
    $('backup-theme-note').textContent = resolved.skipped ? backupErrors()[resolved.skipped === 'locked' ? 6 : 7] : '';
    $('backup-cancel').textContent = copy[7];
    $('backup-restore').textContent = copy[8];
  }
  $('backup-export').onclick = () => {
    try {
      const text = GamesChestBackup.stringify(prefs, currentProgress(), backupSchema);
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
      link.download = 'gomoku-backup.json';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch { backupMessage = 13; renderBackup(); }
  };
  $('backup-import').onclick = () => $('backup-file').click();
  const backupDialog = $('backup-confirm');
  const openBackupConfirmation = GamesChestDialogWindow.mountConfirmation(backupDialog, {
    beforeConfirm: restoreBackup,
  });
  $('backup-file').onchange = async () => {
    const input = $('backup-file'), [file] = input.files; input.value = '';
    if (!file) return;
    const generation = ++backupRead;
    backupMessage = null; renderBackup(); $('backup-import').disabled = true;
    try {
      if (file.size > GamesChestBackup.maxBytes) throw Object.assign(Error('invalid'), { code: 'invalid' });
      let text; try { text = await file.text(); } catch { throw Object.assign(Error('read'), { code: 'read' }); }
      if (generation !== backupRead || !$('settings').open) return;
      const candidate = GamesChestBackup.parse(text, backupSchema);
      backupCandidate = candidate;
      renderBackupConfirmation();
      $('backup-error').hidden = true;
      stopComputer();
      openBackupConfirmation({ opener: $('backup-import'), heading: backupCopy()[5], closeLabel: t('Close') });
    } catch (error) {
      if (generation === backupRead) {
        backupMessage = ({ game:9, version:10, read:11 })[error.code] ?? 8;
        renderBackup();
        $('backup-status').scrollIntoView({ block:'nearest' });
      }
    } finally { if (generation === backupRead) $('backup-import').disabled = false; }
  };
  function restoreBackup() {
    if (!backupCandidate) return false;
    const { merged, resolved } = backupPlan(backupCandidate);
    const nextPrefs = { ...prefs, ...resolved.preferences };
    try {
      // One atomic write before memory changes; the active game key is untouched.
      profileStorage.commit(nextPrefs, merged);
    } catch {
      $('backup-error').textContent = backupErrors()[12]; $('backup-error').hidden = false;
      $('backup-error').scrollIntoView({ block:'nearest' }); return false;
    }
    Object.assign(prefs, nextPrefs);
    for (const id of Object.keys(results)) delete results[id];
    Object.assign(results, merged.results);
    Object.assign(achievements, restoreProgress({ ...merged.achievements, unlockedThemes: merged.unlockedThemes }));
    preferencesSaveFailed = false;
    for (const key of ['prefs','results','achievements']) storageErrors.delete(key);
    $('storage-message').hidden = storageErrors.size === 0;
    backupMessage = 'success';
    return true;
  }
  backupDialog.addEventListener('close', () => {
    if (backupDialog.open) return;
    backupCandidate = null;
    if (backupDialog.returnValue === 'confirm') applyPreferences();
    scheduleComputer();
  });

  function renderSettings() {
    gameSettings.render(prefs.language);
    const labels = settingsDialogStrings[prefs.language] ?? settingsDialogStrings.en;
    for (const element of $('settings').querySelectorAll('[data-setting]')) {
      element.textContent = labels[element.dataset.setting];
    }
    for (const button of $('settings').querySelectorAll('[data-option]')) {
      button.setAttribute('aria-label', labels.about + t(button.dataset.option));
    }
    const error = $('settings-save-error');
    const newlyFailed = preferencesSaveFailed && error.hidden;
    error.hidden = !preferencesSaveFailed;
    if (newlyFailed) $('settings').querySelector('.settings-body').scrollTop = 0;
  }

  function applyTheme(element, id) {
    element.dataset.theme = catalogue.palette(id);
    element.dataset.gcPalette = ({ sage: 'classic', herbal: 'sage', 'night-sky': 'starry-sky' })[id] ?? id;
    const illustration = illustrations.get(id);
    if (illustration) element.dataset.scenicReward = illustration;
    else delete element.dataset.scenicReward;
  }

  function applyPreferences() {
    const root = document.documentElement;
    root.lang = prefs.language;
    root.dir = prefs.language === 'ar' ? 'rtl' : 'ltr';
    applyTheme(root, prefs.theme);
    if (prefs.contrast) {
      root.dataset.gcPalette = 'contrast';
      delete root.dataset.scenicReward;
    }
    root.toggleAttribute('data-high-contrast', prefs.contrast);
    root.toggleAttribute('data-mark-colors', prefs.markColors);
    root.dataset.textSize = prefs.large ? 'large' : 'normal';
    themeColor.content = getComputedStyle(root).getPropertyValue('--accent').trim();
    document.title = 'Gomoku — ' + t('title');
    $('game-name').textContent = document.title;
    $('contrast').setAttribute('aria-pressed', prefs.contrast);
    $('large').checked = prefs.large;
    $('language').value = prefs.language;
    markColors.checked = prefs.markColors;
    $('show-history').checked = prefs.history;
    for (const element of document.querySelectorAll('[data-t]')) element.textContent = t(element.dataset.t);
    for (const element of document.querySelectorAll('[data-label]')) element.setAttribute('aria-label', t(element.dataset.label));
    const newGameLabel = prefs.language === 'pl' ? 'Nowa gra' : t('New game');
    $('settings-button').querySelector('[data-gc-toolbar-label]').textContent = t('Settings');
    $('restart-title').textContent = newGameLabel;
    restartDialog.querySelector('button[value="start"]').textContent = newGameLabel;
    renderSettings();
    renderBackup();
    updateThemeTrigger(themeLabel(prefs.theme), t('Appearance'));
    renderFullscreen();
    renderBoard();
  }

  function createThumbnail(id) {
    const sample = [
      '.......',
      '..OX...',
      '..XXO..',
      '...O.X.'
    ];
    const thumbnail = document.createElement('span');
    thumbnail.className = 'theme-thumbnail gc-theme-preview-scene';
    thumbnail.inert = true;
    applyTheme(thumbnail, id);
    const grid = document.createElement('span');
    grid.className = 'board-grid';
    grid.style.setProperty('--size', sample[0].length);
    for (const mark of sample.join('')) {
      const cell = document.createElement('span');
      cell.className = 'cell';
      if (mark !== '.') {
        cell.dataset.mark = mark;
        cell.textContent = mark;
      }
      grid.append(cell);
    }
    thumbnail.append(grid);
    return thumbnail;
  }

  function openGallery() {
    stopComputer();
    GamesChestThemeGallery.open($('gallery'), {
      entries: themes.map(entry => {
        const [id, label, reward] = entry;
        const progress = reward && rewardProgress(achievements, reward);
        return {
          id, label: catalogue.name(label), available: available(entry),
          reward: reward && {
            goal: reward.goal, count: progress.count,
            description: t(reward.metric === 'wins' ? 'rewardWins' : 'rewardFinished'),
            extra: progress.carry && progress.count < reward.goal
              ? progress.carry >= reward.legacyGoal ? t('legacyUnlocked') : t('legacyProgress', { count: progress.carry, goal: reward.legacyGoal })
              : undefined
          }
        };
      }),
      featured: featured.map(([id]) => id), current: prefs.theme, trigger: theme,
      preview: ({ id }) => createThumbnail(id),
      choose: chooseTheme, onClose: scheduleComputer
    });
  }

  function chooseTheme(id) {
    if (!validTheme(id)) return;
    prefs.theme = id;
    save('prefs', prefs);
    applyPreferences();
  }

  function setActive(index) {
    cells[active]?.button.setAttribute('tabindex', '-1');
    cells[index].button.tabIndex = 0;
    active = index;
  }

  function buildBoard() {
    board.style.setProperty('--size', game.size);
    cells = [];
    board.replaceChildren();
    for (let row = 0; row < game.size; row++) {
      const group = document.createElement('div');
      group.setAttribute('role', 'row');
      group.className = 'board-row';
      for (let column = 0; column < game.size; column++) {
        const index = cells.length;
        const square = document.createElement('div');
        const button = document.createElement('button');
        square.className = 'square';
        square.setAttribute('role', 'gridcell');
        button.type = 'button';
        button.className = 'cell';
        button.tabIndex = -1;
        button.onfocus = () => setActive(index);
        button.onclick = event => {
          if (event.pointerType === 'touch' || (event.detail && !event.pointerType && sameDeviceTouch.matches)) {
            select(index);
          } else {
            place(index);
          }
        };
        button.onkeydown = event => {
          const targets = {
            ArrowLeft: column > 0 ? index - 1 : index,
            ArrowRight: column < game.size - 1 ? index + 1 : index,
            ArrowUp: row > 0 ? index - game.size : index,
            ArrowDown: row < game.size - 1 ? index + game.size : index
          };
          if (!Object.hasOwn(targets, event.key)) return;
          event.preventDefault();
          cells[targets[event.key]].button.focus();
        };
        square.append(button);
        group.append(square);
        cells.push({ square, button });
      }
      board.append(group);
    }
    setActive(game.last ?? Math.floor(cells.length / 2));
  }

  function squareLabel(index) {
    return t('square', {
      row: Math.floor(index / game.size) + 1,
      column: index % game.size + 1,
      mark: game.cells[index] || t('empty')
    }) + (game.line.includes(index) ? '. ' + t('winning') : '');
  }

  function paintCell(button, index) {
    const mark = game.cells[index];
    button.textContent = mark;
    button.dataset.mark = mark;
    button.classList.toggle('selected', selected === index);
    button.classList.toggle('win', game.line.includes(index));
    button.classList.toggle('last', !game.line.length && game.last === index);
    button.setAttribute('aria-label', squareLabel(index));
    button.setAttribute('aria-disabled', Boolean(mark || game.result || computerTurn()));
  }

  function resultLabel() {
    if (game.result === 'draw') return t('draw');
    if (!level) return t(game.result ? 'win' : 'turn', { mark: game.result ?? game.turn });
    if (game.result) return t(game.result === playerMark ? 'playerWin' : 'computerWin');
    return t(computerTurn() ? 'thinking' : 'playerTurn', { mark: playerMark });
  }

  const statisticKeys = ['finished', 'wins', 'losses', 'draws'];
  const currentStatistics = () => {
    const progress = currentProgress();
    return { ...FiveProgressBackup.summary(progress), ...difficultyTotals(progress.results) };
  };
  const paintProgressOverview = GamesChestProgressOverview.mount({
    trigger: $('my-progress'), dialog: $('progress-dialog'),
    metricsList: $('progress-metrics'),
  });
  const statisticsReset = createStatisticsReset('gomoku-statistics-baseline-v1', '#progress-dialog .gc-progress-overview__body',
    currentStatistics, renderProgress);

  function renderLevelStatistics(totals) {
    const number = new Intl.NumberFormat(prefs.language);
    const older = statisticKeys.map(key => totals[key]);
    const rows = [];
    for (const level of levels) {
      const counts = statisticKeys.map(key => {
        const stat = `${level}:${key}`;
        return statisticsReset.count(stat, totals[stat]);
      });
      rows.push([t(level), counts]);
      counts.forEach((value, index) => { older[index] = Math.max(0, older[index] - value); });
    }
    if (older.some(Boolean)) rows.push([t('unrecordedDifficulty'), older]);

    const body = $('progress-level-results');
    body.replaceChildren();
    for (const [label, [finished, ...outcomes]] of rows) {
      const row = body.insertRow();
      const heading = document.createElement('th');
      const completed = document.createElement('small');
      heading.scope = 'row';
      completed.textContent = t('levelFinished', { count: number.format(finished) });
      completed.setAttribute('aria-label', backupExtra()[0] + ' ' + number.format(finished));
      heading.append(label, completed);
      row.append(heading);
      for (const value of outcomes) row.insertCell().textContent = number.format(value);
    }
  }

  function renderProgress() {
    const next = rewards.find(entry => !available(entry));
    const reward = next && { name: themeLabel(next[0]), count: rewardProgress(achievements, next[2]).count,
      goal: next[2].goal, wins: next[2].metric === 'wins' };
    paintProgressOverview({
      language: prefs.language,
      primary: { kind: 'wins', count: statisticsReset.count('wins', achievements.wins.size) },
      rewards: {
        unlocked: rewards.filter(available).length, total: rewards.length,
        next: reward && { ...reward, detail: reward.wins ? backupCopy()[9] : backupExtra()[0] }
      },
      metrics: () => {
        const snapshot = currentStatistics();
        const totals = Object.fromEntries(statisticKeys.map(key => [key, statisticsReset.count(key, snapshot[key])]));
        const copy = backupCopy();
        renderLevelStatistics({ ...snapshot, ...totals });
        $('progress-level-wins').setAttribute('aria-label', copy[9]);
        $('progress-level-losses').setAttribute('aria-label', copy[10]);
        $('progress-level-draws').setAttribute('aria-label', backupExtra()[1]);
        return [[null, totals.finished], [copy[9], totals.wins], [copy[10], totals.losses], [backupExtra()[1], totals.draws]];
      }
    });
  }

  function renderBoard() {
    board.setAttribute('aria-label', t('board', { size: game.size }));
    cells.forEach(({ button, square }, index) => {
      paintCell(button, index);
      square.setAttribute('aria-selected', selected === index);
    });
    $('turn-status').textContent = resultLabel();
    const touchHint = $('touch-move-hint');
    touchHint.hidden = selected !== null || Boolean(game.result) || computerTurn();
    touchHint.textContent = touchHint.hidden ? '' : t('touchSelectSquare');
    undoButton.hidden = redoButton.hidden = !prefs.history;
    updateNewGame({
      label: prefs.language === 'pl' ? 'Nowa gra' : t('New game'),
      optionsLabel: t('newGameOptions'),
      confirmStart: session.started && !game.result
    });
    undoButton.disabled = undoFrom() < 0;
    redoButton.disabled = !future.length;
    refreshToolbar();
    renderProgress();
    confirmMove.parentElement.classList.toggle('game-ended', Boolean(game.result));
    confirmMove.textContent = game.result
      ? $('new-game').getAttribute('aria-label')
      : t('place', { mark: level ? playerMark : game.turn });
    confirmMove.disabled = !game.result && (selected === null || computerTurn());
    $('selection').hidden = selected === null;
    $('selection').textContent = selected === null ? '' : squareLabel(selected);
  }

  function select(index) {
    if (game.result || computerTurn() || game.cells[index]) return;
    selected = index;
    renderBoard();
  }

  function rememberUnlocked(progress = achievements) {
    for (const [id, , rule] of rewards) if (rewardProgress(progress, rule).unlocked) progress.unlockedThemes.add(id);
  }

  function recordFinished() {
    if (!session.outcome) return true;
    const outcome = results[gameId] ?? session.outcome;
    if (!Object.hasOwn(results, gameId)) {
      const updated = { ...results, [gameId]: outcome };
      if (!save('results', updated)) return false;
      results[gameId] = outcome;
    }
    // Replacements have a result, but completion rewards await a shared decision.
    if (outcome.reason !== 'replaced') {
      recordResult(achievements, gameId, outcome.outcome === 'win');
      rememberUnlocked();
      if (!save('achievements', serializeProgress(achievements))) return false;
    }
    return true;
  }

  function rememberLoser() {
    if (session.outcome?.outcome === 'win') lastLoserSide = 'computer';
    else if (session.outcome?.outcome === 'loss') lastLoserSide = 'player';
    else if (session.outcome?.outcome !== 'unknown') lastLoserSide = previousLoserSide;
  }

  function undoFrom() {
    if (!level) return game.moves.length - 1;
    // Each full turn begins with the player's move. Keep a computer opening on the board.
    for (let index = game.moves.length - 1; index >= 0; index--) {
      if ((index % 2 === 0 ? game.starter : otherMark(game.starter)) === playerMark) return index;
    }
    return -1;
  }

  function navigateHistory(undo) {
    if (!prefs.history) return;
    let next;
    if (undo) {
      const cut = undoFrom();
      if (cut < 0) return;
      next = restore(game.size, game.moves.slice(0, cut), game.starter, game.sliding, game.slidingMoves.slice(0, cut));
      future = [...game.moves.slice(cut), ...future];
      futureSliding = [...game.slidingMoves.slice(cut), ...futureSliding];
    } else {
      if (!future.length) return;
      const count = Math.min(future.length, level ? 2 : 1);
      next = restore(game.size, [...game.moves, ...future.slice(0, count)], game.starter, game.sliding,
        [...game.slidingMoves, ...futureSliding.slice(0, count)]);
      future = future.slice(count);
      futureSliding = futureSliding.slice(count);
    }
    stopComputer();
    updatePosition(next);
  }

  function gameSnapshot() {
    return {
      id: gameId, size: game.size, sliding: game.sliding, starter: game.starter, moves: game.moves,
      slidingMoves: game.slidingMoves, future, futureSliding, playerMark, lastLoserSide, previousLoserSide, difficulty: level,
      starterRule, activeSliding, started: session.started, outcome: session.outcome
    };
  }

  function saveGame() {
    return save('game', gameSnapshot());
  }

  function stopComputer() {
    clearTimeout(computerTimer);
    computerTimer = null;
    computerWorker?.terminate();
    computerWorker = null;
  }

  document.addEventListener('gc-welcome-open', stopComputer);
  document.addEventListener('gc-welcome-close', scheduleComputer);
  function scheduleComputer() {
    if (!computerTurn() || computerTimer !== null || computerWorker || restartDialog.open || $('gallery').open) return;
    computerTimer = setTimeout(() => {
      computerTimer = null;
      const position = game;
      const searchPosition = { ...position, sliding: activeSliding };
      const finish = move => {
        stopComputer();
        if (position !== game || !computerTurn()) return;
        const legal = Number.isInteger(move) && move >= 0 && move < game.cells.length && !game.cells[move];
        place(legal ? move : chooseMove(searchPosition, 'easy'), true);
      };
      try {
        const worker = new Worker('computer-worker.js?v=1.16.3');
        computerWorker = worker;
        worker.onmessage = event => { if (computerWorker === worker) finish(event.data); };
        const fallback = () => {
          if (computerWorker === worker) finish(chooseMove(searchPosition, level));
        };
        worker.onerror = event => {
          event.preventDefault();
          fallback();
        };
        worker.postMessage({ game: searchPosition, level });
        computerTimer = setTimeout(fallback, 5000);
      } catch {
        finish(chooseMove(searchPosition, level));
      }
    }, 180);
  }

  function place(index, byComputer = false) {
    if (computerTurn() !== byComputer) return;
    const next = play(game, index, activeSliding);
    if (!next) return;
    if (!byComputer) {
      future = [];
      futureSliding = [];
    }
    session.started = true;
    updatePosition(next);
  }

  function updatePosition(next) {
    const firstFinish = !session.outcome && next.result;
    game = next;
    if (firstFinish) window.GamesChestCoins?.submit(gameId, {result:'natural',won:game.result===playerMark});
    session.outcome ??= naturalOutcome(game, playerMark, level);
    rememberLoser();
    if (game.shift?.some(Boolean) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const [dr, dc] = game.shift;
      const step = board.getBoundingClientRect().width / game.size;
      board.animate([
        { transform: 'translate(' + (-dc * step) + 'px,' + (-dr * step) + 'px)' },
        { transform: 'translate(0,0)' }
      ], { duration: 180, easing: 'ease-out' });
    }
    selected = null;
    if (saveGame()) recordFinished();
    renderBoard();
    const victory = Boolean(game.line.length && (!level || game.result === playerMark));
    GameVictory(victory, resultLabel(), board);
    scheduleComputer();
  }

  function newGameConfig(source) {
    return {
      size: source.size, difficulty: source.difficulty, starterRule: source.starterRule,
      playerMark: source.playerMark, sliding: source.sliding
    };
  }

  function start(config) {
    const outcome = results[gameId] ?? replacementOutcome(session, level);
    const loser = outcome?.outcome === 'loss' ? 'player'
      : outcome?.outcome === 'win' ? 'computer' : lastLoserSide;
    const previousStarter = sideOf(game.starter);
    const playerStarts = config.starterRule === 'alternate'
      ? (session.started ? previousStarter === 'computer' : previousStarter === 'player')
      : loser !== 'computer';
    const next = create(config.size, playerStarts ? config.playerMark : otherMark(config.playerMark), config.sliding);
    const nextId = newId();
    const snapshot = {
      id: nextId, size: next.size, sliding: next.sliding, starter: next.starter, moves: [],
      slidingMoves: [], future: [], futureSliding: [], playerMark: config.playerMark,
      lastLoserSide: loser, previousLoserSide: loser, difficulty: config.difficulty,
      starterRule: config.starterRule, activeSliding: config.sliding, started: false, outcome: null
    };
    const nextResults = outcome ? { ...results, [gameId]: outcome } : results;
    const nextAchievements = restoreProgress(serializeProgress(achievements));
    if (outcome && outcome.reason !== 'replaced') {
      recordResult(nextAchievements, gameId, outcome.outcome === 'win');
      rememberUnlocked(nextAchievements);
    }
    try {
      profileStorage.commit({ ...prefs, ...config }, {
        results: nextResults, achievements: serializeProgress(nextAchievements),
        unlockedThemes: [...nextAchievements.unlockedThemes]
      }, snapshot);
    } catch {
      return false;
    }
    stopComputer();
    Object.assign(results, nextResults);
    Object.assign(achievements, nextAchievements);
    Object.assign(prefs, config);
    for (const key of ['game', 'prefs', 'results', 'achievements']) storageErrors.delete(key);
    $('storage-message').hidden = storageErrors.size === 0;
    preferencesSaveFailed = false;
    level = config.difficulty;
    starterRule = config.starterRule;
    activeSliding = config.sliding;
    lastLoserSide = previousLoserSide = loser;
    future = [];
    futureSliding = [];
    playerMark = config.playerMark;
    game = next;
    gameId = nextId;
    session = { started: false, outcome: null };
    selected = null;
    GameVictory(false);
    buildBoard();
    renderBoard();
    scheduleComputer();
    return true;
  }

  function renderFullscreen() {
    const active = $('game-area').classList.contains('game-fullscreen');
    const label = t(active ? 'Exit full screen' : 'Full screen');
    const button = $('fullscreen');
    button.setAttribute('aria-pressed', active);
    button.setAttribute('aria-label', label);
    button.title = label;
    $('fullscreen-label').textContent = label;
    refreshToolbar();
  }

  $('language').onchange = event => {
    prefs.language = event.target.value;
    save('prefs', prefs);
    applyPreferences();
  };
  $('large').onchange = event => {
    prefs.large = event.target.checked;
    save('prefs', prefs);
    applyPreferences();
  };
  $('contrast').onclick = () => {
    prefs.contrast = !prefs.contrast;
    save('prefs', prefs);
    applyPreferences();
  };
  const updateThemeTrigger = GamesChestThemeGallery.mountTrigger(theme, { dialog: $('gallery'), open: openGallery });
  markColors.onchange = () => {
    prefs.markColors = markColors.checked;
    save('prefs', prefs);
    applyPreferences();
  };
  $('show-history').onchange = event => {
    prefs.history = event.target.checked;
    save('prefs', prefs);
    renderBoard();
  };
  undoButton.onclick = () => navigateHistory(true);
  redoButton.onclick = () => navigateHistory(false);
  bindSettingsInfo($('restart'));
  const gameSettings = mountSettingsDialog($('settings'), {
    sharedWindow: true,
    opener: $('settings-button'),
    restoreFocus: () => GamesChestToolbar.focus($('settings-button')),
    onOpen: renderSettings,
  });
  $('settings').onclose = () => {
    backupRead++; $('backup-import').disabled = false;
  };
  $('settings-retry').onclick = () => {
    if (save('prefs', prefs)) {
      markColors.focus();
    }
  };
  const renderHelp = GamesChestHelpDialog.mount($('help'), {
    opener: $('help-button'),
    beforeOpen: () => {
      renderHelp({ heading: prefs.language === 'pl' ? 'Jak grać?' : t('How to play'), closeLabel: t('Close') });
    },
    restoreFocus: () => GamesChestToolbar.focus($('help-button')),
  });
  const difficultySlider = GamesChestLevelSlider.mount($('difficulty-field'), { id: 'difficulty' });
  function difficultyHelp() {
    const help = document.createElement('div');
    help.textContent = t('difficultyInfo');
    const list = document.createElement('ul');
    for (const value of levels) {
      const item = document.createElement('li');
      item.textContent = t(value + 'Info');
      list.append(item);
    }
    help.append(list);
    return help;
  }
  function requestNewGame(chooseOptions = false, opener = $('new-game')) {
    if (restartDialog.open) return;
    const confirmReplacement = session.started && !game.result;
    const quickStart = !chooseOptions && !confirmReplacement;
    const config = newGameConfig(prefs);
    if (quickStart && start(config)) return;
    newGameOptions.hidden = !chooseOptions;
    newGameError.hidden = !quickStart;
    const { sliding, difficulty, ...choices } = config;
    difficultySlider.set({
      label: t('difficulty'), value: difficulty, help: difficultyHelp(), helpLabel: t('newGameOptionDetails'),
      levels: levels.map(value => ({ value, label: t(value) }))
    });
    for (const [name, value] of Object.entries(choices)) restartForm.elements[name].value = String(value);
    restartForm.elements.sliding.checked = sliding;
    const warning = $('restart-message');
    warning.hidden = !confirmReplacement;
    warning.textContent = confirmReplacement ? t(session.outcome ? 'restartRecorded' : 'restartLoss') : '';
    stopComputer();
    showNewGameDialog({ opener, initialFocus: chooseOptions ? newGameOptions.querySelector(':checked') : undefined });
    restartDialog.querySelector('.gc-new-game-dialog__body').scrollTop = 0;
  }
  $('new-game').onclick = () => requestNewGame();
  $('new-size').onclick = () => requestNewGame(true, $('new-size'));
  restartForm.onsubmit = event => {
    event.preventDefault();
    if (!restartDialog.open) return;
    const form = restartForm.elements;
    const config = newGameOptions.hidden ? newGameConfig(prefs) : {
      size: Number(form.size.value), difficulty: difficultySlider.value,
      starterRule: form.starterRule.value, playerMark: form.playerMark.value, sliding: form.sliding.checked
    };
    if (start(config)) restartDialog.close();
    else {
      newGameError.hidden = false;
      newGameError.scrollIntoView({ block: 'nearest' });
    }
  };
  restartDialog.onclose = scheduleComputer;
  confirmMove.onclick = () => {
    if (game.result) requestNewGame(false, confirmMove);
    else place(selected);
  };
  const gameArea = $('game-area');
  const outsideGame = document.querySelectorAll('body > header, body > footer');
  function setFullscreen(active) {
    gameArea.classList.toggle('game-fullscreen', active);
    for (const element of outsideGame) element.inert = active;
    renderFullscreen();
  }
  bindGamePageFullscreen(document.body, { onChange: setFullscreen });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && !document.fullscreenElement &&
        gameArea.classList.contains('game-fullscreen') && !document.querySelector('dialog[open]')) {
      $('fullscreen').click();
      GamesChestToolbar.focus($('fullscreen'));
    }
  });
  document.querySelectorAll('main ~ dialog').forEach(dialog => $('game-area').append(dialog));

  document.fonts.ready.then(refreshToolbar);
  addLanguages($('language'));
  if (saveGame()) recordFinished();
  buildBoard();
  applyPreferences();
  scheduleComputer();

  window.GamesChestCoins?.configure({
    sky() {
      const entry = themes.find(item=>item[0]==='night-sky');
      const rule = entry[2];
      return {available:available(entry),reward:{goal:rule.goal,count:rewardProgress(achievements,rule).count,
        description:t(rule.metric==='wins'?'rewardWins':'rewardFinished')}};
    },
    saved:()=>read('achievements')?.unlockedThemes?.includes('night-sky'),
    grant() {
      if (!achievements.unlockedThemes.has('night-sky')) {
        achievements.unlockedThemes.add('night-sky');
        save('achievements',serializeProgress(achievements));
      }
    },
    use:()=>chooseTheme('night-sky')
  });
})();
