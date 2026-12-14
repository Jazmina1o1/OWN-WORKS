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
      [document.getElementById("messageKicker"), "The dance floor is open"],
      [document.getElementById("messageHeading"), "Good Vibes Only"],
      [document.getElementById("wishText"), "Dance, sing, and let the music carry you through the night!"],
      [document.querySelector(".details span:nth-child(1)"), "<b>✦</b> Dance"],
      [document.querySelector(".details span:nth-child(2)"), "<b>✦</b> Sing"],
      [document.querySelector(".details span:nth-child(3)"), "<b>✦</b> Celebrate"],
      [document.getElementById("signature"), "With love &amp; loud music"]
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
        isPartyMode ? "Animated musical party card" : "Animated holiday card"
      );
      document.getElementById("details").setAttribute(
        "aria-label",
        isPartyMode ? "Party activities" : "Holiday wishes"
      );
      document.title = isPartyMode ? "Musical Party!" : "A Holiday Wish";
    }

    function makeConfetti(count = 100) {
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

    musicButton.addEventListener("click", () => {
      if (audioPlayer.firstChild) {
        audioPlayer.replaceChildren();
        document.body.classList.remove("party-mode");
        partyConfetti.replaceChildren();
        setPartyCopy(false);
        musicButton.setAttribute("aria-pressed", "false");
        musicButtonLabel.textContent = "Play Beethoven Virus";
        return;
      }

      makeConfetti();
      const player = document.createElement("iframe");
      player.title = "Beethoven Virus audio";
      player.src = "https://www.youtube-nocookie.com/embed/DtKCNJmARF0?autoplay=1&playsinline=1";
      player.allow = "autoplay; encrypted-media";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      audioPlayer.appendChild(player);
      document.body.classList.add("party-mode");
      setPartyCopy(true);
      musicButton.setAttribute("aria-pressed", "true");
      musicButtonLabel.textContent = "Stop music";
    });
