/*
 Hangman Game - Core Gameplay
 Support: help@rskworld.in | Phone/WhatsApp: +91 9330539277 | Website: rskworld.in
 License: MIT (see LICENSE)
 Live: https://rskworld.in/games/html5-games/hangman/index.php
 Repo: https://github.com/rskworld/Hangman
 Reference: https://github.com/rskworld/currency-exchange-api/blob/main/README.md
*/
(() => {
  const elements = {
    canvas: document.getElementById('hangman-canvas'),
    wordDisplay: document.getElementById('word-display'),
    wrongLetters: document.getElementById('wrong-letters'),
    message: document.getElementById('message'),
    keyboard: document.getElementById('keyboard'),
    newGameBtn: document.getElementById('new-game-btn'),
    hintBtn: document.getElementById('hint-btn'),
    difficultySelect: document.getElementById('difficulty-select')
  };

  const state = {
    targetWord: '',
    revealed: [],
    guessed: new Set(),
    wrong: new Set(),
    maxWrong: 6,
    gameOver: false,
    started: false
  };

  // Canvas drawing
  const ctx = elements.canvas.getContext('2d');
  function resetCanvas() {
    ctx.clearRect(0, 0, elements.canvas.width, elements.canvas.height);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    // base
    ctx.beginPath();
    ctx.moveTo(10, 190);
    ctx.lineTo(270, 190);
    ctx.stroke();
    // pole
    ctx.beginPath();
    ctx.moveTo(50, 190);
    ctx.lineTo(50, 20);
    ctx.lineTo(150, 20);
    ctx.lineTo(150, 40);
    ctx.stroke();
  }

  function drawForMistakes(n) {
    // 1: rope
    if (n >= 1) {
      ctx.beginPath();
      ctx.moveTo(150, 40);
      ctx.lineTo(150, 60);
      ctx.stroke();
    }
    // 2: head
    if (n >= 2) {
      ctx.beginPath();
      ctx.arc(150, 75, 15, 0, Math.PI * 2);
      ctx.stroke();
    }
    // 3: body
    if (n >= 3) {
      ctx.beginPath();
      ctx.moveTo(150, 90);
      ctx.lineTo(150, 135);
      ctx.stroke();
    }
    // 4: left arm
    if (n >= 4) {
      ctx.beginPath();
      ctx.moveTo(150, 100);
      ctx.lineTo(130, 120);
      ctx.stroke();
    }
    // 5: right arm
    if (n >= 5) {
      ctx.beginPath();
      ctx.moveTo(150, 100);
      ctx.lineTo(170, 120);
      ctx.stroke();
    }
    // 6: left leg
    if (n >= 6) {
      ctx.beginPath();
      ctx.moveTo(150, 135);
      ctx.lineTo(135, 165);
      ctx.stroke();
    }
    // 7: right leg (not used unless maxWrong > 6)
    if (n >= 7) {
      ctx.beginPath();
      ctx.moveTo(150, 135);
      ctx.lineTo(165, 165);
      ctx.stroke();
    }
  }

  function pickWord() {
    const difficulty = elements.difficultySelect.value || 'medium';
    return window.WordBank.getRandomWord(difficulty);
  }

  function updateWordDisplay() {
    const display = state.targetWord
      .split('')
      .map((ch, idx) => (state.revealed[idx] ? ch.toUpperCase() : '_'))
      .join(' ');
    elements.wordDisplay.textContent = display;
  }

  function updateWrongDisplay() {
    const wrong = Array.from(state.wrong).sort().join(' ');
    elements.wrongLetters.textContent = wrong ? `Wrong: ${wrong}` : '';
  }

  function setMessage(text) {
    elements.message.textContent = text || '';
  }

  function setKeyboardEnabled(enabled) {
    Array.from(elements.keyboard.querySelectorAll('button.key')).forEach(btn => {
      btn.disabled = !enabled || btn.disabled; // keep disabled if already used
    });
  }

  function createKeyboard() {
    elements.keyboard.innerHTML = '';
    for (let i = 0; i < 26; i += 1) {
      const letter = String.fromCharCode(65 + i);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'key';
      btn.textContent = letter;
      btn.addEventListener('click', () => onGuess(letter));
      elements.keyboard.appendChild(btn);
    }
  }

  function onKeydown(e) {
    if (state.gameOver) return;
    const key = (e.key || '').toUpperCase();
    if (key.length === 1 && key >= 'A' && key <= 'Z') {
      onGuess(key);
    }
  }

  function onGuess(letter) {
    if (state.gameOver) return;
    const lower = letter.toLowerCase();
    if (state.guessed.has(lower)) return;
    state.guessed.add(lower);
    // disable keyboard key
    const keyBtn = Array.from(elements.keyboard.children).find(b => b.textContent === letter);
    if (keyBtn) keyBtn.disabled = true;

    if (state.targetWord.includes(lower)) {
      state.targetWord.split('').forEach((ch, idx) => {
        if (ch === lower) state.revealed[idx] = true;
      });
      updateWordDisplay();
      if (state.revealed.every(Boolean)) {
        setMessage('You win! 🎉');
        state.gameOver = true;
        setKeyboardEnabled(false);
      }
    } else {
      state.wrong.add(letter);
      updateWrongDisplay();
      drawForMistakes(state.wrong.size);
      if (state.wrong.size >= state.maxWrong) {
        setMessage(`You lose! The word was: ${state.targetWord.toUpperCase()}`);
        state.gameOver = true;
        setKeyboardEnabled(false);
      }
    }
  }

  function doHintReveal() {
    const unrevealedIndexes = [];
    state.revealed.forEach((v, i) => { if (!v) unrevealedIndexes.push(i); });
    if (unrevealedIndexes.length === 0) return;
    const idx = unrevealedIndexes[Math.floor(Math.random() * unrevealedIndexes.length)];
    const letter = state.targetWord[idx];
    // apply as correct guess
    if (!state.guessed.has(letter)) {
      state.guessed.add(letter);
      const keyBtn = Array.from(elements.keyboard.children).find(b => b.textContent === letter.toUpperCase());
      if (keyBtn) keyBtn.disabled = true;
    }
    state.revealed[idx] = true;
    updateWordDisplay();
    setMessage(`Hint: revealed letter ${letter.toUpperCase()}`);
    if (state.revealed.every(Boolean)) {
      setMessage('You win! 🎉');
      state.gameOver = true;
      setKeyboardEnabled(false);
    }
  }

  function onHintClick() {
    if (state.gameOver) return;
    const hasUnrevealed = state.revealed.some(v => !v);
    if (!hasUnrevealed) return;
    AdManager.showInterstitial('hint').then(() => doHintReveal());
  }

  function startNewGame(showAd) {
    const start = () => {
      state.targetWord = pickWord();
      state.revealed = Array.from({ length: state.targetWord.length }, () => false);
      state.guessed.clear();
      state.wrong.clear();
      state.gameOver = false;
      resetCanvas();
      updateWordDisplay();
      updateWrongDisplay();
      createKeyboard();
      setKeyboardEnabled(true);
      setMessage('');
      state.started = true;
    };
    if (showAd) {
      AdManager.showInterstitial('new_game').then(start);
    } else {
      start();
    }
  }

  // Wire up
  elements.newGameBtn.addEventListener('click', () => startNewGame(true));
  elements.hintBtn.addEventListener('click', onHintClick);
  window.addEventListener('keydown', onKeydown);

  // Initialize
  if (window.AdManager && typeof window.AdManager.initAds === 'function') {
    window.AdManager.initAds();
  }
  startNewGame(false);
})();


