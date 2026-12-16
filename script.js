    const snowfall = document.getElementById("snowfall");

    function makeSnow(count = 75) {
      snowfall.replaceChildren();
      for (let i = 0; i < count; i++) {
        const flake = document.createElement("i");
        flake.className = "flake";
        flake.style.left = Math.random() * 100 + "%";
        flake.style.setProperty("--size", (2 + Math.random() * 5) + "px");
        flake.style.setProperty("--opacity", (.35 + Math.random() * .65).toFixed(2));
        flake.style.setProperty("--duration", (7 + Math.random() * 9) + "s");
        flake.style.setProperty("--delay", (-Math.random() * 15) + "s");
        flake.style.setProperty("--drift", ((Math.random() - .5) * 180) + "px");
        snowfall.appendChild(flake);
      }
    }

    makeSnow();

    document.getElementById("snowGlobe").addEventListener("click", (event) => {
      const globe = event.currentTarget;
      makeSnow(125);
      globe.classList.remove("burst");
      void globe.offsetWidth;
      globe.classList.add("burst");
    });

    const musicButton = document.getElementById("musicButton");
    const musicButtonLabel = document.getElementById("musicButtonLabel");
    const audioPlayer = document.getElementById("audioPlayer");
    const partyConfetti = document.getElementById("partyConfetti");
    const partyCopy = [
      [document.getElementById("seasonText"), "Season of <em>music and magic</em>"],
      [document.getElementById("mainHeading"), "Let’s <span>Party!</span>"],
      [document.getElementById("leftNote"), "Turn it up and dance!"],
      [document.getElementById("messageKicker"), "The dance floor is OPEN"],
      [document.getElementById("messageHeading"), "MERRY PARTY"],
      [document.getElementById("wishText"), "JOLLY TIME!"],
      [document.querySelector(".details span:nth-child(1)"), "<b>✦</b> Dance"],
      [document.querySelector(".details span:nth-child(2)"), "<b>✦</b> JOLLY"],
      [document.querySelector(".details span:nth-child(3)"), "<b>✦</b> Celebrate"],
      [document.getElementById("signature"), "With COLOR &amp; MUSIC"]
    ].map(([element, partyText]) => [element, element.innerHTML, partyText]);

    function setPartyCopy(isPartyMode) {
      for (const [element, originalText, partyText] of partyCopy) {
        element.innerHTML = isPartyMode ? partyText : originalText;
      }
      document.getElementById("greetingPanel").setAttribute(
        "aria-label",
        isPartyMode ? "Musical party greeting" : "Holiday greeting"
      );
      document.getElementById("scene").setAttribute(
        "aria-label",
        isPartyMode ? "Animated musical party scene" : "Animated holiday card"
      );
      document.getElementById("details").setAttribute(
        "aria-label",
        isPartyMode ? "Party activities" : "Holiday wishes"
      );
      document.title = isPartyMode ? "Musical Party!" : "A Holiday Wish";
    }

    function makeConfetti(count = 180) {
      const colors = ["#ff3b9d", "#ffe34d", "#00e5ff", "#9d4dff", "#ffffff"];
      partyConfetti.replaceChildren();
      for (let i = 0; i < count; i++) {
        const piece = document.createElement("i");
        piece.className = "confetti-piece";
        piece.style.setProperty("--left", Math.random() * 100 + "%");
        piece.style.setProperty("--size", (4 + Math.random() * 7) + "px");
        piece.style.setProperty("--color", colors[i % colors.length]);
        piece.style.setProperty("--duration", (3 + Math.random() * 4) + "s");
        piece.style.setProperty("--delay", (-Math.random() * 7) + "s");
        piece.style.setProperty("--drift", ((Math.random() - .5) * 180) + "px");
        partyConfetti.appendChild(piece);
      }
    }

    function startMusic() {
      if (audioPlayer.firstChild) return;

      makeConfetti();
      const player = document.createElement("iframe");
      player.title = "Beethoven Virus audio";
      player.src = "https://www.youtube-nocookie.com/embed/DtKCNJmARF0?autoplay=1&mute=0&playsinline=1";
      player.allow = "autoplay; encrypted-media";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      audioPlayer.appendChild(player);
      document.body.classList.add("party-mode");
      setPartyCopy(true);
      musicButton.setAttribute("aria-pressed", "true");
      musicButtonLabel.textContent = "Stop music";
      try {
        localStorage.setItem("holidayMusicPlaying", "true");
      } catch (_) {}
    }

    function stopMusic() {
      if (audioPlayer.firstChild) {
        audioPlayer.replaceChildren();
        document.body.classList.remove("party-mode");
        partyConfetti.replaceChildren();
        setPartyCopy(false);
        musicButton.setAttribute("aria-pressed", "false");
        musicButtonLabel.textContent = "Play Beethoven Virus";
        try {
          localStorage.setItem("holidayMusicPlaying", "false");
        } catch (_) {}
      }
    }

    function toggleMusic() {
      if (audioPlayer.firstChild) stopMusic();
      else startMusic();
    }

    musicButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleMusic();
    });

    // Browsers require a user gesture before a video/audio source can play
    // A first click or key press anywhere on the page therefore starts it
    // naturally while the button remains available for stopping.
    let hasUsedGlobalMusicGesture = false;
    function useGlobalMusicGesture(event) {
      if (event.target instanceof Element && event.target.closest("button, a, input, textarea, select")) return;
      if (hasUsedGlobalMusicGesture || audioPlayer.firstChild) return;
      hasUsedGlobalMusicGesture = true;
      startMusic();
    }

    document.addEventListener("pointerdown", useGlobalMusicGesture, { once: true });
    document.addEventListener("keydown", useGlobalMusicGesture, { once: true });

    function startMusicFromSavedPreference() {
      try {
        if (localStorage.getItem("holidayMusicPlaying") === "true") {
          startMusic();
        }
      } catch (_) {}
    }

    try {
      if (localStorage.getItem("holidayMusicPlaying") === "true") {
        document.addEventListener("pointerdown", startMusicFromSavedPreference, { once: true });
        document.addEventListener("keydown", startMusicFromSavedPreference, { once: true });
      }
    } catch (_) {}

