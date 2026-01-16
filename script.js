    // Antwoorden
    const antwoorden = [
      { text: "Ja, absoluut.", tone: "positief" },
      { text: "Zeker weten.", tone: "positief" },
      { text: "De sterren staan gunstig.", tone: "positief" },
      { text: "Grote kans van wel.", tone: "positief" },

      { text: "Nee, liever niet.", tone: "negatief" },
      { text: "Ik zou er niet op rekenen.", tone: "negatief" },
      { text: "Het ziet er niet goed uit.", tone: "negatief" },
      { text: "Nee, dat gaat 'm niet worden.", tone: "negatief" },

      { text: "Misschien… vraag later nog eens.", tone: "neutraal" },
      { text: "Onzeker. Volg je gevoel.", tone: "neutraal" },
      { text: "Het kan beide kanten op.", tone: "neutraal" },
      { text: "Nu nog niet duidelijk.", tone: "neutraal" }
    ];

    // DOM elementen
    const startPanel = document.getElementById("startPanel");
    const resultPanel = document.getElementById("resultPanel");

    const vraagInput = document.getElementById("vraagInput");
    const voorspelBtn = document.getElementById("voorspelBtn");
    const opnieuwBtn = document.getElementById("opnieuwBtn");

    const warning = document.getElementById("warning");

    const toonVraag = document.getElementById("toonVraag");
    const toonAntwoord = document.getElementById("toonAntwoord");
    const resultBox = document.getElementById("resultBox");

    // Bonus: voorkom hetzelfde antwoord 2x achter elkaar
    let lastAnswerIndex = -1;

    function showPanel(panelToShow) {
      // simpele overgang: active + show class
      // 1) verberg beide (active uit)
      startPanel.classList.remove("active", "show");
      resultPanel.classList.remove("active", "show");

      // 2) zet juiste panel active
      panelToShow.classList.add("active");

      // 3) kleine delay zodat transition zichtbaar wordt
      setTimeout(() => panelToShow.classList.add("show"), 10);
    }

    function getRandomAnswerIndex() {
      let index = Math.floor(Math.random() * antwoorden.length);

      // zolang het dezelfde is als vorige, opnieuw rollen
      if (antwoorden.length > 1) {
        while (index === lastAnswerIndex) {
          index = Math.floor(Math.random() * antwoorden.length);
        }
      }
      return index;
    }

    function isValidQuestion(q) {
      // simpele validatie: niet leeg + minimaal 2 tekens
      return q.trim().length >= 2;
    }

    // Startanimatie: startpanel zichtbaar maken
    showPanel(startPanel);

    voorspelBtn.addEventListener("click", () => {
      const vraag = vraagInput.value;

      // if/else: check of vraag geldig is
      if (!isValidQuestion(vraag)) {
        warning.style.display = "block";
        return; // blijf op hetzelfde scherm
      } else {
        warning.style.display = "none";
      }

      // randomness + array
      const index = getRandomAnswerIndex();
      lastAnswerIndex = index;

      const gekozen = antwoorden[index];

      // DOM manipulatie: vraag + antwoord tonen
      toonVraag.textContent = `Jouw vraag: "${vraag.trim()}"`;
      toonAntwoord.textContent = gekozen.text;

      // Bonus: styling op basis van toon
      resultBox.classList.remove("positief", "negatief", "neutraal");
      resultBox.classList.add(gekozen.tone);

      // naar resultaat scherm
      showPanel(resultPanel);
    });

    opnieuwBtn.addEventListener("click", () => {
      // terug naar start
      vraagInput.value = "";        // opnieuw beginnen: input leeg
      warning.style.display = "none";
      showPanel(startPanel);

      // focus terug in input (fijn voor UX)
      vraagInput.focus();
    });