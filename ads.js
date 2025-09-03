/*
 Hangman Game - Ads Integration
 Support: help@rskworld.in | Phone/WhatsApp: +91 9330539277 | Website: rskworld.in
 License: MIT (see LICENSE)
 Live: https://rskworld.in/games/html5-games/hangman/index.php
 Repo: https://github.com/rskworld/Hangman
 Reference: https://github.com/rskworld/currency-exchange-api/blob/main/README.md
*/
(() => {
  const AD_URLS = [
    'https://www.profitableratecpm.com/mvyig4fw2?key=9d082a398f2b1455f5965c0aec8b6a0c',
    'https://www.profitableratecpm.com/i1m19wngfn?key=34eaaa4cfabf2f61d18593b4c8c8b35a',
    'https://www.profitableratecpm.com/ywsjhr2t9?key=3b24f96f1ee79daa7b229b5affab7006',
    'https://www.profitableratecpm.com/eia1pa1dty?key=160ee4de7d9f92aba968ecb88b3c1435',
    'https://www.profitableratecpm.com/z6mt31ac?key=b297a74bf4bf65b55c376be88f112f9c',
    'https://www.profitableratecpm.com/e54dji0b9g?key=d3fb0b347ba82804df12b3ec7fa01041',
    'https://www.profitableratecpm.com/imm1a4ayyq?key=bdb4e643ceacc9b3a1dc3fbf9c9f0b79'
  ];

  const ROTATE_MS = 30000; // rotate banner ads every 30s
  let topIndex = 0;
  let bottomIndex = 1;

  function injectScript(container, url) {
    if (!container) return;
    container.innerHTML = '';
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    container.appendChild(script);
  }

  function rotateBanner(containerId, getNextUrl) {
    const container = document.getElementById(containerId);
    const url = getNextUrl();
    injectScript(container, url);
  }

  function initBanners() {
    rotateBanner('ad-top', () => {
      topIndex = (topIndex + 1) % AD_URLS.length;
      return AD_URLS[topIndex];
    });
    rotateBanner('ad-bottom', () => {
      bottomIndex = (bottomIndex + 1) % AD_URLS.length;
      return AD_URLS[bottomIndex];
    });

    setInterval(() => rotateBanner('ad-top', () => {
      topIndex = (topIndex + 1) % AD_URLS.length;
      return AD_URLS[topIndex];
    }), ROTATE_MS);

    setInterval(() => rotateBanner('ad-bottom', () => {
      bottomIndex = (bottomIndex + 1) % AD_URLS.length;
      return AD_URLS[bottomIndex];
    }), ROTATE_MS);
  }

  function showInterstitial(triggerName, waitSeconds = 5) {
    return new Promise((resolve) => {
      const overlay = document.getElementById('interstitial');
      const iframe = document.getElementById('ad-iframe');
      const timerEl = document.getElementById('ad-timer');
      const closeBtn = document.getElementById('ad-close-btn');
      const continueBtn = document.getElementById('ad-continue-btn');
      if (!overlay || !iframe || !timerEl || !continueBtn || !closeBtn) {
        resolve();
        return;
      }

      const adUrl = AD_URLS[Math.floor(Math.random() * AD_URLS.length)];
      iframe.src = adUrl;

      overlay.classList.remove('hidden');
      overlay.setAttribute('aria-hidden', 'false');
      continueBtn.disabled = true;
      closeBtn.disabled = true;

      let secondsLeft = waitSeconds;
      timerEl.textContent = `Ad will be skippable in ${secondsLeft}s`;
      const tick = setInterval(() => {
        secondsLeft -= 1;
        if (secondsLeft <= 0) {
          clearInterval(tick);
          continueBtn.disabled = false;
          closeBtn.disabled = false;
          timerEl.textContent = 'You can continue now.';
        } else {
          timerEl.textContent = `Ad will be skippable in ${secondsLeft}s`;
        }
      }, 1000);

      function cleanup() {
        overlay.classList.add('hidden');
        overlay.setAttribute('aria-hidden', 'true');
        iframe.src = 'about:blank';
        continueBtn.disabled = true;
        closeBtn.disabled = true;
        continueBtn.removeEventListener('click', onContinue);
        closeBtn.removeEventListener('click', onContinue);
      }

      function onContinue() {
        cleanup();
        resolve();
      }

      continueBtn.addEventListener('click', onContinue);
      closeBtn.addEventListener('click', onContinue);
    });
  }

  function initAds() {
    initBanners();
  }

  window.AdManager = { initAds, showInterstitial };
})();


