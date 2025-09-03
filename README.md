# Hangman

A simple HTML5/JavaScript Hangman game. Guess the word one letter at a time before the stickman gets hanged. Includes difficulty levels, hint system, on-screen keyboard, and an ads system (rotating banner + interstitial on new game and hint).

Repository: https://github.com/rskworld/Hangman

## Live Demo
- https://rskworld.in/games/html5-games/hangman/index.php

## Features
- Random word generator per difficulty (Easy / Medium / Hard)
- Hint system (reveals a random unrevealed letter)
- On-screen keyboard and physical keyboard support
- Rotating banner ads (top & bottom)
- Interstitial ads shown on New Game and before Hint

## Tech Stack
- JavaScript, HTML5, CSS3

## Getting Started
1. Place the project under your web server root (e.g., Laragon/XAMPP):
   - Path example: `C:/laragon/www/games/html5-games/hangman/game`
2. Open in browser via your local server:
   - Example URL: `http://localhost/html5-games/hangman/game/index.php`

## Project Structure
- `index.php` — main HTML entry with UI and ad containers
- `style.css` — styles for layout, keyboard, and ad overlays
- `game.js` — core Hangman gameplay (drawing, input, win/lose)
- `words.js` — word banks per difficulty (easy/medium/hard)
- `ads.js` — rotating banner ads and interstitial logic
- `LICENSE` — MIT license
- `README.md` — this file

## Ads Integration
The game loads banner and interstitial ads using external URLs.

Ad URLs (rotated):
- https://www.profitableratecpm.com/mvyig4fw2?key=9d082a398f2b1455f5965c0aec8b6a0c
- https://www.profitableratecpm.com/i1m19wngfn?key=34eaaa4cfabf2f61d18593b4c8c8b35a
- https://www.profitableratecpm.com/ywsjhr2t9?key=3b24f96f1ee79daa7b229b5affab7006
- https://www.profitableratecpm.com/eia1pa1dty?key=160ee4de7d9f92aba968ecb88b3c1435
- https://www.profitableratecpm.com/z6mt31ac?key=b297a74bf4bf65b55c376be88f112f9c
- https://www.profitableratecpm.com/e54dji0b9g?key=d3fb0b347ba82804df12b3ec7fa01041
- https://www.profitableratecpm.com/imm1a4ayyq?key=bdb4e643ceacc9b3a1dc3fbf9c9f0b79

## Configuration
- Difficulty: set from the UI dropdown (default: Medium)
- Words: edit lists in `words.js`
- Banner rotation interval: `ROTATE_MS` in `ads.js` (default 30s)
- Interstitial wait time: parameter `waitSeconds` in `AdManager.showInterstitial` (default 5s)

## Contact / Professional Support
For professional support, custom implementations, or enterprise solutions:
- Email: help@rskworld.in
- Phone/WhatsApp: +91 9330539277
- Website: rskworld.in

## References
- Repo: https://github.com/rskworld/Hangman
- Reference: https://github.com/rskworld/currency-exchange-api/blob/main/README.md

## License
MIT License — see `LICENSE` for details.

