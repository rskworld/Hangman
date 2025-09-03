/*
 Hangman Game - Word Bank
 Support: help@rskworld.in | Phone/WhatsApp: +91 9330539277 | Website: rskworld.in
 License: MIT (see LICENSE)
 Live: https://rskworld.in/games/html5-games/hangman/index.php
 Repo: https://github.com/rskworld/Hangman
 Reference: https://github.com/rskworld/currency-exchange-api/blob/main/README.md
*/
// Word pools by difficulty
(() => {
  const WORDS = {
    easy: [
      'cat', 'dog', 'bird', 'book', 'tree', 'game', 'code', 'star', 'milk', 'road', 'salt', 'chair', 'green', 'apple'
    ],
    medium: [
      'planet', 'guitar', 'winter', 'orange', 'silver', 'castle', 'rocket', 'bridge', 'forest', 'thunder', 'shadow', 'window', 'robot', 'camera'
    ],
    hard: [
      'javascript', 'hangman', 'algorithm', 'pneumonia', 'dichotomy', 'xylophone', 'zephyr', 'syndrome', 'paradox', 'quarantine', 'mnemonic', 'abyss', 'equinox', 'pharaoh'
    ]
  };

  function getRandomWord(difficulty) {
    const list = WORDS[difficulty] || WORDS.medium;
    return list[Math.floor(Math.random() * list.length)].toLowerCase();
  }

  window.WordBank = { getRandomWord };
})();


