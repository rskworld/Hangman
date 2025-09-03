<!--
 Hangman Game - HTML5/JS
 Description: Guess the word one letter at a time before the stickman gets hanged.
 Support: help@rskworld.in | Phone/WhatsApp: +91 9330539277 | Website: rskworld.in
 License: MIT (see LICENSE)
 Live: https://rskworld.in/games/html5-games/hangman/index.php
 Repo: https://github.com/rskworld/Hangman
 Reference: https://github.com/rskworld/currency-exchange-api/blob/main/README.md
-->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hangman</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div id="ad-top" class="ad-slot ad-top"></div>

  <main class="container">
    <header class="header">
      <h1>Hangman</h1>
      <div class="controls">
        <label for="difficulty-select">Difficulty:</label>
        <select id="difficulty-select">
          <option value="easy">Easy</option>
          <option value="medium" selected>Medium</option>
          <option value="hard">Hard</option>
        </select>
        <button id="new-game-btn" type="button">New Game</button>
        <button id="hint-btn" type="button">Hint</button>
      </div>
    </header>

    <section class="game">
      <canvas id="hangman-canvas" width="280" height="200" aria-label="Hangman drawing"></canvas>
      <div class="word-area">
        <div id="word-display" class="word-display" aria-live="polite"></div>
        <div id="wrong-letters" class="wrong-letters" aria-live="polite"></div>
        <div id="message" class="message" role="status"></div>
      </div>
    </section>

    <section class="keyboard-container">
      <div id="keyboard" class="keyboard" aria-label="On-screen keyboard"></div>
    </section>
  </main>

  <div id="ad-bottom" class="ad-slot ad-bottom"></div>

  <div id="interstitial" class="ad-interstitial hidden" aria-hidden="true">
    <div class="ad-dialog" role="dialog" aria-modal="true" aria-labelledby="ad-title">
      <div class="ad-header">
        <span id="ad-title">Advertisement</span>
        <button id="ad-close-btn" aria-label="Close ad">×</button>
      </div>
      <div id="ad-timer" class="ad-timer">Please wait...</div>
      <iframe id="ad-iframe" src="" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      <button id="ad-continue-btn" disabled>Continue</button>
    </div>
  </div>

  <noscript>Please enable JavaScript to play Hangman.</noscript>

  <script src="words.js"></script>
  <script src="ads.js"></script>
  <script src="game.js"></script>
</body>
</html>


