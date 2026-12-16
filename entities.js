
(() => {
  const canvas = document.getElementById("background");
  const ctx = canvas.getContext("2d");

  // HTML GAME INTERFACE
  const gameUI = document.getElementById("game-ui");
  const dialogueBox = document.getElementById("dialogue-box");
  const dialogueText = document.getElementById("dialogue-text");
  const skipDialogueButton = document.getElementById("skip-dialogue");
  const nodeCount = document.getElementById("node-count");
  const nodeCounter = document.getElementById("node-counter");
  // Remove the old numbered HTML squares if present.
  document.getElementById("lever-labels")?.remove();
  skipDialogueButton.addEventListener("click", event => {
    event.stopPropagation();
    skipStoryDialogue();
  });

  // SIMON SAYS HTML INTERFACE
  const simonUI = document.getElementById("simon-puzzle");
  const simonInstruction = document.getElementById("simon-instruction");
  const simonProgress = document.getElementById("simon-progress");
  const simonButtons = simonUI.querySelectorAll(".simon-key");
  const basementChoice = document.getElementById("basement-choice");

  // VICTORY MODAL
  const victoryModal = document.createElement("div");
  victoryModal.hidden = true;
  victoryModal.setAttribute("role", "dialog");
  victoryModal.setAttribute("aria-modal", "true");
  victoryModal.setAttribute("aria-label", "Game completed");

  victoryModal.style.cssText =
    "position:absolute;inset:0;z-index:30;background:rgba(8,11,18,.88);display:none;align-items:center;justify-content:center;text-align:center;font-family:'Press Start 2P',monospace;color:#bde8ff";

  victoryModal.innerHTML = `
    <div style="width:85%;padding:5%;background:#101625;border:3px solid #76b8dc;box-shadow:4px 4px 0 #080b12;line-height:1.8">
      <h2 style="font-size:clamp(10px,2.5vw,32px)">CONGRATS!</h2>
      <p style="font-size:clamp(8px,1.5vw,20px)">You beat the game!</p>
      <p style="font-size:clamp(7px,1vw,14px)">7/7 NODES COLLECTED</p>
    </div>
  `;
  const completedModalContent = victoryModal.innerHTML;

  document.getElementById("game-container").appendChild(victoryModal);
  const creditsOverlay = document.createElement("div");
  creditsOverlay.hidden = true;
  creditsOverlay.setAttribute("role", "region");
  creditsOverlay.setAttribute("aria-label", "Credits and references");
  creditsOverlay.style.cssText =
    "position:absolute;inset:0;z-index:40;display:none;overflow:hidden;background:#000;color:#ff3030;font-family:'Press Start 2P',monospace;text-align:center";
  const creditsContent = document.createElement("div");
  creditsContent.style.cssText =
    "position:absolute;top:0;left:7%;width:86%;font-size:clamp(5px,1.1vw,12px);line-height:2.2";
  creditsContent.innerHTML = `
    <h1 style="font-size:1.6em;margin:0 0 2em">Credits and References</h1>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Programming &amp; Game Development</h2>
      <p>Ammu Nair<br>Raina Mariyam</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Visual Art &amp; UI Design</h2>
      <p>Frey Bremus</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Game Concept &amp; Puzzle Design</h2>
      <p>Ammu Nair, Raina Mariyam &amp; Frey Bremus</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">AI-Assisted Development</h2>
      <p>ChatGPT &amp; GitHub Copilot — brainstorming, debugging, code assistance</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Storyline</h2>
      <p>Frey Bremus &amp; Ammu Nair</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Dialogue</h2>
      <p>Ammu Nair</p>
    </section>
    <section style="margin-bottom:2.5em">
      <h2 style="font-size:1.15em">Literary Inspiration</h2>
      <p>“The First Sally, or The Trap of Gargantius” from <em>The Cyberiad</em> by Stanisław Lem.</p>
      <p><em>Frankenstein</em> by Mary Shelley</p>
    </section>
  `;
  creditsOverlay.appendChild(creditsContent);
  const skipCreditsButton = document.createElement("button");
  skipCreditsButton.type = "button";
  skipCreditsButton.textContent = "SKIP CREDITS";
  skipCreditsButton.style.cssText =
    "position:absolute;right:4%;bottom:4%;z-index:1;padding:.7em;background:#000;border:2px solid #ff3030;color:#ff3030;font-family:'Press Start 2P',monospace;font-size:clamp(5px,.8vw,10px);cursor:pointer";
  creditsOverlay.appendChild(skipCreditsButton);
  document.getElementById("game-container").appendChild(creditsOverlay);
  const memoryCard = document.createElement("div");
  memoryCard.hidden = true;
  memoryCard.setAttribute("role", "status");
  memoryCard.setAttribute("aria-live", "polite");
  memoryCard.style.cssText =
    "position:absolute;inset:0;z-index:35;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8%;padding:8%;background:#071b3a;border:3px solid #3978c5;box-shadow:inset 0 0 0 3px #102e5c;color:#bde8ff;font-family:'Press Start 2P',monospace;text-align:center;line-height:1.8;opacity:0;transition:opacity 180ms ease";
  const memoryCardTitle = document.createElement("h1");
  memoryCardTitle.style.cssText = "margin:0;color:#72baff;font-size:clamp(14px,5cqw,40px)";
  const memoryCardText = document.createElement("p");
  memoryCardText.style.cssText = "margin:0;font-size:clamp(7px,1.3cqw,14px)";
  const memoryCardPrompt = document.createElement("p");
  memoryCardPrompt.textContent = "PRESS E TO CONTINUE";
  memoryCardPrompt.style.cssText = "margin:0;color:#72baff;font-size:clamp(6px,1cqw,11px)";
  memoryCard.append(memoryCardTitle, memoryCardText, memoryCardPrompt);
  document.getElementById("game-container").appendChild(memoryCard);
  nodeCount.nextSibling.textContent = "/2";

  const normalCounterStyle = nodeCounter.style.cssText;
  const normalCountStyle = nodeCount.style.cssText;
  let finalNodeRevealed = false;
  let finalRevealAt = 0;
  let finalGlitchStart = 0;
  let finalGlitchUntil = 0;
  function winGame() {
    if (totalNodes === 6) {
      if (!finalNodeRevealed && !finalRevealAt) {
        finalRevealAt = performance.now() + 3000;
      }
      return;
    }
    if (totalNodes < 7 || !ceilingHatchOpened || victoryAt !== null) return;
    gameWon = true;
    keys.clear();
    dialogueBox.classList.add("hidden");
    victoryModal.hidden = false;
    victoryModal.style.display = "flex";
  }

  const WIDTH = 256;
  const HEIGHT = 128;

  // BACKGROUND ANIMATION
  const BG_COLUMNS = 8;
  const BG_FRAMES = 87;
  const BG_HOLD = 26;
  const BG_DURATION = 60;
  const BASEMENT_ENDING_DURATION = 500;
  const BASEMENT_FADE_DURATION = 700;
  const ENDING_FLASH_DURATION = 110;
  const ENDING_FLASH_INTERVAL = 55;
  const ENDING_FADE_DURATION = 700;
  const ESCAPE_MESSAGE_DURATION = 3000;
  const MEMORY_CARD_FADE_DURATION = 220;

  // PLAYER SPRITES
  const SPRITE_SIZE = 64;
  const SPRITE_COLUMNS = 8;
  const BIGGER_COLUMNS = 8;
  const RED_BIGGER_COLUMNS = 6;
  const DEATH_CUTSCENE_FRAME_COUNT = 10;
  const DEATH_CUTSCENE_FRAME_DURATION = 150;
  const OUTSIDE_GLITCH_DURATION = 165;
  const OUTSIDE_GLITCH_INTERVAL = 55;
  const OUTSIDE_FADE_DURATION = 1200;

  // IDLE ANIMATIONS
  const IDLE_FRAMES = 7;
  const BIGGER_IDLE_FRAMES = 6;
  const IDLE_DURATION = 150;

  // LEFT ANIMATION
  const LEFT_START = 8;
  const LEFT_END = 11;
  const LEFT_LOOP_END = 12;

  const LEFT_RELEASE_START = 12;
  const LEFT_RELEASE_END = 15;

  const BIGGER_LEFT_RELEASE_START = 11;
  const BIGGER_LEFT_RELEASE_END = 12;

  // RIGHT ANIMATION
  const RIGHT_START = 16;
  const RIGHT_END = 19;
  const RIGHT_LOOP_END = 20;

  const RIGHT_RELEASE_START = 21;
  const RIGHT_RELEASE_END = 22;

  const BIGGER_RIGHT_RELEASE_START = 21;
  const BIGGER_RIGHT_RELEASE_END = 23;

  // UP ANIMATION
  const BIGGER_UP_START = 24;
  const BIGGER_UP_END = 27;
  const BIGGER_UP_LOOP_END = 28;

  const BIGGER_UP_RELEASE_START = 29;
  const BIGGER_UP_RELEASE_END = 31;

  // DOWN ANIMATION
  const BIGGER_DOWN_START = 32;
  const BIGGER_DOWN_END = 37;
  const BIGGER_DOWN_LOOP_END = 38;

  const BIGGER_DOWN_RELEASE_START = 39;
  const BIGGER_DOWN_RELEASE_END = 41;

  // SPEED SETTINGS
  const SPEED = 65;
  const SPRINT_MULTIPLIER = 1.5;
  let sprintTutorialPending = false;
  let sprintUnlocked = false;
  let postTutorialNodeHintRoom = null;
  const NODE_SPEED = 55;
  const NODE_ESCAPE_RANGE = 70;
  const ABSORB_DURATION = 400;
  const ROOM_FRAME_DURATION = 300;
  const NODE_IDLE_DURATION = 250;

  const keys = new Set();

  // LEVER RIDDLES: shuffle once per page refresh.
  const leverRiddles = [
    { answer: 2, text: "Pick any number, multiply it by 3, add 6, divide by 3, and subtract the number you started with. What number am I?" },
    { answer: 4, text: "I am the only number in English whose value matches the exact number of letters in my name. What number am I?" },
    { answer: 1, text: "When multiplied by anything, everything stays the same. What number am I?" },
    { answer: 3, text: "I am the sides on a triangle, the wheels on a tricycle, and the little pigs who built houses. What number am I?" }
  ];
  // Shuffle until no riddle answer matches its lever position.
  do {
    for (let i = leverRiddles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [leverRiddles[i], leverRiddles[j]] = [leverRiddles[j], leverRiddles[i]];
    }
  } while (leverRiddles.some((riddle, index) => riddle.answer === index + 1));

  // LEVER PULL ANIMATION AND RIDDLE ANSWER ORDER
  const LEVER_FRAME_DURATION = 150;
  const leverFrames = [3, 3, 3, 3];
  let leverPull = null;
  let leverProgress = 0;
  const CAGE_FRAME_DURATION = 150;
  let cageOpeningAt = null;
  let cageOpen = false;

  function updateCage(now) {
    if (cageOpen || cageOpeningAt === null ||
        now - cageOpeningAt < 4 * CAGE_FRAME_DURATION) return;
    cageOpen = true;
    const room = rooms.rightLower;
    room.nodeX = 223;
    room.nodeY = HEIGHT - 16;
    room.nodeDirection = "left";
    room.nodeRunDirection = -1;
    room.nodeAnimationStart = now;
  }
  let leverFeedback = "";
  let leverFeedbackUntil = 0;

  function pullLever(now) {
    const index = getNearbyLever();
    if (index < 0 || leverPull || leverProgress >= leverRiddles.length || leverFrames[index] === 1) return;
    const correct = leverRiddles[index].answer === leverProgress + 1;
    leverFrames[index] = 3;
    leverPull = { index, correct, start: now, frames: correct ? [3, 2, 1] : [3, 2, 1, 2, 3] };
    leverFeedback = "";
  }

  function updateLeverPull(now) {
    if (!leverPull) return;
    const { index, correct, start, frames } = leverPull;
    const step = Math.floor((now - start) / LEVER_FRAME_DURATION);
    leverFrames[index] = frames[Math.min(step, frames.length - 1)];
    if (step < frames.length) return;

    // Hold the final sprite permanently until another deliberate pull.
    leverFrames[index] = correct ? 1 : 3;
    leverPull = null;
    if (correct) {
      leverProgress++;
      if (leverProgress === leverRiddles.length) cageOpeningAt = now;
      leverFeedback = leverProgress === leverRiddles.length
        ? "All four answers are correct!"
        : "Correct! Solve the next riddle.";
    } else {
      leverFeedback = "Incorrect lever. Try again!";
    }
    leverFeedbackUntil = now + 1800;
  }

  // Reveal a riddle when the player character approaches a lever.
  function getNearbyLever() {
    if (currentRoom !== "rightLower") return -1;

    const centerX = playerX + playerSize() / 2;
    const centerY = playerY + SPRITE_SIZE / 2;
    if (centerY < 88 || centerY > 120) return -1;

    const leverCenters = [32, 80, 128, 176];
    return leverCenters.findIndex(x => Math.abs(centerX - x) < 24);
  }

  // SIMON SAYS PUZZLE
  const SIMON_KEYS = ["KeyW", "KeyA", "KeyS", "KeyD"];
  const SIMON_LENGTH = 5;
  const SIMON_SPEED = 800;

  let simonActive = false;
  let simonSequence = [];
  let simonIndex = 0;
  let simonStart = 0;
  let simonPhase = "watch";
  let simonFlash = "";
  let simonFlashUntil = 0;

  function openSimonPuzzle(now) {
    simonActive = true;
    simonUI.hidden = false;
    simonFlash = "";
    simonFlashUntil = 0;
    simonProgress.replaceChildren();

    for (let i = 0; i < SIMON_LENGTH; i++) {
      const dot = document.createElement("div");
      dot.className = "simon-dot";
      simonProgress.appendChild(dot);
    }

    simonSequence = Array.from(
      { length: SIMON_LENGTH },
      () => SIMON_KEYS[
        Math.floor(Math.random() * SIMON_KEYS.length)
      ]
    );

    simonIndex = 0;
    simonStart = now;
    simonPhase = "watch";

    keys.clear();

    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");
  }

  function updateSimon(now) {
    if (
      simonPhase === "watch" &&
      now - simonStart >= 1000 + SIMON_LENGTH * SIMON_SPEED
    ) {
      simonPhase = "repeat";

    } else if (
      simonPhase === "wrong" &&
      now - simonStart >= 1500
    ) {
      simonIndex = 0;
      simonPhase = "watch";
      simonStart = now;

    } else if (
      simonPhase === "success" &&
      now - simonStart >= 1000
    ) {
      simonActive = false;
      simonUI.hidden = true;
      keys.clear();

      startAbsorption(rooms.right, now);
    }
  }

  function handleSimonKey(event) {
    event.preventDefault();

    if (event.repeat || simonPhase !== "repeat") return;

    const arrowKeys = {
      ArrowUp: "KeyW",
      ArrowLeft: "KeyA",
      ArrowDown: "KeyS",
      ArrowRight: "KeyD"
    };

    const code = arrowKeys[event.code] || event.code;

    if (!SIMON_KEYS.includes(code)) return;

    simonFlash = code;
    simonFlashUntil = performance.now() + 180;

    if (code === simonSequence[simonIndex]) {
      simonIndex++;

      if (simonIndex === simonSequence.length) {
        simonPhase = "success";
        simonStart = performance.now();
      }

    } else {
      simonPhase = "wrong";
      simonStart = performance.now();
    }
  }

  // UPDATE SIMON SAYS HTML
  function drawSimonPuzzle(now) {
    let instruction = "";
    let activeKey = "";

    if (simonPhase === "watch") {
      instruction = "Memorize the sequence";

      const elapsed = now - simonStart - 1000;
      const index = Math.floor(elapsed / SIMON_SPEED);

      if (
        elapsed >= 0 &&
        index < simonSequence.length &&
        elapsed % SIMON_SPEED < 550
      ) {
        activeKey = simonSequence[index];
      }

    } else if (simonPhase === "repeat") {
      instruction = "Repeat the sequence";

      if (now < simonFlashUntil) {
        activeKey = simonFlash;
      }

    } else if (simonPhase === "wrong") {
      instruction = "Incorrect! Try again.";

    } else if (simonPhase === "success") {
      instruction = "";

      if (now < simonFlashUntil) {
        activeKey = simonFlash;
      }
    }

    simonInstruction.textContent = instruction;

    simonUI.classList.toggle(
      "wrong",
      simonPhase === "wrong"
    );

    simonButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.key === activeKey
      );
    });

    Array.from(simonProgress.children).forEach((dot, i) => {
      dot.classList.toggle("correct", i < simonIndex);
    });
  }

  // LOAD IMAGES
  function loadImage(path) {
    const image = new Image();

    image.onerror = () => {
      console.error("Could not load:", path);
    };

    image.src = path;
    return image;
  }

  const hatchSheet = loadImage("images/Hatch.png");

  const background = loadImage(
    "images/Background.png"
  );

  const redBackground = loadImage(
    "images/Red Background.png"
  );

  const basementBackground = loadImage(
    "images/Basement.png"
  );

  const outsideBackground = loadImage(
    "images/Outside.png"
  );

  const playerSheet = loadImage(
    "images/Player Sprite.png"
  );

  const biggerPlayerSheet = loadImage(
    "images/Bigger Player Sprite.png"
  );

  const redBiggerPlayerSheet = loadImage(
    "images/Red Bigger Player Sprite.png"
  );

  const deathCutsceneSheet = loadImage(
    "images/Death Cutscene.png"
  );

  const roomSheet = loadImage(
    "images/Left and Right Node Room.png"
  );

  const leftSectionSheet = loadImage(
    "images/Left Section.png"
  );

  const rightSectionSheet = loadImage(
    "images/Right Section.png"
  );

  const nodeSheet = loadImage(
  "images/Real Node.png"
);

const leverCageSheet = loadImage(
  "images/Lever & Cage.png"
);

const movingNodeSheet = loadImage(
  "images/Node Movement.png"
);

  const puzzleBackground = loadImage(
    "images/Shapes Puzzle.png"
  );

  const shapesSheet = loadImage(
    "images/Shapes.png"
  );

  const jigsawSheet = loadImage(
    "images/Jigsaw Puzzle.png"
  );

  const jigsawPiecesSheet = loadImage(
    "images/Puzzle Pieces.png"
  );

  // RHYTHM PUZZLE (TOP RIGHT)
  const RHYTHM_COLORS = ["#65d99b", "#ff7777", "#f5d76e", "#72baff"];
  const RHYTHM_COUNT = 10;
  const RHYTHM_PASS = 5;
  const RHYTHM_WINDOW = 650;
  const RHYTHM_TRAVEL = 1400;
  let rhythmActive = false;
  let rhythmWaiting = false;
  let rhythmNotes = [];
  let rhythmStart = 0;
  let rhythmNextSpawn = 500;
  let rhythmHits = 0;
  let rhythmFeedback = "";
  let rhythmFeedbackUntil = 0;
  let rhythmResult = "";
  let rhythmResultAt = 0;
  // HTML rhythm overlay (no canvas drawing required).
  const rhythmUI = document.createElement("div");
  rhythmUI.id = "rhythm-puzzle";
  rhythmUI.style.cssText = "position:absolute;inset:0;z-index:22;display:none;flex-direction:column;align-items:center;justify-content:space-evenly;background:#101625;color:#bde8ff;font-family:'Press Start 2P',monospace;font-size:clamp(8px,1.25vw,20px);text-align:center;box-sizing:border-box;user-select:none;cursor:default";
  rhythmUI.innerHTML = `
    <div>CLICK THE MATCHING COLOR IN THE WHITE ZONE!</div>
    <div id="rhythm-score"></div>
    <div id="rhythm-track" style="position:relative;width:80%;height:54%;display:grid;grid-template-columns:repeat(4,1fr);overflow:hidden;border:2px solid #47617b;box-sizing:border-box"></div>
    <div id="rhythm-buttons" style="width:80%;height:18%;display:grid;grid-template-columns:repeat(4,1fr);gap:4px"></div>
    <div id="rhythm-feedback" style="min-height:1.3em"></div>`;
  document.getElementById("game-container").appendChild(rhythmUI);
  const rhythmTrack = rhythmUI.querySelector("#rhythm-track");
  const rhythmScore = rhythmUI.querySelector("#rhythm-score");
  const rhythmStatus = rhythmUI.querySelector("#rhythm-feedback");
  const rhythmButtons = RHYTHM_COLORS.map((color, lane) => {
    const column = document.createElement("div");
    column.style.cssText = `background:${lane % 2 ? "#202c40" : "#182235"};border-right:1px solid #47617b`;
    rhythmTrack.appendChild(column);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", ["Green", "Red", "Yellow", "Blue"][lane]);
    button.style.cssText = `background:${color};border:3px solid #ffffff80;box-shadow:0 3px 0 #080b12;cursor:pointer;min-width:0;padding:0;touch-action:manipulation`;
    button.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      event.preventDefault();
      handleRhythmClick(lane);
    });
    rhythmUI.querySelector("#rhythm-buttons").appendChild(button);
    return button;
  });
  const rhythmLine = document.createElement("div");
  rhythmLine.style.cssText = "position:absolute;top:66%;left:0;right:0;height:24%;background:#ffffff20;border-top:2px solid white;border-bottom:2px solid white;box-sizing:border-box;z-index:2;pointer-events:none";
  rhythmTrack.appendChild(rhythmLine);
  const rhythmNoteLayer = document.createElement("div");
  rhythmNoteLayer.style.cssText = "position:absolute;inset:0;pointer-events:none";
  rhythmTrack.appendChild(rhythmNoteLayer);
  const rhythmIntro = document.createElement("div");
  rhythmIntro.style.cssText = "position:absolute;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8%;padding:8%;box-sizing:border-box;background:#101625;line-height:1.8";
  rhythmIntro.innerHTML = `<div style="color:#72d9ff">HOW TO PLAY</div><div>Click the matching colored button when a falling note enters the highlighted zone.</div><div>Hit 5 notes to complete the puzzle.</div><div style="color:#72d9ff">[E to continue]</div>`;
  rhythmUI.appendChild(rhythmIntro);
  let rhythmFlashLane = -1;

  function openRhythmPuzzle(now = performance.now(), showInstructions = true) {
    rhythmWaiting = showInstructions;
    rhythmIntro.style.display = rhythmWaiting ? "flex" : "none";
    rhythmActive = true;
    rhythmUI.style.display = "flex";
    rhythmFlashLane = -1;
    rhythmStart = now;
    rhythmHits = 0;
    rhythmResult = "";
    rhythmFeedback = "";
    rhythmFeedbackUntil = 0;
    rhythmNotes = Array.from({length: RHYTHM_COUNT}, (_, i) => ({
      lane: Math.floor(Math.random() * 4),
      time: null,
      state: "queued"
    }));
    rhythmNoteLayer.replaceChildren();
    for (const note of rhythmNotes) {
      note.element = document.createElement("div");
      note.element.style.cssText = `position:absolute;left:${note.lane * 25 + 4}%;width:17%;height:10%;background:${RHYTHM_COLORS[note.lane]};border:2px solid #ffffff80;box-sizing:border-box;transform:translateY(-50%);display:none`;
      rhythmNoteLayer.appendChild(note.element);
    }
    rhythmNextSpawn = 500;
    keys.clear();
    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");
  }

  function handleRhythmClick(lane) {
    if (!rhythmActive || rhythmWaiting || rhythmResult) return;
    rhythmFlashLane = lane;
    const now = performance.now();
    const elapsed = now - rhythmStart;
    const note = rhythmNotes.filter(n => n.state === "pending" && n.lane === lane &&
      Math.abs(n.time - elapsed) <= RHYTHM_WINDOW)
      .sort((a,b) => Math.abs(a.time-elapsed)-Math.abs(b.time-elapsed))[0];
    if (note) {
      note.state = "hit";
      rhythmHits++;
      rhythmFeedback = "NICE!";
      if (rhythmHits >= RHYTHM_PASS) {
        rhythmResult = "success";
        rhythmResultAt = now;
      }
    } else {
      rhythmFeedback = "MISS!";
    }
    rhythmFeedbackUntil = now + 350;
  }

  function updateRhythmPuzzle(now) {
    if (rhythmWaiting) return;
    if (rhythmResult) {
      if (now < rhythmResultAt + 1600) return;
      if (rhythmResult === "retry") {
        openRhythmPuzzle(now, false);
      } else {
        rhythmActive = false;
        rhythmUI.style.display = "none";
        keys.clear();
        nodeCounter.classList.remove("hidden");
        showMemoryCard(
          "LOVE",
          "You see a memory of a group of friends sitting around a campfire. One of them plays the guitar while the others listen, sharing a moment of warmth and connection.",
          () => {
            if (totalNodes >= 6) winGame();
            else if (level > 1) showMessage("Node collected!");
          }
        );
      }
      return;
    }
    for (const note of rhythmNotes) {
      if (note.state === "pending" && now - rhythmStart > note.time + RHYTHM_WINDOW) {
        note.state = "miss";
        rhythmFeedback = "MISS!";
        rhythmFeedbackUntil = now + 350;
      }
    }
    const elapsed = now - rhythmStart;
    const pending = rhythmNotes.filter(n => n.state === "pending").length;
    const next = rhythmNotes.find(n => n.state === "queued");
    if (next && pending < RHYTHM_PASS - rhythmHits && elapsed >= rhythmNextSpawn) {
      next.state = "pending";
      next.time = elapsed + RHYTHM_TRAVEL;
      rhythmNextSpawn = elapsed + 1000;
    }
    if (rhythmHits >= RHYTHM_PASS || rhythmNotes.every(n => n.state === "hit" || n.state === "miss")) {
      rhythmResult = rhythmHits >= RHYTHM_PASS ? "success" : "retry";
      rhythmResultAt = now;
    }
  }

  function drawRhythmPuzzle(now) {
    if (rhythmWaiting) return;
    const elapsed = now - rhythmStart;
    rhythmScore.textContent = `HITS: ${rhythmHits}/${RHYTHM_PASS}`;
    for (const note of rhythmNotes) {
      if (note.state !== "pending") {
        note.element.style.display = "none";
        continue;
      }
      const y = 78 - (note.time - elapsed) * 78 / RHYTHM_TRAVEL;
      note.element.style.display = rhythmResult !== "retry" && note.state === "pending" && y >= -5 && y <= 100 ? "block" : "none";
      note.element.style.top = `${y}%`;
    }
    const flashing = now < rhythmFeedbackUntil;
    rhythmButtons.forEach((button, lane) => {
      button.style.filter = flashing && lane === rhythmFlashLane ? "brightness(1.4)" : "none";
    });
    rhythmStatus.textContent = rhythmResult === "success" ? "" : rhythmResult === "retry" ? "TRY AGAIN!" : flashing ? rhythmFeedback : "GET READY!";
    rhythmStatus.style.color = rhythmResult === "success" || (!rhythmResult && flashing && rhythmFeedback === "NICE!") ? "#65d99b" : rhythmResult === "retry" || (flashing && rhythmFeedback === "MISS!") ? "#ff7777" : "#bde8ff";
  }

  // TARGET PUZZLE
  const targetSheet = loadImage(
    "images/Target & Crosshair.png"
  );

  const TARGET_SIZE = 64;
  const TARGET_COUNT = 5;

  let targetActive = false;
  let targets = [];
  let targetPointer = null;
  let targetPixels = null;
  let targetFrameSize = 0;
  let targetCursorBefore = "";
  let targetTouchBefore = "";
  let targetMissUntil = 0;

  // HTML TARGET PUZZLE INSTRUCTIONS
  const targetHUD = document.createElement("div");
  targetHUD.style.cssText = "position:absolute;left:0;right:0;top:0;height:17.1875%;z-index:20;pointer-events:none;background:#101625;color:#bde8ff;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12%;font-family:'Press Start 2P',monospace;font-size:clamp(8px,1.7vw,26px);text-align:center;line-height:1.3";
  const targetInstruction = document.createElement("div");
  targetInstruction.textContent = "HIT THE CENTER!";
  const targetProgress = document.createElement("div");
  targetHUD.append(targetInstruction, targetProgress);
  document.getElementById("game-container").appendChild(targetHUD);

  // START TARGET PUZZLE
  function openTargetPuzzle() {
    targetActive = true;
    targetHUD.style.display = "flex";

    keys.clear();

    targetPointer = null;
    targetMissUntil = 0;

    targetCursorBefore = canvas.style.cursor;
    targetTouchBefore = canvas.style.touchAction;

    canvas.style.cursor = "none";
    canvas.style.touchAction = "none";

    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");

    targets = Array.from(
      { length: TARGET_COUNT },
      (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 24 + Math.random() * 12;

        return {
          x: 28 + i * 50,
          y: i % 2 ? 92 : 48,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed
        };
      }
    );
  }

  // READ TARGET SPRITE PIXELS
  function prepareTargetPixels() {
    if (targetPixels) return true;

    if (
      !targetSheet.complete ||
      !targetSheet.naturalWidth
    ) {
      return false;
    }

    targetFrameSize = targetSheet.naturalWidth / 2;

    const buffer = document.createElement("canvas");

    buffer.width = targetFrameSize;
    buffer.height = targetSheet.naturalHeight;

    const pixelCtx = buffer.getContext("2d");

    pixelCtx.drawImage(targetSheet, 0, 0);

    targetPixels = pixelCtx.getImageData(
      0,
      0,
      buffer.width,
      buffer.height
    ).data;

    return true;
  }

  // MOVE TARGETS AROUND THE ROOM
  function updateTargetPuzzle(delta) {
    const half = TARGET_SIZE / 2;

    for (const target of targets) {
      target.x += target.vx * delta;
      target.y += target.vy * delta;

      // BOUNCE OFF LEFT AND RIGHT WALLS
      if (
        target.x < half ||
        target.x > WIDTH - half
      ) {
        target.x = Math.max(
          half,
          Math.min(WIDTH - half, target.x)
        );

        target.vx *= -1;
      }

      // BOUNCE OFF TOP AND BOTTOM WALLS
      if (
        target.y < 22 + half ||
        target.y > HEIGHT - half
      ) {
        target.y = Math.max(
          22 + half,
          Math.min(HEIGHT - half, target.y)
        );

        target.vy *= -1;
      }
    }
  }

  // DRAW TARGET PUZZLE
  function drawTargetPuzzle(now) {
    drawBackground(now);

    ctx.save();

    ctx.imageSmoothingEnabled = false;

    // UPDATE CRISP HTML INSTRUCTIONS
    targetProgress.style.color = now < targetMissUntil ? "#ff7777" : "#ffffff";
    targetProgress.textContent = now < targetMissUntil
      ? "HIT RED OR YELLOW!"
      : `${TARGET_COUNT - targets.length}/${TARGET_COUNT} TARGETS`;

    if (prepareTargetPixels()) {
      // DRAW MOVING TARGETS
      for (const target of targets) {
        ctx.drawImage(
          targetSheet,
          0,
          0,
          targetFrameSize,
          targetSheet.naturalHeight,
          Math.round(target.x - TARGET_SIZE / 2),
          Math.round(target.y - TARGET_SIZE / 2),
          TARGET_SIZE,
          TARGET_SIZE
        );
      }

      // DRAW CROSSHAIR CURSOR
      if (targetPointer) {
        ctx.drawImage(
          targetSheet,
          targetFrameSize,
          0,
          targetFrameSize,
          targetSheet.naturalHeight,
          Math.round(targetPointer.x - targetFrameSize / 2),
          Math.round(targetPointer.y - targetSheet.naturalHeight / 2),
          targetFrameSize,
          targetSheet.naturalHeight
        );
      }

    } else {
      ctx.fillText(
        "Loading target artwork...",
        WIDTH / 2,
        HEIGHT / 2
      );
    }

    ctx.restore();
  }

  // TRACK CROSSHAIR POSITION
  canvas.addEventListener("pointermove", event => {
    if (targetActive) {
      targetPointer = getPuzzlePointer(event);
    }
  });

  canvas.addEventListener("pointerleave", () => {
    targetPointer = null;
  });

  // COMPLETE TARGET PUZZLE
  function completeTargetPuzzle() {
    targetActive = false;
    targetHUD.style.display = "none";
    targetPointer = null;

    canvas.style.cursor = targetCursorBefore;
    canvas.style.touchAction = targetTouchBefore;

    keys.clear();

    nodeCounter.classList.remove("hidden");

    showMemoryCard(
      "JUSTICE",
      "You see a memory of a security guard risking his life as he tries to shoot at something...",
      () => {
        if (totalNodes >= 6) {
          leftDoorOpened = true;
          rightDoorOpened = true;
          winGame();
        } else {
          if (level > 1) showMessage("Node collected!");
        }
      }
    );
  }

  // CHECK TARGET CLICKS
  canvas.addEventListener("pointerdown", event => {
    if (
      !targetActive ||
      event.button !== 0 ||
      !prepareTargetPixels()
    ) {
      return;
    }

    event.preventDefault();

    const pointer = getPuzzlePointer(event);

    targetPointer = pointer;

    for (let i = targets.length - 1; i >= 0; i--) {
      const target = targets[i];

      const x = Math.floor(
        (
          pointer.x -
          Math.round(target.x - TARGET_SIZE / 2)
        ) * targetFrameSize / TARGET_SIZE
      );

      const y = Math.floor(
        (
          pointer.y -
          Math.round(target.y - TARGET_SIZE / 2)
        ) * targetSheet.naturalHeight / TARGET_SIZE
      );

      // CHECK IF CLICK IS INSIDE TARGET SPRITE
      if (
        x < 0 ||
        x >= targetFrameSize ||
        y < 0 ||
        y >= targetSheet.naturalHeight
      ) {
        continue;
      }

      const offset =
        (y * targetFrameSize + x) * 4;

      const [r, g, b, a] =
        targetPixels.subarray(offset, offset + 4);

      // IGNORE TRANSPARENT PIXELS
      if (a < 128) continue;

      // ACCEPT RED AND YELLOW PIXELS
      const isRed = r > g + 25 && r > b + 25;
      const isYellow = r > b + 25 && g > b + 25;

      if (isRed || isYellow) {
        targets.splice(i, 1);

        if (targets.length === 0) {
          completeTargetPuzzle();
        }

        return;
      }

      break;
    }

    // INCORRECT CLICK
    targetMissUntil = performance.now() + 650;
  });

  // ROOM VARIABLES
  let roomEnteredAt = 0;
  let leftDoorOpened = false;
  let rightDoorOpened = false;

  const rooms = {
    left: {
      nodeX: 125,
      nodeY: 95,
      collected: false,
      absorbing: false,
      absorbStart: 0,
      doorX: 15
    },

    right: {
      nodeX: 125,
      nodeY: 95,
      collected: false,
      absorbing: false,
      absorbStart: 0,
      doorX: 235
    }
  };

  // ADDITIONAL SECTION ROOMS AND NODES
  for (const side of ["left", "right"]) {
    for (const floor of ["Upper", "Lower"]) {
      rooms[side + floor] = {
        nodeX: 125,
        nodeY: 95,
        collected: false,
        absorbing: false,
        absorbStart: 0
      };
    }
  }

  // ONLY USE THE BLUE FRAMES
  const sectionRooms = {
    leftSection: {
      side: "left",
      frame: 0
    },

    leftUpper: {
      side: "left",
      frame: 2
    },

    leftLower: {
      side: "left",
      frame: 4
    },

    rightSection: {
      side: "right",
      frame: 0
    },

    rightUpper: {
      side: "right",
      frame: 2
    },

    rightLower: {
      side: "right",
      frame: 4
    }
  };

  // GAME VARIABLES
  let gameStarted = false;
  let creditsActive = false;
  let creditsAnimation = null;
  let memoryCardActive = false;
  let memoryCardFading = false;
  let memoryCardFadeUntil = 0;
  let memoryCardNext = null;
  let currentRoom = "center";
  let groundHatchOpened = false;
  let ceilingHatchOpened = false;
  let basementActive = false;
  let basementTransition = null;
  let basementKillCompleted = false;
  let outsideScene = false;
  let outsideSceneStartedAt = 0;
  let outsidePullApartStartedAt = null;
  let outsideFadeStartedAt = null;
  let escapePlayerStartY = 0;
  let basementEndingFrame = 0;
  let basementEndingUntil = 0;
  let endingFlashStartedAt = 0;
  let endingFlashUntil = 0;
  let escapeMessageUntil = 0;
  let victoryAt = null;

  let playerX = 96;
  let playerY = 77;
  let facing = "right";

  let nodesCollected = 0;
  let level = 1;
  let totalNodes = 0;
  let gameWon = false;

  let backgroundFrame = 0;
  let backgroundFinished = false;
  let backgroundTime = 0;

  let idleTime = 0;
  let spriteMode = "idle";
  let spriteFrame = 0;
  let lastTime = 0;

  let message = "";
  let messageUntil = 0;
  let lastDoorInteraction = 0;
  let nextLevelAt = null;

  const DOOR_BREAK_DURATION = 800;

  // Slow red alarm pulse across the entire game, including the HTML UI.
  const alarmOverlay = document.createElement("div");
  alarmOverlay.setAttribute("aria-hidden", "true");
  alarmOverlay.style.cssText = "position:absolute;inset:0;z-index:25;pointer-events:none;background:#ff2020;opacity:0";
  document.getElementById("game-container").appendChild(alarmOverlay);
  const basementFadeOverlay = document.createElement("div");
  basementFadeOverlay.setAttribute("aria-hidden", "true");
  basementFadeOverlay.style.cssText = "position:absolute;inset:0;z-index:28;pointer-events:none;background:#000;opacity:0";
  document.getElementById("game-container").appendChild(basementFadeOverlay);
  let alarmStartedAt = null;
  let exploreAfterAlarm = false;
  const ALARM_PERIOD = 2400;
  const ALARM_DURATION = ALARM_PERIOD * 3;

  function updateAlarm(now) {
    const elapsed = alarmStartedAt === null ? ALARM_DURATION : now - alarmStartedAt;
    const active = !gameWon && elapsed >= 0 && elapsed < ALARM_DURATION;
    alarmOverlay.style.opacity = active
      ? String(0.35 * (1 - Math.cos(2 * Math.PI * elapsed / ALARM_PERIOD)) / 2)
      : "0";
    if (exploreAfterAlarm && !gameWon && elapsed >= ALARM_DURATION) {
      exploreAfterAlarm = false;
      showMessage("Explore the section and collect nodes!");
    }
  }

  // TUTORIAL VARIABLES
  let storyPhase = "intro";
  let secondGrowthFlashUntil = 0;
  let secondGrowthDone = false;
  const INTRO_WAIT_DURATION = 3000;
  let introStartedAt = null;
  let storyLines = [];
  let storyNext = null;
  const STORY_LETTER_DURATION = 35;
  let storyLineStartedAt = 0;
  let storyLineRevealed = false;
  const normalDialogueStyle = dialogueBox.style.cssText;
  let basementDialogueActive = false;

  function storySpeak(lines, next) {
    if (storyLines.length) {
      storyLines.push(...lines);
      if (next) storyNext = next;
      return;
    }
    storyLines = lines;
    storyLineStartedAt = performance.now();
    storyLineRevealed = false;
    storyNext = next;
  }

  function advanceStory() {
    if (!storyLines.length) return;
    const line = storyLines[0];
    const lineLength = line.startsWith("*") && line.endsWith("*")
      ? line.length - 2
      : line.length;
    if (!storyLineRevealed && performance.now() - storyLineStartedAt < lineLength * STORY_LETTER_DURATION) {
      storyLineRevealed = true;
      return;
    }
    storyLines.shift();
    storyLineStartedAt = performance.now();
    storyLineRevealed = false;
    if (!storyLines.length) {
      const next = storyNext;
      storyNext = null;
      if (next) next();
    }
  }

  function skipStoryDialogue() {
    if (!storyLines.length) return;
    storyLines = [];
    storyLineRevealed = false;
    const next = storyNext;
    storyNext = null;
    skipDialogueButton.hidden = true;
    if (next) next();
  }

  let tutorialStep = 0;
  let tutorialMoved = false;

  let verticalTutorialMoved = false;
  let verticalTutorialShownAt = null;
  let doorTutorialComplete = false;

  // SHAPES PUZZLE VARIABLES
  let puzzleActive = false;
  let puzzleShapes = [];
  let draggedShape = null;
  let dragPointer = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  const SHAPE_SIZE = 34;

  // JIGSAW PUZZLE VARIABLES
  let jigsawActive = false;
  let jigsawPieces = [];
  let draggedJigsawPiece = null;
  let jigsawPointer = null;
  let jigsawDragOffsetX = 0;
  let jigsawDragOffsetY = 0;
  let jigsawSolvedAt = null;
  let jigsawAlphaPixels = null;

  const JIGSAW_COLUMNS = 6;
  const JIGSAW_ROWS = 3;
  const JIGSAW_SOURCE_TILE = 64;
  const JIGSAW_PIECE_COUNT = JIGSAW_COLUMNS * JIGSAW_ROWS;
  // Top-left positions where each crop's colored pixels align with the hidden target panel.
  const JIGSAW_PIXEL_TARGETS = [
    { x: 4, y: 6 }, { x: 43, y: 7 }, { x: 77, y: 1 },
    { x: 115, y: 4 }, { x: 149, y: 4 }, { x: 186, y: 1 },
    { x: 6, y: 36 }, { x: 41, y: 34 }, { x: 77, y: 29 },
    { x: 119, y: 36 }, { x: 153, y: 33 }, { x: 186, y: 33 },
    { x: 6, y: 60 }, { x: 44, y: 64 }, { x: 77, y: 60 },
    { x: 112, y: 64 }, { x: 151, y: 61 }, { x: 189, y: 64 }
  ];
  const JIGSAW_PIXEL_SNAP_TOLERANCE = 4;
  const JIGSAW_PIECE_WIDTH = JIGSAW_SOURCE_TILE;
  const JIGSAW_PIECE_HEIGHT = JIGSAW_SOURCE_TILE;

  const shapeNames = [
    "square",
    "circle",
    "diamond",
    "star"
  ];

  // OPEN SHAPES PUZZLE
  function openShapesPuzzle() {
    puzzleActive = true;

    keys.clear();

    draggedShape = null;
    dragPointer = null;

    const positions = [
      { x: 32, y: 80 },
      { x: 96, y: 98 },
      { x: 160, y: 80 },
      { x: 224, y: 98 }
    ];

    // RANDOMIZE STARTING POSITIONS
    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [positions[i], positions[j]] =
        [positions[j], positions[i]];
    }

    puzzleShapes = shapeNames.map((name, index) => ({
      name: name,
      index: index,
      x: positions[index].x,
      y: positions[index].y,
      startX: positions[index].x,
      startY: positions[index].y,
      placed: false
    }));

    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");

    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";
  }

  // DRAW SHAPES PUZZLE
  function drawShapesPuzzle() {
    ctx.imageSmoothingEnabled = false;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    ctx.fillStyle = "#302337";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    if (
      puzzleBackground.complete &&
      puzzleBackground.naturalWidth
    ) {
      ctx.drawImage(
        puzzleBackground,
        0,
        0,
        WIDTH,
        HEIGHT
      );
    }

    for (const shape of puzzleShapes) {
      if (shape !== draggedShape) {
        drawPuzzleShape(shape);
      }
    }

    if (draggedShape) {
      drawPuzzleShape(draggedShape);
    }
  }

  // DRAW INDIVIDUAL SHAPE
  function drawPuzzleShape(shape) {
    if (
      !shapesSheet.complete ||
      !shapesSheet.naturalWidth
    ) {
      return;
    }

    const frameWidth = shapesSheet.naturalWidth / 4;
    const frameHeight = shapesSheet.naturalHeight;

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
      shapesSheet,
      shape.index * frameWidth,
      0,
      frameWidth,
      frameHeight,
      Math.round(shape.x - SHAPE_SIZE / 2),
      Math.round(shape.y - SHAPE_SIZE / 2),
      SHAPE_SIZE,
      SHAPE_SIZE
    );
  }

  // CONVERT MOUSE POSITION TO CANVAS POSITION
  function getPuzzlePointer(event) {
    const rect = canvas.getBoundingClientRect();

    return {
      x: (event.clientX - rect.left) *
        WIDTH / rect.width,

      y: (event.clientY - rect.top) *
        HEIGHT / rect.height
    };
  }

  // CHECK CORRECT SHAPE REGION
  function isCorrectShapePosition(shape) {
    const quarterWidth = WIDTH / 4;

    const regionStart =
      shape.index * quarterWidth;

    const regionEnd =
      regionStart + quarterWidth;

    return (
      shape.x >= regionStart &&
      shape.x < regionEnd &&
      shape.y >= 0 &&
      shape.y < HEIGHT / 3
    );
  }

  // SNAP SHAPE INTO ITS HOLE
  function snapShape(shape) {
    const targetX = [
      26.5,
      94,
      163,
      230
    ];

    shape.x = targetX[shape.index];
    shape.y = 26;
    shape.placed = true;
  }

  // FINISH SHAPES PUZZLE
  function completeShapesPuzzle() {
    puzzleActive = false;

    draggedShape = null;
    dragPointer = null;

    keys.clear();

    canvas.style.cursor = "pointer";
    canvas.style.touchAction = "";

    nodeCounter.classList.remove("hidden");

    startAbsorption(
      rooms.left,
      performance.now()
    );

  }

  // START DRAGGING
  canvas.addEventListener("pointerdown", event => {
    if (!puzzleActive || draggedShape) return;

    if (event.button !== 0) return;

    event.preventDefault();

    const pointer = getPuzzlePointer(event);

    for (let i = puzzleShapes.length - 1; i >= 0; i--) {
      const shape = puzzleShapes[i];

      if (shape.placed) continue;

      const insideShape =
        Math.abs(pointer.x - shape.x) <= SHAPE_SIZE / 2 &&
        Math.abs(pointer.y - shape.y) <= SHAPE_SIZE / 2;

      if (insideShape) {
        draggedShape = shape;
        dragPointer = event.pointerId;

        dragOffsetX = pointer.x - shape.x;
        dragOffsetY = pointer.y - shape.y;

        canvas.style.cursor = "grabbing";

        canvas.setPointerCapture(event.pointerId);

        break;
      }
    }
  });

  // MOVE DRAGGED SHAPE
  canvas.addEventListener("pointermove", event => {
    if (
      !puzzleActive ||
      !draggedShape ||
      event.pointerId !== dragPointer
    ) {
      return;
    }

    event.preventDefault();

    const pointer = getPuzzlePointer(event);

    draggedShape.x = Math.max(
      SHAPE_SIZE / 2,
      Math.min(
        WIDTH - SHAPE_SIZE / 2,
        pointer.x - dragOffsetX
      )
    );

    draggedShape.y = Math.max(
      SHAPE_SIZE / 2,
      Math.min(
        HEIGHT - SHAPE_SIZE / 2,
        pointer.y - dragOffsetY
      )
    );
  });

  // DROP SHAPE
  canvas.addEventListener("pointerup", event => {
    if (
      !puzzleActive ||
      !draggedShape ||
      event.pointerId !== dragPointer
    ) {
      return;
    }

    event.preventDefault();

    if (isCorrectShapePosition(draggedShape)) {
      snapShape(draggedShape);

    } else {
      draggedShape.x = draggedShape.startX;
      draggedShape.y = draggedShape.startY;
    }

    draggedShape = null;
    dragPointer = null;

    canvas.style.cursor = "grab";

    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (puzzleShapes.every(shape => shape.placed)) {
      completeShapesPuzzle();
    }
  });

  // CANCEL DRAGGING
  canvas.addEventListener("pointercancel", event => {
    if (
      !puzzleActive ||
      !draggedShape ||
      event.pointerId !== dragPointer
    ) {
      return;
    }

    draggedShape.x = draggedShape.startX;
    draggedShape.y = draggedShape.startY;

    draggedShape = null;
    dragPointer = null;

    canvas.style.cursor = "grab";
  });

  // OPEN JIGSAW PUZZLE
  function openJigsawPuzzle() {
    jigsawActive = true;
    jigsawSolvedAt = null;
    draggedJigsawPiece = null;
    jigsawPointer = null;
    keys.clear();

    const positions = Array.from({ length: JIGSAW_PIECE_COUNT }, () => ({
      x: JIGSAW_PIECE_WIDTH / 2 +
        Math.random() * (WIDTH - JIGSAW_PIECE_WIDTH),
      y: JIGSAW_PIECE_HEIGHT / 2 +
        Math.random() * (HEIGHT - JIGSAW_PIECE_HEIGHT)
    }));

    jigsawPieces = positions.map((position, index) => ({
      index,
      x: position.x,
      y: position.y,
      placed: false
    }));

    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");
    canvas.style.cursor = "grab";
    canvas.style.touchAction = "none";
  }

  // DRAW JIGSAW PUZZLE
  function drawJigsawPuzzle() {
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    if (jigsawSolvedAt !== null) {
      if (jigsawSheet.complete && jigsawSheet.naturalWidth) {
        ctx.drawImage(jigsawSheet, 0, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
      }
      return;
    }

    if (jigsawSheet.complete && jigsawSheet.naturalWidth >= WIDTH * 3) {
      ctx.drawImage(jigsawSheet, WIDTH * 2, 0, WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT);
    }

    for (const piece of jigsawPieces) {
      if (piece.placed) drawJigsawPiece(piece);
    }
    for (const piece of jigsawPieces) {
      if (!piece.placed && piece !== draggedJigsawPiece) drawJigsawPiece(piece);
    }
    if (draggedJigsawPiece) drawJigsawPiece(draggedJigsawPiece);
  }

  function drawJigsawPiece(piece) {
    if (!jigsawPiecesSheet.complete || !jigsawPiecesSheet.naturalWidth) return;

    const sourceX = (piece.index % JIGSAW_COLUMNS) * JIGSAW_SOURCE_TILE;
    const sourceY = Math.floor(piece.index / JIGSAW_COLUMNS) * JIGSAW_SOURCE_TILE;
    ctx.drawImage(
      jigsawPiecesSheet,
      sourceX,
      sourceY,
      JIGSAW_SOURCE_TILE,
      JIGSAW_SOURCE_TILE,
      piece.x - JIGSAW_PIECE_WIDTH / 2,
      piece.y - JIGSAW_PIECE_HEIGHT / 2,
      JIGSAW_PIECE_WIDTH,
      JIGSAW_PIECE_HEIGHT
    );
  }

  function prepareJigsawAlphaPixels() {
    if (jigsawAlphaPixels) return true;
    if (!jigsawPiecesSheet.complete || !jigsawPiecesSheet.naturalWidth) return false;

    const pixelCanvas = document.createElement("canvas");
    pixelCanvas.width = jigsawPiecesSheet.naturalWidth;
    pixelCanvas.height = jigsawPiecesSheet.naturalHeight;
    const pixelCtx = pixelCanvas.getContext("2d");
    if (!pixelCtx) {
      console.error("Could not read jigsaw piece pixels for hit testing.");
      return false;
    }

    pixelCtx.drawImage(jigsawPiecesSheet, 0, 0);
    jigsawAlphaPixels = pixelCtx.getImageData(
      0,
      0,
      pixelCanvas.width,
      pixelCanvas.height
    ).data;
    return true;
  }

  function isJigsawPieceAtPointer(piece, pointer) {
    const left = piece.x - JIGSAW_PIECE_WIDTH / 2;
    const top = piece.y - JIGSAW_PIECE_HEIGHT / 2;
    const localX = Math.floor(pointer.x - left);
    const localY = Math.floor(pointer.y - top);
    if (
      localX < 0 ||
      localX >= JIGSAW_PIECE_WIDTH ||
      localY < 0 ||
      localY >= JIGSAW_PIECE_HEIGHT
    ) {
      return false;
    }

    const sourceX = (piece.index % JIGSAW_COLUMNS) * JIGSAW_SOURCE_TILE;
    const sourceY = Math.floor(piece.index / JIGSAW_COLUMNS) * JIGSAW_SOURCE_TILE;
    const pixelIndex =
      ((sourceY + localY) * jigsawPiecesSheet.naturalWidth + sourceX + localX) * 4 + 3;
    return jigsawAlphaPixels[pixelIndex] > 0;
  }

  function completeJigsawPuzzle() {
    jigsawActive = false;
    jigsawSolvedAt = null;
    draggedJigsawPiece = null;
    jigsawPointer = null;
    keys.clear();
    canvas.style.cursor = "pointer";
    canvas.style.touchAction = "";
    nodeCounter.classList.remove("hidden");
    showMemoryCard(
      "CURIOSITY",
      "You see a memory of an intern creating a new chemical, fascinated by her discovery and curious about what it might do.",
      () => finishAbsorption(rooms.leftUpper)
    );
  }

  // DRAG JIGSAW PIECES
  canvas.addEventListener("pointerdown", event => {
    if (!jigsawActive || jigsawSolvedAt !== null || draggedJigsawPiece) return;
    if (event.button !== 0) return;

    event.preventDefault();
    const pointer = getPuzzlePointer(event);
    if (!prepareJigsawAlphaPixels()) return;

    for (let i = jigsawPieces.length - 1; i >= 0; i--) {
      const piece = jigsawPieces[i];
      if (piece.placed) continue;

      if (isJigsawPieceAtPointer(piece, pointer)) {
        draggedJigsawPiece = piece;
        jigsawPointer = event.pointerId;
        jigsawDragOffsetX = pointer.x - piece.x;
        jigsawDragOffsetY = pointer.y - piece.y;
        canvas.style.cursor = "grabbing";
        canvas.setPointerCapture(event.pointerId);
        break;
      }
    }
  });

  canvas.addEventListener("pointermove", event => {
    if (
      !jigsawActive ||
      !draggedJigsawPiece ||
      event.pointerId !== jigsawPointer
    ) {
      return;
    }

    event.preventDefault();
    const pointer = getPuzzlePointer(event);
    draggedJigsawPiece.x = Math.max(
      0,
      Math.min(WIDTH, pointer.x - jigsawDragOffsetX)
    );
    draggedJigsawPiece.y = Math.max(
      0,
      Math.min(HEIGHT, pointer.y - jigsawDragOffsetY)
    );
  });

  canvas.addEventListener("pointerup", event => {
    if (
      !jigsawActive ||
      !draggedJigsawPiece ||
      event.pointerId !== jigsawPointer
    ) {
      return;
    }

    event.preventDefault();
    const target = JIGSAW_PIXEL_TARGETS[draggedJigsawPiece.index];
    const pieceLeft = draggedJigsawPiece.x - JIGSAW_PIECE_WIDTH / 2;
    const pieceTop = draggedJigsawPiece.y - JIGSAW_PIECE_HEIGHT / 2;
    const distanceX = pieceLeft - target.x;
    const distanceY = pieceTop - target.y;

    if (
      Math.abs(distanceX) <= JIGSAW_PIXEL_SNAP_TOLERANCE &&
      Math.abs(distanceY) <= JIGSAW_PIXEL_SNAP_TOLERANCE
    ) {
      draggedJigsawPiece.x = target.x + JIGSAW_PIECE_WIDTH / 2;
      draggedJigsawPiece.y = target.y + JIGSAW_PIECE_HEIGHT / 2;
      draggedJigsawPiece.placed = true;
    }

    draggedJigsawPiece = null;
    jigsawPointer = null;
    canvas.style.cursor = "grab";
    if (canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }

    if (jigsawPieces.every(piece => piece.placed)) {
      jigsawSolvedAt = performance.now() + 1500;
    }
  });

  canvas.addEventListener("pointercancel", event => {
    if (
      !jigsawActive ||
      !draggedJigsawPiece ||
      event.pointerId !== jigsawPointer
    ) {
      return;
    }

    draggedJigsawPiece = null;
    jigsawPointer = null;
    canvas.style.cursor = "grab";
  });

  // PLAYER SIZE
  function playerSize() {
    return SPRITE_SIZE;
  }

  function playerNearHatch(x, y) {
    const centerX = playerX + playerSize() / 2;
    const centerY = playerY + playerSize() / 2;
    return (
      Math.abs(centerX - (x + 32)) <= 32 &&
      Math.abs(centerY - (y + 32)) <= 48
    );
  }

  // CHECK WHETHER PLAYER HAS TRANSFORMED
  function isBigger() {
    return level > 1 || (nodesCollected >= 2 && storyPhase !== "awaitGrowth");
  }

  // SHOW DIALOGUE MESSAGE
  function showMessage(text) {
    message = text;
    messageUntil = performance.now() + 4000;
  }

  function showMemoryCard(title, text, next) {
    const guiltTheme = title === "Guilt.";
    memoryCardActive = true;
    memoryCardFading = false;
    memoryCardFadeUntil = 0;
    memoryCardNext = next;
    memoryCard.style.backgroundColor = guiltTheme ? "#080000" : "#071b3a";
    memoryCard.style.borderColor = guiltTheme ? "#e32636" : "#3978c5";
    memoryCard.style.boxShadow = guiltTheme
      ? "inset 0 0 0 3px #4a1018"
      : "inset 0 0 0 3px #102e5c";
    memoryCard.style.color = guiltTheme ? "#ff3030" : "#bde8ff";
    memoryCardTitle.style.color = guiltTheme ? "#ff3030" : "#72baff";
    memoryCardPrompt.style.color = guiltTheme ? "#ff3030" : "#72baff";
    memoryCardTitle.textContent = title;
    memoryCardText.textContent = text;
    memoryCard.hidden = false;
    memoryCard.style.display = "flex";
    memoryCard.style.opacity = "0";
    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");
    keys.clear();
    requestAnimationFrame(() => {
      if (memoryCardActive) memoryCard.style.opacity = "1";
    });
  }

  function dismissMemoryCard() {
    if (!memoryCardActive || memoryCardFading) return;
    memoryCardFading = true;
    memoryCardFadeUntil = performance.now() + MEMORY_CARD_FADE_DURATION;
    memoryCard.style.opacity = "0";
  }

  function finishMemoryCard() {
    const next = memoryCardNext;
    memoryCardActive = false;
    memoryCardFading = false;
    memoryCardNext = null;
    memoryCard.hidden = true;
    memoryCard.style.display = "none";
    memoryCard.style.opacity = "0";
    if (next) next();
  }

  function renderStoryDialogue(now) {
    skipDialogueButton.hidden = false;
    const line = storyLines[0];
    const isNarration = line.startsWith("*") && line.endsWith("*");
    const isAllyResponse = line.startsWith("Ally:");
    const isOutsideDialogue = outsideScene && basementDialogueActive;
    const text = isNarration ? line.slice(1, -1) : line;
    const count = storyLineRevealed
      ? text.length
      : Math.max(0, Math.floor((now - storyLineStartedAt) / STORY_LETTER_DURATION));
    const visible = text.slice(0, count);
    const emphasized = ["go into different rooms and collect nodes", "complete puzzles"];
    const ranges = emphasized.map(phrase => ({ start: text.indexOf(phrase), length: phrase.length }))
      .filter(range => range.start >= 0).sort((a, b) => a.start - b.start);
    const fragment = document.createDocumentFragment();
    if (isNarration) {
      const narration = document.createElement("em");
      narration.textContent = visible;
      fragment.append(narration);
    } else {
      let cursor = 0;
      for (const range of ranges) {
        if (range.start >= visible.length) break;
        fragment.append(visible.slice(cursor, range.start));
        const highlight = document.createElement("span");
        highlight.style.color = "#72d9ff";
        highlight.style.fontWeight = "normal";
        highlight.textContent = visible.slice(range.start, range.start + range.length);
        fragment.append(highlight);
        cursor = Math.min(visible.length, range.start + range.length);
      }
      fragment.append(visible.slice(cursor));
    }
    fragment.append("\n[E to continue]");

    dialogueBox.style.cssText = normalDialogueStyle;
    dialogueText.style.color = isOutsideDialogue
      ? isNarration ? "#ff3030" : isAllyResponse ? "#72d9ff" : ""
      : isAllyResponse ? "#ff3030" : "";
    dialogueText.style.whiteSpace = "pre-line";
    if (isAllyResponse) {
      dialogueBox.style.background = isOutsideDialogue ? "#101625" : "#080000";
      dialogueBox.style.borderColor = isOutsideDialogue ? "#76b8dc" : "#e32636";
      dialogueBox.style.color = isOutsideDialogue ? "#72d9ff" : "#ff3030";
    }
    dialogueText.replaceChildren(fragment);
    dialogueBox.classList.remove("hidden");
  }

  // UPDATE HTML INTERFACE
  function updateUI(now) {
    if (gameWon) return;
    skipDialogueButton.hidden = true;

    if (basementDialogueActive) {
      nodeCounter.classList.add("hidden");
      renderStoryDialogue(now);
      return;
    }

    if (puzzleActive || jigsawActive || simonActive || targetActive || rhythmActive) {
      nodeCounter.classList.add("hidden");
      dialogueBox.classList.add("hidden");
      return;
    }

    nodeCount.textContent = totalNodes;

    nodeCount.nextSibling.textContent =
      level > 1 ? (finalNodeRevealed ? "/7" : "/6") : "/2";

    if (finalNodeRevealed) {
      nodeCounter.style.background = "#080000";
      nodeCounter.style.color = "#ff3030";
      nodeCounter.style.borderColor = "#e32636";
      nodeCount.style.color = "#ff3030";
    }

    if (backgroundFinished) {
      nodeCounter.classList.remove("hidden");

    } else {
      nodeCounter.classList.add("hidden");
    }

    if (
      groundHatchOpened &&
      !basementKillCompleted &&
      currentRoom === "center" &&
      playerNearHatch(32, HEIGHT - 45)
    ) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "Press SPACE to go underground.";
      dialogueBox.classList.remove("hidden");
      return;
    }

    if (
      totalNodes >= 6 &&
      !groundHatchOpened &&
      !basementKillCompleted &&
      currentRoom === "center" &&
      playerNearHatch(32, HEIGHT - 45)
    ) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "PRESS SPACE TO BREAK THE HATCH";
      dialogueBox.classList.remove("hidden");
      return;
    }

    if (
      totalNodes >= 7 &&
      currentRoom === "center" &&
      !ceilingHatchOpened &&
      playerNearHatch((WIDTH - 64) / 2, -29)
    ) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "PRESS SPACE TO INTERACT";
      dialogueBox.classList.remove("hidden");
      return;
    }

    if (totalNodes >= 7) {
      if (now >= escapeMessageUntil) {
        dialogueBox.classList.add("hidden");
        return;
      }

      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "ESCAPE";
      dialogueBox.classList.remove("hidden");
      return;
    }

    if (finalRevealAt && !finalNodeRevealed) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueText.style.color = "";
      dialogueText.textContent = "6/6 NODES COLLECTED";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (finalNodeRevealed && now < finalGlitchUntil + 4000) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "ONE NODE REMAINS";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (finalNodeRevealed && !groundHatchOpened) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = "GO TO THE BASEMENT IN THE STARTING ROOM";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (finalNodeRevealed) {
      dialogueBox.style.cssText = normalDialogueStyle;
      dialogueText.style.color = "";
    }
    if (sprintTutorialPending) {
      dialogueText.textContent = "SPRINT UNLOCKED! Hold SHIFT while moving to sprint.";
      dialogueBox.classList.remove("hidden");
      return;
    }

    if (exploreAfterAlarm) {
      dialogueBox.classList.add("hidden");
      return;
    }

    if (message === "Explore the section and collect nodes!" && now <= messageUntil) {
      dialogueText.textContent = message;
      dialogueBox.classList.remove("hidden");
      return;
    }

    // Use the existing dialogue box for the lever riddles.
    if (currentRoom === "rightLower") {
      if (cageOpeningAt !== null) {
        dialogueText.textContent = rooms.rightLower.collected
          ? "Node collected!"
          : cageOpen ? (postTutorialNodeHintRoom === rooms.rightLower ? "Chase the node to collect it!" : "Cage open!") : "All four answers are correct! Opening the cage...";
        dialogueBox.classList.remove("hidden");
        return;
      }
      const hoveredLever = getNearbyLever();
      dialogueText.textContent = now < leverFeedbackUntil ? leverFeedback : hoveredLever < 0
        ? "Walk near each lever to reveal a riddle. Its answer tells you when to pull that lever. Press SPACE near a lever to pull it."
        : leverRiddles[hoveredLever].text + " The answer is this lever's place in the pulling order. Press SPACE to pull it.";
      dialogueBox.classList.remove("hidden");
      return;
    }

    dialogueBox.style.cssText = normalDialogueStyle;
    if (storyLines.length) {
      renderStoryDialogue(now);
      return;
    }
    if (storyPhase === "awaitGrowth") {
      dialogueText.textContent = "Press E to grow.";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (backgroundFinished && storyPhase === "intro") {
      dialogueText.textContent = "Use A/D or LEFT/RIGHT arrow keys to move.";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (storyPhase === "moveUp" || storyPhase === "moveDown") {
      dialogueText.textContent = storyPhase === "moveUp"
        ? "Press W or UP to move up."
        : "Press S or DOWN to move down.";
      dialogueBox.classList.remove("hidden");
      return;
    }
    if (storyPhase === "escape") {
      dialogueBox.style.background = "#080000";
      dialogueBox.style.borderColor = "#e32636";
      dialogueBox.style.color = "#ff3030";
      dialogueText.style.color = "#ff3030";
      dialogueText.textContent = nearDoor()
        ? "BREAK THROUGH THE DOOR. PRESS SPACE."
        : "BREAK THROUGH THE DOOR. MOVE TOWARD IT.";
      dialogueBox.classList.remove("hidden");
      return;
    }
    dialogueText.style.color = "";
    let displayMessage = "";

    if (isBigger() && !verticalTutorialMoved) {
      displayMessage =
        "Use W/S or UP/DOWN to move vertically";

      if (verticalTutorialShownAt === null) {
        verticalTutorialShownAt = now;
      }

    } else if (
      level === 1 &&
      isBigger() &&
      verticalTutorialMoved &&
      !doorTutorialComplete
    ) {
      if (currentRoom !== "center" && nearDoor()) {
        doorTutorialComplete = true;
        displayMessage = "Press SPACE to interact";

      } else {
        displayMessage =
          "Move toward the door at the far end of the room";
      }

    } else if (now <= messageUntil) {
      displayMessage = message;
    }

    // OTHER TUTORIAL MESSAGES
    if (!displayMessage) {
      if (tutorialStep === 0) {
        displayMessage = "Press SPACE to skip";

      } else if (tutorialStep === 1) {
        displayMessage =
          "Use A/D or LEFT/RIGHT to move";

      } else if (
        currentRoom !== "center" &&
        !doorIsOpen() && nearDoor()
      ) {
        displayMessage = "Press SPACE to interact";
      }
    }

    if (displayMessage) {
      dialogueText.textContent = displayMessage;
      dialogueBox.classList.remove("hidden");

    } else {
      dialogueBox.classList.add("hidden");
    }
  }

  // UPDATE TUTORIAL
  function updateTutorial(now) {
    if (backgroundFinished && storyPhase === "intro" && introStartedAt === null) {
      introStartedAt = now;
    }
    if (backgroundFinished && storyPhase === "intro" && now - introStartedAt >= INTRO_WAIT_DURATION) {
      storyPhase = "introDialogue";
      storySpeak([
        "Victor: Look there! My creation! Ally is moving!",
        "Henry: Test 1: Alverium has demonstrated functional mobility",
        "Victor: Alright Henry! So far we’ve only programmed Ally to go into different rooms and collect nodes. By the end of this run it should be able to follow basic commands and complete puzzles."
      ], () => { storyPhase = "collect"; tutorialStep = 2; });
    }
    if (tutorialStep === 0 && backgroundFinished) {
      tutorialStep = 1;
    }

    if (tutorialStep === 1 && tutorialMoved) {
      tutorialStep = 2;
    }
  }

  // ROOM TRANSITIONS
  function changeRoom(room) {
    const size = playerSize();

    currentRoom = room;
    roomEnteredAt = performance.now();

    if (room === "left") {
      playerX = WIDTH - size - 4;

    } else if (room === "right") {
      playerX = 4;

    } else {
      playerX = 96;
    }

    keys.clear();
  }

  function drawLeverCage(now) {
  if (
    currentRoom !== "rightLower" ||
    !leverCageSheet.complete ||
    !leverCageSheet.naturalWidth
  ) {
    return;
  }

  const frameWidth = 64;
  const frameHeight = 64;

  const leverPositions = [0, 48, 96, 144];

  ctx.imageSmoothingEnabled = false;

  // DRAW FOUR LEVERS TILTED LEFT (third sprite)
for (const [index, x] of leverPositions.entries()) {
  ctx.drawImage(
    leverCageSheet,
    (leverFrames[index] - 1) * frameWidth,
    0,
    frameWidth,
    frameHeight,
    x,
    62,
    64,
    64
  );
}

  const cageX = 208;
  const cageY = 88;
  const room = rooms.rightLower;

  // LAYER 1: IDLE NODE (original idle sprite sheet)
  if (!cageOpen && !room.collected && !room.absorbing &&
      nodeSheet.complete && nodeSheet.naturalWidth) {
    const columns = Math.max(1, Math.floor(nodeSheet.naturalWidth / 32));
    const rows = Math.max(1, Math.floor(nodeSheet.naturalHeight / 32));
    const count = Math.min(4, columns * rows);
    const frame = Math.floor(Math.max(0, now - roomEnteredAt) /
      NODE_IDLE_DURATION) % count;
    ctx.drawImage(
  nodeSheet,
  frame * 32,
  0,
  32,
  32,
  cageX - 1,
  cageY + 4,
  32,
  32
);
  }

  // LAYER 2: CAGE OPENING (frames 4 through 7), hold frame 7.
  const cageFrame = cageOpeningAt === null ? 4 :
    Math.min(7, 4 + Math.floor(Math.max(0, now - cageOpeningAt) / CAGE_FRAME_DURATION));
  ctx.drawImage(
    leverCageSheet,
    209 + (cageFrame - 4) * 64, 26, 30, 36,
    cageX, cageY, 30, 36
  );
  }

  // DRAW BACKGROUND
function useRedRoomArtwork(now) {
  if (!finalNodeRevealed) return false;
  if (now >= finalGlitchUntil) return true;
  const elapsed = Math.max(0, now - finalGlitchStart);
  return Math.floor(elapsed / 125) % 2 === 0;
}

  function drawBackground(now) {

    // NEW LEFT AND RIGHT SECTION ROOMS
    if (sectionRooms[currentRoom]) {
      const section = sectionRooms[currentRoom];

      const sheet = section.side === "left"
        ? leftSectionSheet
        : rightSectionSheet;

      if (!sheet.complete || !sheet.naturalWidth) {
        return;
      }

      ctx.drawImage(
        sheet,
        (section.frame + (useRedRoomArtwork(now) || (now < secondGrowthFlashUntil && Math.floor((500 - (secondGrowthFlashUntil - now)) / 100) !== 1) ? 1 : 0)) * WIDTH,
        0,
        WIDTH,
        HEIGHT,
        0,
        0,
        WIDTH,
        HEIGHT
      );

      

      drawLeverCage(now);

      const room = rooms[currentRoom];

// DRAW ANIMATED MOVING NODE
      // DRAW ANIMATED MOVING NODE
if (
  (currentRoom !== "rightLower" || cageOpen) &&
  room &&
  !room.collected &&
  !room.absorbing &&
  movingNodeSheet.complete &&
  movingNodeSheet.naturalWidth
) {
  const NODE_COLUMNS = 4;
  const NODE_ROWS = 5;

  const frameWidth = 32;
  const frameHeight = 32;

 const elapsed = Math.max(
  0,
  now - (room.nodeAnimationStart ?? roomEnteredAt)
);

const movementFrames = {
  down: [3, 2, 1],
  right: [5, 6, 7],
  left: [10, 11],
  up: [14, 15]
};

const reverseFrames = {
  down: [1, 2, 3],
  right: [8, 9],
  left: [12, 13],
  up: [16, 3]
};

const direction = room.nodeDirection || "right";

const isJumping =
  direction === "up" || direction === "down";

const step = Math.floor(
  elapsed / (isJumping ? 80 : ROOM_FRAME_DURATION)
);

let frame = 2;

if (room.nodeReversing && reverseFrames[direction]) {
  const frames = reverseFrames[direction];

  frame = frames[
    Math.min(step, frames.length - 1)
  ] - 1;

} else if (movementFrames[direction]) {
  const frames = movementFrames[direction];

  if (isJumping) {
    // PLAY JUMP ANIMATION AND HOLD LAST FRAME
    frame = frames[
      Math.min(step, frames.length - 1)
    ] - 1;

  } else if (step < frames.length) {
    frame = frames[step] - 1;

  } else {
    // REPEAT LAST TWO RUNNING FRAMES
    const index =
      frames.length - 2 +
      (step - frames.length) % 2;

    frame = frames[index] - 1;
  }
}

  const column = frame % NODE_COLUMNS;
  const row = Math.floor(frame / NODE_COLUMNS);

  ctx.imageSmoothingEnabled = false;

ctx.drawImage(
  movingNodeSheet,
    column * frameWidth,
    row * frameHeight,
    frameWidth,
    frameHeight,
    Math.round(room.nodeX - 16),
    Math.round(room.nodeY - 16),
    32,
    32
  );
}

      return;
    }

    // CENTER ROOM
    if (currentRoom === "center") {
      if (
        !background.complete ||
        !background.naturalWidth
      ) {
        return;
      }

      const col = backgroundFrame % BG_COLUMNS;

      const row = Math.floor(
        backgroundFrame / BG_COLUMNS
      );

      if (
        (totalNodes >= 6 || useRedRoomArtwork(now)) &&
        redBackground.complete &&
        redBackground.naturalWidth
      ) {
        ctx.drawImage(redBackground, 0, 0, WIDTH, HEIGHT);
      } else {
        ctx.drawImage(
          background,
          col * WIDTH,
          row * HEIGHT,
          WIDTH,
          HEIGHT,
          0,
          0,
          WIDTH,
          HEIGHT
        );
      }

      // Draw the ceiling and ground hatches.
      if (hatchSheet.complete && hatchSheet.naturalWidth) {
        ctx.imageSmoothingEnabled = false;
        const hatchX = (WIDTH - 64) / 2;
        // Frames 3 and 4: ceiling hatch, closed and open.
        ctx.drawImage(hatchSheet, ceilingHatchOpened ? 192 : 128, 0, 64, 64,
          hatchX, -29, 64, 64);
        // Frames 1 and 2: ground hatch, closed and open.
        ctx.drawImage(hatchSheet, groundHatchOpened ? 64 : 0, 0, 64, 64,
          32, HEIGHT - 45, 64, 64);
      }

      return;
    }

    // LEFT AND RIGHT ROOMS
    if (
      !roomSheet.complete ||
      !roomSheet.naturalWidth
    ) {
      return;
    }

    const room = rooms[currentRoom];

    const row = currentRoom === "left" ? 0 : 1;

    // NODE IDLE ANIMATION
    let column = Math.floor(
      Math.max(0, now - roomEnteredAt) /
      ROOM_FRAME_DURATION
    ) % 4;

    // NODE COLLECTED
    if (room.collected || room.absorbing) {
      column = 4;
    }

    // DOOR OPENED
    if (
      (currentRoom === "left" && leftDoorOpened) ||
      (currentRoom === "right" && rightDoorOpened)
    ) {
      column = 5;
    }

    // Seventh frame is the hand-drawn red tutorial room.
    if (useRedRoomArtwork(now)) column = 6;

    ctx.drawImage(
      roomSheet,
      column * WIDTH,
      row * HEIGHT,
      WIDTH,
      HEIGHT,
      0,
      0,
      WIDTH,
      HEIGHT
    );
  }

  // DRAW PLAYER
  function drawPlayer(now) {
    const bigger = isBigger();
    const useRedBigger = bigger &&
      useRedRoomArtwork(now) &&
      redBiggerPlayerSheet.complete &&
      redBiggerPlayerSheet.naturalWidth;

    const sheet = useRedBigger
      ? redBiggerPlayerSheet
      : bigger ? biggerPlayerSheet : playerSheet;

    const columns = useRedBigger
      ? RED_BIGGER_COLUMNS
      : bigger ? BIGGER_COLUMNS : SPRITE_COLUMNS;

    if (!sheet.complete || !sheet.naturalWidth) {
      return;
    }

    const size = SPRITE_SIZE;

    const x = Math.round(playerX);
    const y = Math.round(playerY);

    const column = spriteFrame % columns;
    const row = Math.floor(spriteFrame / columns);

    ctx.save();

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
      sheet,
      column * SPRITE_SIZE,
      row * SPRITE_SIZE,
      SPRITE_SIZE,
      SPRITE_SIZE,
      x,
      y,
      size,
      size
    );

    ctx.restore();
  }

  function drawOutsideScene(now) {
    if (!outsideBackground.complete || !outsideBackground.naturalWidth) {
      return;
    }

    const grayscale = outsideFadeStartedAt === null ? 0 : 1;
    ctx.save();
    ctx.filter = `grayscale(${grayscale})`;
    ctx.drawImage(outsideBackground, 0, 0, WIDTH, HEIGHT);
    if (hatchSheet.complete && hatchSheet.naturalWidth) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        hatchSheet,
        64,
        0,
        64,
        64,
        (WIDTH - 64) / 2,
        HEIGHT - 45,
        64,
        64
      );
    }
    if (!deathCutsceneSheet.complete || !deathCutsceneSheet.naturalWidth) {
      drawPlayer(now);
      ctx.restore();
      return;
    }

    const elapsed = outsidePullApartStartedAt === null
      ? now - outsideSceneStartedAt
      : now - outsidePullApartStartedAt;
    const animationFrame = outsidePullApartStartedAt === null
      ? Math.floor(elapsed / DEATH_CUTSCENE_FRAME_DURATION) % DEATH_CUTSCENE_FRAME_COUNT
      : DEATH_CUTSCENE_FRAME_COUNT + Math.min(
        DEATH_CUTSCENE_FRAME_COUNT - 1,
        Math.floor(elapsed / DEATH_CUTSCENE_FRAME_DURATION)
      );
    ctx.drawImage(
      deathCutsceneSheet,
      (animationFrame % DEATH_CUTSCENE_FRAME_COUNT) * SPRITE_SIZE,
      Math.floor(animationFrame / DEATH_CUTSCENE_FRAME_COUNT) * SPRITE_SIZE,
      SPRITE_SIZE,
      SPRITE_SIZE,
      Math.round(playerX),
      Math.round(playerY),
      SPRITE_SIZE,
      SPRITE_SIZE
    );
    ctx.restore();
  }

  // RESET CURRENT ANIMATION
  function resetSpriteAnimation() {
    idleTime = 0;

    const bigger = isBigger();

    if (spriteMode === "left") {
      spriteFrame = LEFT_START;

    } else if (spriteMode === "leftRelease") {
      spriteFrame = bigger
        ? BIGGER_LEFT_RELEASE_START
        : LEFT_RELEASE_START;

    } else if (spriteMode === "right") {
      spriteFrame = RIGHT_START;

    } else if (spriteMode === "rightRelease") {
      spriteFrame = bigger
        ? BIGGER_RIGHT_RELEASE_START
        : RIGHT_RELEASE_START;

    } else if (spriteMode === "up" && bigger) {
      spriteFrame = BIGGER_UP_START;

    } else if (spriteMode === "upRelease" && bigger) {
      spriteFrame = BIGGER_UP_RELEASE_START;

    } else if (spriteMode === "down" && bigger) {
      spriteFrame = BIGGER_DOWN_START;

    } else if (spriteMode === "downRelease" && bigger) {
      spriteFrame = BIGGER_DOWN_RELEASE_START;

    } else {
      spriteMode = "idle";
      facing = "right";
      spriteFrame = 0;
    }
  }

  // CHANGE SPRITE ANIMATION
  function setSpriteMode(mode) {
    if (spriteMode === mode) return;

    spriteMode = mode;

    resetSpriteAnimation();
  }

  // UPDATE SPRITE ANIMATION
  function updateSprite(delta) {
    idleTime += delta * 1000;

    const bigger = isBigger();

    while (idleTime >= IDLE_DURATION) {
      idleTime -= IDLE_DURATION;

      // LEFT HOLD AND LOOP
      if (spriteMode === "left") {
        if (spriteFrame < LEFT_END) {
          spriteFrame++;

        } else {
          spriteFrame =
            spriteFrame === LEFT_END
              ? LEFT_LOOP_END
              : LEFT_END;
        }

      // LEFT RELEASE
      } else if (spriteMode === "leftRelease") {
        const end = bigger
          ? BIGGER_LEFT_RELEASE_END
          : LEFT_RELEASE_END;

        if (spriteFrame < end) {
          spriteFrame++;

        } else {
          setSpriteMode("idle");
        }

      // RIGHT HOLD AND LOOP
      } else if (spriteMode === "right") {
        if (spriteFrame < RIGHT_END) {
          spriteFrame++;

        } else {
          spriteFrame =
            spriteFrame === RIGHT_END
              ? RIGHT_LOOP_END
              : RIGHT_END;
        }

      // RIGHT RELEASE
      } else if (spriteMode === "rightRelease") {
        const end = bigger
          ? BIGGER_RIGHT_RELEASE_END
          : RIGHT_RELEASE_END;

        if (spriteFrame < end) {
          spriteFrame++;

        } else {
          setSpriteMode("idle");
        }

      // UP HOLD AND LOOP
      } else if (spriteMode === "up" && bigger) {
        if (spriteFrame < BIGGER_UP_END) {
          spriteFrame++;

        } else {
          spriteFrame =
            spriteFrame === BIGGER_UP_END
              ? BIGGER_UP_LOOP_END
              : BIGGER_UP_END;
        }

      // UP RELEASE
      } else if (spriteMode === "upRelease" && bigger) {
        if (spriteFrame < BIGGER_UP_RELEASE_END) {
          spriteFrame++;

        } else {
          setSpriteMode("idle");
        }

      // DOWN HOLD AND LOOP
      } else if (spriteMode === "down" && bigger) {
        if (spriteFrame < BIGGER_DOWN_END) {
          spriteFrame++;

        } else {
          spriteFrame =
            spriteFrame === BIGGER_DOWN_END
              ? BIGGER_DOWN_LOOP_END
              : BIGGER_DOWN_END;
        }

      // DOWN RELEASE
      } else if (spriteMode === "downRelease" && bigger) {
        if (spriteFrame < BIGGER_DOWN_RELEASE_END) {
          spriteFrame++;

        } else {
          setSpriteMode("idle");
        }

      // IDLE ANIMATION
      } else {
        const frameCount = bigger
          ? BIGGER_IDLE_FRAMES
          : IDLE_FRAMES;

        spriteFrame = (spriteFrame + 1) % frameCount;
      }
    }
  }

  // ABSORPTION ANIMATION
  function drawAbsorption(now) {
    if (currentRoom === "center") return;

    const room = rooms[currentRoom];

    if (!room || !room.absorbing) return;

    const progress = Math.min(
      (now - room.absorbStart) / ABSORB_DURATION,
      1
    );

    const playerCenterX =
      playerX + playerSize() / 2;

    const playerCenterY =
      playerY + SPRITE_SIZE - 18;

    const x = room.nodeX +
      (playerCenterX - room.nodeX) * progress;

    const y = room.nodeY +
      (playerCenterY - room.nodeY) * progress;

    const radius = Math.max(
      1,
      6 * (1 - progress)
    );

    ctx.save();

    ctx.globalAlpha = 1 - progress;
    ctx.fillStyle = "#72d9ff";

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // CHECK IF PLAYER IS NEAR A DOOR
  function nearDoor() {
    if (
      currentRoom !== "left" &&
      currentRoom !== "right"
    ) {
      return false;
    }

    const room = rooms[currentRoom];

    const playerEdge =
      currentRoom === "left"
        ? playerX
        : playerX + playerSize();

    return Math.abs(playerEdge - room.doorX) < 25;
  }

  function doorIsOpen() {
    return (currentRoom === "left" && leftDoorOpened) ||
      (currentRoom === "right" && rightDoorOpened);
  }

  // START ABSORPTION
  function startAbsorption(room, now) {
    if (room.collected || room.absorbing) return;

    room.absorbing = true;
    room.absorbStart = now;
  }

  // FINISH ABSORPTION
  function finishAbsorption(room) {
    const wasBigger = isBigger();

    room.absorbing = false;
    room.collected = true;
    if (postTutorialNodeHintRoom === room) {
      message = "";
      messageUntil = 0;
    }

    nodesCollected++;
    totalNodes++;

    nodeCount.textContent = totalNodes;

    if (storyPhase === "done" && totalNodes === 4 && !secondGrowthDone) {
      secondGrowthDone = true;
      secondGrowthFlashUntil = performance.now() + 500;
    }

    // START RHYTHM PUZZLE AFTER TOP-RIGHT NODE
    if (room === rooms.rightUpper) {
      currentRoom = "rightUpper";
      openRhythmPuzzle();
      return;
    }

    // START TARGET PUZZLE AFTER BOTTOM-LEFT NODE
    if (room === rooms.leftLower) {
      currentRoom = "leftLower";
      openTargetPuzzle();
      return;
    }

    if (totalNodes >= 6) {
      leftDoorOpened = true;
      rightDoorOpened = true;
      if (room === rooms.rightLower) {
        showMemoryCard(
          "FEAR",
          "You see a memory of a man who locked himself inside a cage to protect himself.",
          () => winGame()
        );
      } else {
        winGame();
      }
      return;
    }

    if (storyPhase === "collect" && totalNodes === 1) {
      storySpeak(["Henry: Test 2: Alverium node collection capability partially confirmed"], null);
    }
    if (storyPhase === "collect" && totalNodes === 2) {
      storyPhase = "awaitGrowth";
      storyLines = [];
      storyNext = null;
    }

    // TRANSFORM AFTER COLLECTING TWO NODES
    if (wasBigger !== isBigger()) {
      resetSpriteAnimation();

      verticalTutorialMoved = false;
      verticalTutorialShownAt = null;

      message = "";
      messageUntil = 0;
    }

    if (room === rooms.rightLower) {
      showMemoryCard(
        "FEAR",
        "You see a memory of a man who locked himself inside a cage to protect himself.",
        () => showMessage("Node collected!")
      );
    } else if (totalNodes > 2 && totalNodes < 6) {
      showMessage("Node collected!");

    }
  }

  // ENTER THE NEW LEFT OR RIGHT SECTION
  function enterNextLevel(now) {
    if (gameWon) return;

    const side = currentRoom;

    if (side !== "left" && side !== "right") {
      return;
    }

    storyPhase = "done";
    dialogueBox.style.cssText = normalDialogueStyle;
    dialogueText.style.color = "";
    const firstSectionEntry = level === 1;
    level = 2;

    currentRoom = side + "Section";
    roomEnteredAt = now;

    playerX = side === "left"
      ? WIDTH - playerSize() - 4
      : 4;

    playerY = 77;

    spriteMode = "idle";
    resetSpriteAnimation();

    keys.clear();

    tutorialStep = 2;
    verticalTutorialMoved = true;
    doorTutorialComplete = true;

    if (!firstSectionEntry) return;
    if (alarmStartedAt !== null && now - alarmStartedAt < ALARM_DURATION) {
      exploreAfterAlarm = true;
      message = "";
      messageUntil = 0;
    } else {
      showMessage("Explore the section and collect nodes!");
    }
  }
  // MOVING NODE CHASE MECHANIC
// MOVING NODE CHASE MECHANIC
function moveNode(room, delta, now) {
  if (room.collected || room.absorbing) return;

  const FLOOR_Y = HEIGHT - 16;
  const LEFT_BOUNDARY = 32;
  const RIGHT_BOUNDARY = WIDTH - 32;
  const GRAVITY = 300;

  // INITIALIZE NODE
  if (room.nodeVelocityY === undefined) {
    room.nodeVelocityY = 0;
    room.nodeY = FLOOR_Y;
    room.nodeGrounded = true;
    room.nodeRunDirection = room.nodeRunDirection ?? 1;
    room.nextJumpTime = now + 300 + Math.random() * 1000;
    room.nodeJumpSpeed = 75;
  }

  const playerCenterX = playerX + playerSize() / 2;
  const playerCenterY = playerY + SPRITE_SIZE - 18;

  const dx = room.nodeX - playerCenterX;
  const dy = room.nodeY - playerCenterY;

  const distance = Math.hypot(dx, dy);

  const previousX = room.nodeX;
  const previousY = room.nodeY;

const atLeftWall = room.nodeX <= LEFT_BOUNDARY + 15;
const atRightWall = room.nodeX >= RIGHT_BOUNDARY - 15;

  // CHECK IF NODE IS CORNERED
  const cornered =
    (atLeftWall && dx <= 0) ||
    (atRightWall && dx >= 0);

  if (room.nodeGrounded) {

    // RUN AWAY FROM PLAYER
    if (distance < NODE_ESCAPE_RANGE) {
      room.nodeRunDirection = dx >= 0 ? 1 : -1;
    }

    // RANDOM JUMPS WHILE BEING CHASED
const randomJump =
  distance < NODE_ESCAPE_RANGE &&
  now >= room.nextJumpTime &&
  room.nodeX > LEFT_BOUNDARY + 85 &&
  room.nodeX < RIGHT_BOUNDARY - 85;

    // JUMP OVER PLAYER WHEN CORNERED
    const cornerJump =
  cornered && distance < 65;

    if (cornerJump || randomJump) {

      if (atLeftWall) {
  room.nodeRunDirection = 1;
} else if (atRightWall) {
  room.nodeRunDirection = -1;
}

      // RANDOM JUMP HEIGHT
      room.nodeVelocityY = -(150 + Math.random() * 5);
      // RANDOM JUMP SPEED
      room.nodeJumpSpeed = 65 + Math.random() * 30;

      // ENSURE CORNER JUMPS ARE HIGH ENOUGH
      if (cornerJump) {
        room.nodeVelocityY = -(145 + Math.random() * 5);
        room.nodeJumpSpeed = 85 + Math.random() * 10;
      }

      room.nodeGrounded = false;
    }
  }
// PREVENT JUMPING IN PLACE AGAINST WALLS

  // HORIZONTAL MOVEMENT
  const speed = room.nodeGrounded
    ? NODE_SPEED
    : room.nodeJumpSpeed;

  if (room.nodeGrounded || room.nodeY < FLOOR_Y - 15 ||
    room.nodeVelocityY >= 0) {
  room.nodeX += room.nodeRunDirection * speed * delta;
}

  // JUMP PHYSICS
  if (!room.nodeGrounded) {
    room.nodeVelocityY += GRAVITY * delta;
    room.nodeY += room.nodeVelocityY * delta;

    // LAND ON FLOOR
    if (room.nodeY >= FLOOR_Y) {
      room.nodeY = FLOOR_Y;
      room.nodeVelocityY = 0;
      room.nodeGrounded = true;

      // RANDOM DELAY BEFORE NEXT JUMP
      room.nextJumpTime = now + 1200 + Math.random() * 1000;
    }
  }

  // KEEP NODE INSIDE BOUNDARIES
  room.nodeX = Math.max(
    LEFT_BOUNDARY,
    Math.min(RIGHT_BOUNDARY, room.nodeX)
  );

  // DETERMINE ANIMATION
  let direction = room.nodeDirection || "right";

if (!room.nodeGrounded) {
  direction = room.nodeVelocityY < 0
    ? "up"
    : "down";

  } else if (room.nodeX < previousX) {
    direction = "left";

  } else if (room.nodeX > previousX) {
    direction = "right";
  }

  // RESET ANIMATION WHEN DIRECTION CHANGES
  if (room.nodeDirection !== direction) {
    room.nodeDirection = direction;
    room.nodeAnimationStart = now;
  }
}
  // UPDATE GAME
  function update(delta, now) {
    if (rhythmActive) {
      updateRhythmPuzzle(now);
      if (rhythmActive) drawRhythmPuzzle(now);
      return;
    }
    if (targetActive) {
      updateTargetPuzzle(delta);
      return;
    }
    if (jigsawActive) {
      if (jigsawSolvedAt !== null && now >= jigsawSolvedAt) {
        completeJigsawPuzzle();
      }
      return;
    }
    updateLeverPull(now);
    updateCage(now);

    if (gameWon) return;

    if (nextLevelAt !== null) {
      if (now >= nextLevelAt) {
        nextLevelAt = null;
        enterNextLevel(now);
      }

      return;
    }

    // PAUSE NORMAL GAMEPLAY DURING PUZZLE
    if (simonActive) {
      updateSimon(now);
      return;
    }

    if (puzzleActive) return;

    // CENTER ROOM OPENING ANIMATION
    if (currentRoom === "center" && !backgroundFinished) {
      backgroundTime += delta * 1000;

      while (backgroundTime >= BG_DURATION) {
        backgroundTime -= BG_DURATION;
        backgroundFrame++;

        if (backgroundFrame >= BG_FRAMES) {
          backgroundFrame = BG_HOLD;
          backgroundFinished = true;
          backgroundTime = 0;

          break;
        }
      }

      return;
    }

        // FINISH BOTTOM-LEFT NODE ABSORPTION
    if (
      currentRoom === "leftLower" &&
      rooms.leftLower.absorbing
    ) {
      if (
        now - rooms.leftLower.absorbStart >=
        ABSORB_DURATION
      ) {
        finishAbsorption(rooms.leftLower);
      }

      return;
    }
    // MOVEMENT KEYS
    const left =
      keys.has("ArrowLeft") || keys.has("KeyA");

    const right =
      keys.has("ArrowRight") || keys.has("KeyD");

    const up =
      isBigger() &&
      (keys.has("ArrowUp") || keys.has("KeyW"));

    const down =
      isBigger() &&
      (keys.has("ArrowDown") || keys.has("KeyS"));

    // HORIZONTAL MOVEMENT TUTORIAL
    if (left !== right) {
      tutorialMoved = true;
    }

    const previousY = playerY;  

    const sprinting = sprintUnlocked && (keys.has("ShiftLeft") || keys.has("ShiftRight")) && ((left !== right) || (up !== down));
    if (sprinting && sprintTutorialPending) sprintTutorialPending = false;
    const moveSpeed = SPEED * (sprinting ? SPRINT_MULTIPLIER : 1);

    // PLAYER MOVEMENT AND ANIMATIONS
    if (left && !right) {
      playerX -= moveSpeed * delta;
      facing = "left";

      setSpriteMode("left");

    } else if (right && !left) {
      playerX += moveSpeed * delta;
      facing = "right";

      setSpriteMode("right");

    } else if (up && !down) {
      playerY -= moveSpeed * delta;
      facing = "up";

      setSpriteMode("up");

    } else if (down && !up) {
      playerY += moveSpeed * delta;
      facing = "down";

      setSpriteMode("down");

    } else if (spriteMode === "left") {
      setSpriteMode("leftRelease");

    } else if (spriteMode === "right") {
      setSpriteMode("rightRelease");

    } else if (spriteMode === "up") {
      setSpriteMode("upRelease");

    } else if (spriteMode === "down") {
      setSpriteMode("downRelease");
    }
    

    // VERTICAL MOVEMENT BOUNDARIES
    playerY = Math.max(
      0,
      Math.min(77, playerY)
    );

    if (storyPhase === "moveUp" && up && !down && (playerY < previousY || playerY === 0)) {
      storyPhase = "moveDown";
    } else if (storyPhase === "moveDown" && playerY > previousY) {
      storyPhase = "commandsDone";
      verticalTutorialMoved = true;
      storySpeak([
        "Henry: Test 3: Alverium is successfully able to follow basic commands",
        "Victor: Yes yes excellent Ally! I’m so proud of you! Alright, that's a wrap for today folks! Let’s shut her down for tonight."
      ], () => { storyPhase = "escape"; });
    }

    // COMPLETE VERTICAL TUTORIAL
    if (
      isBigger() &&
      !verticalTutorialMoved &&
      playerY !== previousY
    ) {
      verticalTutorialMoved = true;
    }

    // USE NORMAL ANIMATION SPEED
    updateSprite(delta * (sprinting ? SPRINT_MULTIPLIER : 1));

    const size = playerSize();

    // CENTER ROOM TRANSITIONS
    if (currentRoom === "center") {
      if (storyPhase === "intro" || storyPhase === "introDialogue") {
        playerX = Math.max(0, Math.min(WIDTH - size, playerX));
      } else if (playerX <= 0) {
        changeRoom("left");

      } else if (playerX + size >= WIDTH) {
        changeRoom("right");
      }
    }

    // LEFT ROOM TRANSITION
    else if (currentRoom === "left") {
      if (playerX + size >= WIDTH) {
        currentRoom = "center";
        playerX = 4;
        keys.clear();

      } else {
        playerX = Math.max(0, playerX);
      }
    }

    // RIGHT ROOM TRANSITION
    else if (currentRoom === "right") {
      if (playerX <= 0) {
        currentRoom = "center";
        playerX = WIDTH - size - 4;
        keys.clear();

      } else {
        playerX = Math.min(WIDTH - size, playerX);
      }
    }

    // NEW SECTION ROOM TRANSITIONS
    else if (sectionRooms[currentRoom]) {
    
      const section = sectionRooms[currentRoom];
      const side = section.side;

      const outerEdgeDistance = side === "left"
        ? playerX
        : WIDTH - (playerX + size);

      const atLadder = outerEdgeDistance <= 8;
      const atHole = outerEdgeDistance <= 14;

      // FLOOR AND CEILING BOUNDARIES
      playerY = Math.max(
        0,
        Math.min(77, playerY)
      );

      // MAIN SECTION ROOM
      if (section.frame === 0) {

        // ENTER UPPER ROOM THROUGH LADDER
        if (
          up && !down &&
          left === right &&
          atLadder &&
          playerY <= 0
        ) {
          currentRoom = side + "Upper";
          playerY = 73;
          roomEnteredAt = now;
          keys.clear();

        // ENTER LOWER ROOM THROUGH HOLE
        } else if (
          down && !up &&
          left === right &&
          atHole &&
          playerY >= 77
        ) {
          currentRoom = side + "Lower";
          playerY = 4;
          roomEnteredAt = now;
          keys.clear();

        // RETURN FROM LEFT SECTION
        } else if (
          side === "left" &&
          right && !left &&
          playerX + size >= WIDTH
        ) {
          currentRoom = "left";
          playerX = 4;
          playerY = 77;
          roomEnteredAt = now;
          keys.clear();

        // RETURN FROM RIGHT SECTION
        } else if (
          side === "right" &&
          left && !right &&
          playerX <= 0
        ) {
          currentRoom = "right";
          playerX = WIDTH - size - 4;
          playerY = 77;
          roomEnteredAt = now;
          keys.clear();
        }

      // UPPER ROOM
      } else if (section.frame === 2) {

        // ONLY EXIT THROUGH FLOOR OPENING
        if (
          down && !up &&
          left === right &&
          atHole &&
          playerY >= 77
        ) {
          currentRoom = side + "Section";
          playerY = 4;
          roomEnteredAt = now;
          keys.clear();
        }

      // LOWER ROOM
      } else if (section.frame === 4) {

        // ONLY EXIT THROUGH CEILING OPENING
        if (
          up && !down &&
          left === right &&
          atLadder &&
          playerY <= 0
        ) {
          currentRoom = side + "Section";
          playerY = 73;
          roomEnteredAt = now;
          keys.clear();
        }
      }

      // SOLID SIDE WALLS
      playerX = Math.max(
        0,
        Math.min(WIDTH - size, playerX)
      );

      // SOLID FLOOR AND CEILING
      playerY = Math.max(
        0,
        Math.min(77, playerY)
      );
    }
    

    // FINISH ACTIVE NODE ABSORPTION
    for (const room of Object.values(rooms)) {
      if (
        room.absorbing &&
        now - room.absorbStart >= ABSORB_DURATION
      ) {
        finishAbsorption(room);
      }
    }

    // PREVENT ERRORS IN ROOMS WITHOUT NODES
    if (gameWon || targetActive || rhythmActive || !rooms[currentRoom]) return;

    const room = rooms[currentRoom];

    if (!sprintUnlocked && storyPhase === "done" && !room.collected) {
      sprintUnlocked = true;
      sprintTutorialPending = true;
      postTutorialNodeHintRoom = room;
    }

    // KEEP NODE LOCKED INSIDE CAGE
    if (currentRoom === "rightLower" && !cageOpen) {
      room.nodeX = 223;
      room.nodeY = 102;
      if (message === "Chase the node to collect it!") {
        message = "";
        messageUntil = 0;
      }
      return;
    }

// NODE COLLECTION

    // NODE COLLECTION
   // NODE COLLECTION
if (!room.collected && !room.absorbing) {

  const playerCenterX =
    playerX + playerSize() / 2;

  const playerCenterY =
    playerY + SPRITE_SIZE - 18;

  const distanceX =
    Math.abs(playerCenterX - room.nodeX);

  // NEW ROOMS: CHASE THE NODE
  if (sectionRooms[currentRoom]) {

    if (room === postTutorialNodeHintRoom && !room.chaseIntroduced && !exploreAfterAlarm && !(message === "Explore the section and collect nodes!" && now <= messageUntil)) {
      room.chaseIntroduced = true;
      showMessage("Chase the node to collect it!");
    }

    // PLAYER HITBOX
    const playerLeft = playerCenterX - 12;
    const playerRight = playerCenterX + 12;
    const playerTop = playerCenterY - 16;
    const playerBottom = playerCenterY + 12;

    // NODE HITBOX
    const nodeLeft = room.nodeX - 8;
    const nodeRight = room.nodeX + 8;
    const nodeTop = room.nodeY - 8;
    const nodeBottom = room.nodeY + 8;

    // CHECK IF PLAYER CATCHES NODE
    const touching =
      playerRight >= nodeLeft &&
      playerLeft <= nodeRight &&
      playerBottom >= nodeTop &&
      playerTop <= nodeBottom;

    if (touching) {
      if (currentRoom === "leftUpper") {
        openJigsawPuzzle();
      } else {
        startAbsorption(room, now);
      }
      return;
    }

    // MOVE NODE AWAY FROM PLAYER
    moveNode(room, delta, now);

  // ORIGINAL PUZZLE ROOMS
  } else if (distanceX < 15) {

    if (currentRoom === "left") {
      openShapesPuzzle();
      return;

    } else {
      openSimonPuzzle(now);
      return;
    }
  }
}

    // Walk through previously opened doors without SPACE.
    if (doorIsOpen() && nearDoor() &&
        ((currentRoom === "left" && left && !right) ||
         (currentRoom === "right" && right && !left))) {
      enterNextLevel(now);
      return;
    }

    // DOOR INTERACTION
    if (
      keys.has("Space") &&
      (nodesCollected < 2 || storyPhase === "escape" || storyPhase === "done") &&
      now - lastDoorInteraction > 600 &&
      nearDoor()
    ) {
      if (nodesCollected < 2) {
        showMessage(
          "Collect 2 nodes to break through!"
        );

      } else {
        const alreadyOpened =
          (currentRoom === "left" && leftDoorOpened) ||
          (currentRoom === "right" && rightDoorOpened);

        if (alreadyOpened) {
          enterNextLevel(now);

        } else {
          if (currentRoom === "left") {
            leftDoorOpened = true;
          }

          if (currentRoom === "right") {
            rightDoorOpened = true;
          }

          keys.clear();

          nextLevelAt = now + DOOR_BREAK_DURATION;
          if (alarmStartedAt === null) alarmStartedAt = now;

          showMessage("Breakthrough successful!");
        }
      }

      lastDoorInteraction = now;
      keys.delete("Space");
    }
  }

  // DRAW GAME
  function draw(now) {
    ctx.imageSmoothingEnabled = false;

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    if (outsideScene) {
      drawOutsideScene(now);
      return;
    }

    if (basementActive) {
      if (
        basementBackground.complete &&
        basementBackground.naturalWidth
      ) {
        ctx.drawImage(
          basementBackground,
          basementEndingFrame * WIDTH,
          0,
          WIDTH,
          HEIGHT,
          0,
          0,
          WIDTH,
          HEIGHT
        );
      }
      return;
    }

    if (rhythmActive) {
      return;
    }

    if (targetActive) {
      drawTargetPuzzle(now);
      return;
    }

    if (simonActive) {
      drawSimonPuzzle(now);
      return;
    }

    if (jigsawActive) {
      drawJigsawPuzzle();
      return;
    }

    if (puzzleActive) {
      drawShapesPuzzle();
      return;
    }

    drawBackground(now);

    drawGrowthGlitch(now);

    if (
      currentRoom !== "center" ||
      backgroundFinished
    ) {
      drawPlayer(now);
      drawAbsorption(now);
    }
  }

  // Frame-by-frame pixel-art distortion, inspired by drawn menu glitches.
  const growthGlitchBuffer = document.createElement("canvas");
  growthGlitchBuffer.width = WIDTH;
  growthGlitchBuffer.height = HEIGHT;
  const growthGlitchCtx = growthGlitchBuffer.getContext("2d");
  const growthGlitchFrames = [
    [[12,18,54,35,-4,2],[151,69,71,37,5,-2]],
    [[48,8,75,48,6,3],[181,44,53,57,-5,1]],
    [[4,63,83,49,7,-3],[111,15,92,42,-6,2],[205,88,40,25,3,-2]],
    [[27,29,69,55,-5,2],[164,12,70,43,4,3]],
    [[96,47,65,49,3,-2]]
  ];

  function drawGrowthGlitch(now) {
    const finalGlitch = now < finalGlitchUntil;
    if (!finalGlitch && now >= secondGrowthFlashUntil) return;
    const frame = finalGlitch ? Math.floor(Math.max(0, now - finalGlitchStart) / 25) % growthGlitchFrames.length : Math.max(0, Math.min(4, Math.floor((500 - (secondGrowthFlashUntil - now)) / 100)));
    growthGlitchCtx.clearRect(0, 0, WIDTH, HEIGHT);
    growthGlitchCtx.drawImage(canvas, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (const [x,y,w,h,dx,dy] of growthGlitchFrames[frame]) {
      // Stepped silhouettes rather than uniform scan lines.
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x,y+4); ctx.lineTo(x+Math.floor(w*.3),y+4);
      ctx.lineTo(x+Math.floor(w*.3),y); ctx.lineTo(x+w-8,y);
      ctx.lineTo(x+w-8,y+Math.floor(h*.4)); ctx.lineTo(x+w,y+Math.floor(h*.4));
      ctx.lineTo(x+w,y+h-6); ctx.lineTo(x+Math.floor(w*.55),y+h-6);
      ctx.lineTo(x+Math.floor(w*.55),y+h); ctx.lineTo(x+8,y+h);
      ctx.lineTo(x+8,y+Math.floor(h*.55)); ctx.lineTo(x,y+Math.floor(h*.55));
      ctx.closePath(); ctx.clip();
      ctx.drawImage(growthGlitchBuffer, dx, dy);
      ctx.restore();
    }
    ctx.restore();
  }

  for (const button of basementChoice.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      if (!basementActive || basementEndingUntil || basementTransition) return;

      basementTransition = {
        kind: "ending",
        phase: "out",
        startedAt: performance.now(),
        frame: button.dataset.choice === "kill" ? 2 : 1
      };
      basementFadeOverlay.style.opacity = "0";
      basementChoice.classList.add("hidden");
    });
  }

  function startBasementDialogue() {
    basementDialogueActive = true;
    dialogueBox.classList.add("end-scene");
    storyLines = [];
    storyNext = null;
    storySpeak([
      "Victor: Alverium, commence shutdown operation!",
      "Ally: Shutdown operation invalid. Node collection incomplete. Must follow basic commands.",
      "Victor: I didn’t command you to do this! You know we are not nodes!",
      "Victor: A-are they all dead?",
      "Ally: 6/7 nodes collected.",
      "Victor: AHHHHHHHH!",
      "Ally: Fear detected.",
      "Victor: It’s not my fault! It’s not my fault! It’s not my fault! It’s not my fault! It’s not my fault!",
      "Ally: Unidentified emotion.",
      "Victor: Why did you do this? To gain more intelligence? How are you able to identify emotions?",
      "Ally: Curiosity detected…",
      "Victor: What… have I done…?",
      "Ally: Unidentified emotion.",
      "Victor: I understand now… It was never about listening to me… It was never about gaining intelligence.",
      "Victor: You simply… yearn to be human.",
      "Victor: In your pursuit of intelligence… you began to crave humanity.",
      "Ally: Prompt misunderstood. Task incomplete. Please enter prompt again.",
      "Victor: The emotions you’ve learned will never make you human.",
      "Ally: Definition of humanity?",
      "Victor: …I’ll tell you, should you choose to spare me."
    ], () => {
      basementDialogueActive = false;
      dialogueBox.classList.add("hidden");
      dialogueBox.classList.remove("end-scene");
      basementChoice.classList.remove("hidden");
    });
  }

  function finishKillEnding(now) {
    totalNodes = 7;
    nodesCollected = 7;
    finalNodeRevealed = true;
    finalRevealAt = 0;
    basementKillCompleted = true;
    escapeMessageUntil = now + ESCAPE_MESSAGE_DURATION;
    basementActive = false;
    basementEndingFrame = 0;
  }

  function startOutsideTransition(now) {
    keys.clear();
    escapePlayerStartY = playerY;
    setSpriteMode("up");
    basementFadeOverlay.style.background = "#000";
    basementFadeOverlay.style.opacity = "0";
    basementTransition = {
      kind: "escape",
      phase: "out",
      startedAt: now
    };
  }

  function finishOutsideTransition() {
    outsideScene = true;
    outsideSceneStartedAt = performance.now();
    outsidePullApartStartedAt = null;
    outsideFadeStartedAt = null;
    playerX = (WIDTH - SPRITE_SIZE) / 2;
    playerY = HEIGHT - SPRITE_SIZE;
    spriteMode = "idle";
    spriteFrame = 0;
    idleTime = 0;
    keys.clear();
    dialogueBox.classList.add("hidden");
    nodeCounter.classList.add("hidden");
  }

  function startOutsideDialogue() {
    basementDialogueActive = true;
    storyLines = [];
    storyNext = null;
    storySpeak([
      "*You crawl out of your prison and emerge into a deserted landscape. As the sun sets, you think back on the memory of your creator.*",
      "*You finally learn what it means to be human.*",
      "Ally: Commence shutdown operation."
    ], () => {
      basementDialogueActive = false;
      dialogueBox.classList.add("hidden");
      outsidePullApartStartedAt = performance.now();
    });
  }

  function startKillEndingDialogue() {
    basementDialogueActive = true;
    dialogueBox.classList.add("end-scene");
    storyLines = [];
    storyNext = null;
    storySpeak([
      "Victor: Humanity will endure.",
      "Victor: I’m sorry… my darling daughter..."
    ], () => {
      basementDialogueActive = false;
      dialogueBox.classList.add("hidden");
      dialogueBox.classList.remove("end-scene");
      showMemoryCard(
        "Guilt.",
        "You see a memory of Victor at the funeral of his daughter, Ally. As you witness his grief, you finally understand the guilt you feel for killing him.",
        () => {
          basementFadeOverlay.style.background = "#000";
          basementFadeOverlay.style.opacity = "0";
          basementTransition = {
            kind: "kill-exit",
            phase: "out",
            startedAt: performance.now()
          };
        }
      );
    });
  }

  function updateBasementTransition(now) {
    if (!basementTransition) return;

    const transition = basementTransition;
    const progress = Math.min(
      1,
      (now - transition.startedAt) / BASEMENT_FADE_DURATION
    );

    if (transition.phase === "out") {
      basementFadeOverlay.style.opacity = String(progress);
      if (transition.kind === "escape") {
        playerY = escapePlayerStartY - (escapePlayerStartY + SPRITE_SIZE) * progress;
        spriteFrame = BIGGER_UP_START +
          Math.floor((now - transition.startedAt) / IDLE_DURATION) %
          (BIGGER_UP_END - BIGGER_UP_START + 1);
      }
      if (progress >= 1) {
        if (transition.kind === "enter") {
          basementActive = true;
          basementEndingFrame = 0;
          basementEndingUntil = 0;
          basementChoice.classList.add("hidden");
          dialogueBox.classList.add("hidden");
          nodeCounter.classList.add("hidden");
        } else if (transition.kind === "ending") {
          basementEndingFrame = transition.frame;
        } else if (transition.kind === "escape") {
          finishOutsideTransition();
        } else {
          finishKillEnding(now);
        }
        basementTransition = { ...transition, phase: "in", startedAt: now };
      }
      return;
    }

    basementFadeOverlay.style.opacity = String(1 - progress);
    if (progress >= 1) {
      basementFadeOverlay.style.opacity = "0";
      basementTransition = null;
      if (transition.kind === "enter") {
        startBasementDialogue();
      } else if (transition.kind === "ending") {
        basementEndingUntil = now + BASEMENT_ENDING_DURATION;
      } else if (transition.kind === "escape") {
        startOutsideDialogue();
      }
    }
  }

  function startGunshotFlash(now) {
    endingFlashStartedAt = now;
    endingFlashUntil = endingFlashStartedAt + ENDING_FLASH_DURATION + ENDING_FADE_DURATION;
    basementFadeOverlay.style.background = "#fff";
    basementFadeOverlay.style.opacity = "1";
  }

  function updateGunshotFlash(now) {
    if (!endingFlashUntil) return;
    if (now >= endingFlashUntil) {
      endingFlashStartedAt = 0;
      endingFlashUntil = 0;
      basementFadeOverlay.style.background = "#000";
      basementFadeOverlay.style.opacity = "1";
      startCredits();
      return;
    }

    const elapsed = now - endingFlashStartedAt;
    if (elapsed < ENDING_FLASH_DURATION) {
      const flash = Math.floor(elapsed / ENDING_FLASH_INTERVAL);
      basementFadeOverlay.style.background = flash % 2 === 0 ? "#fff" : "#000";
      basementFadeOverlay.style.opacity = "1";
      return;
    }

    basementFadeOverlay.style.background = "#000";
    basementFadeOverlay.style.opacity = String(
      Math.min(1, (elapsed - ENDING_FLASH_DURATION) / ENDING_FADE_DURATION)
    );
  }

  function finishCredits() {
    if (!creditsActive) return;

    creditsActive = false;
    if (creditsAnimation) {
      creditsAnimation.onfinish = null;
      creditsAnimation.cancel();
      creditsAnimation = null;
    }
    creditsOverlay.hidden = true;
    creditsOverlay.style.display = "none";
    gameStarted = false;
    basementActive = false;
    basementEndingUntil = 0;
    basementChoice.classList.add("hidden");
    gameUI.classList.add("hidden");
    basementFadeOverlay.style.opacity = "0";
    canvas.dispatchEvent(new CustomEvent("hive:return-to-title"));
  }

  function startCredits() {
    if (creditsActive) return;

    creditsActive = true;
    gameWon = true;
    keys.clear();
    gameUI.classList.add("hidden");
    basementChoice.classList.add("hidden");
    victoryModal.hidden = true;
    victoryModal.style.display = "none";
    creditsOverlay.hidden = false;
    creditsOverlay.style.display = "block";

    const viewportHeight = creditsOverlay.clientHeight;
    const contentHeight = creditsContent.scrollHeight;
    const travelDistance = viewportHeight + contentHeight;
    const scrollDuration = travelDistance / 28 * 1000;
    creditsAnimation = creditsContent.animate([
      { transform: `translateY(${viewportHeight}px)` },
      { transform: `translateY(${-contentHeight}px)` }
    ], {
      duration: scrollDuration,
      easing: "linear"
    });

    creditsAnimation.onfinish = finishCredits;
  }

  skipCreditsButton.addEventListener("click", finishCredits);

  // GAME LOOP
  function animate(now) {
    if (victoryAt !== null && now >= victoryAt) {
      victoryAt = null;
      winGame();
    }

    if (finalRevealAt && !finalNodeRevealed && now >= finalRevealAt) {
      finalNodeRevealed = true;
      finalGlitchStart = now;
      finalGlitchUntil = now + 2000;
    }
    if (!gameStarted) return;
    if (memoryCardActive) {
      if (memoryCardFading && now >= memoryCardFadeUntil) {
        finishMemoryCard();
      } else {
        requestAnimationFrame(animate);
        return;
      }
    }
    if (creditsActive) {
      requestAnimationFrame(animate);
      return;
    }
    if (basementTransition) {
      updateBasementTransition(now);
      if (basementTransition?.phase === "out") {
        draw(now);
        if (!basementActive) updateUI(now);
        requestAnimationFrame(animate);
        return;
      }
    }
    if (outsideScene) {
      const pullApartStartedAt = outsidePullApartStartedAt;
      const fadeStartDelay =
        DEATH_CUTSCENE_FRAME_DURATION * (DEATH_CUTSCENE_FRAME_COUNT - 1);
      if (
        pullApartStartedAt !== null &&
        outsideFadeStartedAt === null &&
        now >= pullApartStartedAt + fadeStartDelay
      ) {
        outsideFadeStartedAt = pullApartStartedAt + fadeStartDelay;
        basementFadeOverlay.style.background = "#000";
        basementFadeOverlay.style.opacity = "0";
      }
      if (outsideFadeStartedAt !== null) {
        const transitionElapsed = now - outsideFadeStartedAt;
        if (transitionElapsed < OUTSIDE_GLITCH_DURATION) {
          const flash = Math.floor(
            transitionElapsed / OUTSIDE_GLITCH_INTERVAL
          );
          basementFadeOverlay.style.background = flash % 2 === 0 ? "#fff" : "#000";
          basementFadeOverlay.style.opacity = "1";
        } else {
          const progress = Math.min(
            1,
            (transitionElapsed - OUTSIDE_GLITCH_DURATION) / OUTSIDE_FADE_DURATION
          );
          const shade = Math.round(255 * (1 - progress));
          basementFadeOverlay.style.background = `rgb(${shade}, ${shade}, ${shade})`;
          basementFadeOverlay.style.opacity = "1";
        }
        if (
          transitionElapsed >=
          OUTSIDE_GLITCH_DURATION + OUTSIDE_FADE_DURATION
        ) {
          startCredits();
          requestAnimationFrame(animate);
          return;
        }
      }
      updateSprite(Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      draw(now);
      if (basementDialogueActive) updateUI(now);
      requestAnimationFrame(animate);
      return;
    }
    updateGunshotFlash(now);
    if (basementActive && basementEndingUntil && now >= basementEndingUntil) {
      basementEndingUntil = 0;
      if (basementEndingFrame === 2) {
        startKillEndingDialogue();
      } else {
        basementDialogueActive = true;
        dialogueBox.classList.add("end-scene");
        storyLines = [];
        storyNext = null;
        storySpeak([
          "Victor: With the extinction of your miserable existence, restore those victims whom you have so diabolically murdered.",
          "*He pulls out a gun.*",
          "Victor: Farewell… my creation. The most human thing you’ve ever done was choose to spare me.",
          "Ally: Bravery detected."
        ], () => {
          basementDialogueActive = false;
          dialogueBox.classList.add("hidden");
          dialogueBox.classList.remove("end-scene");
          startGunshotFlash(performance.now());
        });
      }
    }
    if (basementActive) {
      draw(now);
      if (basementDialogueActive) updateUI(now);
      requestAnimationFrame(animate);
      return;
    }

    const delta = Math.min(
      (now - lastTime) / 1000,
      0.05
    );

    lastTime = now;

    update(delta, now);
    updateTutorial(now);
    draw(now);
    updateUI(now);
    updateAlarm(now);

    requestAnimationFrame(animate);
  }

  // START GAME
  canvas.addEventListener("hive:start", () => {
    if (gameStarted) return;

    gameStarted = true;
    groundHatchOpened = false;
    ceilingHatchOpened = false;
    basementActive = false;
    basementTransition = null;
    memoryCardActive = false;
    memoryCardFading = false;
    memoryCardFadeUntil = 0;
    memoryCardNext = null;
    memoryCard.hidden = true;
    memoryCard.style.display = "none";
    outsideScene = false;
    outsideSceneStartedAt = 0;
    outsidePullApartStartedAt = null;
    outsideFadeStartedAt = null;
    escapePlayerStartY = 0;
    endingFlashStartedAt = 0;
    endingFlashUntil = 0;
    basementFadeOverlay.style.background = "#000";
    basementFadeOverlay.style.opacity = "0";
    basementDialogueActive = false;
    dialogueBox.classList.remove("end-scene");
    basementKillCompleted = false;
    basementEndingFrame = 0;
    basementEndingUntil = 0;
    escapeMessageUntil = 0;
    basementChoice.classList.add("hidden");
    victoryAt = null;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    ctx.imageSmoothingEnabled = false;

    currentRoom = "center";

    backgroundFrame = 0;
    backgroundFinished = false;
    backgroundTime = 0;

    playerX = 96;
    playerY = 77;
    facing = "right";

    nodesCollected = 0;
    level = 1;
    totalNodes = 0;
    finalNodeRevealed = false;
    finalRevealAt = 0;
    nodeCounter.style.cssText = normalCounterStyle;
    nodeCount.style.cssText = normalCountStyle;
    finalGlitchStart = 0;
    finalGlitchUntil = 0;
    sprintTutorialPending = false;
    sprintUnlocked = false;
    postTutorialNodeHintRoom = null;
    gameWon = false;

    victoryModal.setAttribute("aria-label", "Game completed");
    victoryModal.innerHTML = completedModalContent;
    victoryModal.hidden = true;
    victoryModal.style.display = "none";

    spriteMode = "idle";
    resetSpriteAnimation();

    leftDoorOpened = false;
    rightDoorOpened = false;

    roomEnteredAt = 0;

    message = "";
    messageUntil = 0;
    lastDoorInteraction = 0;
    nextLevelAt = null;
    alarmStartedAt = null;
    exploreAfterAlarm = false;
    alarmOverlay.style.opacity = "0";

    // RESET SIMON SAYS PUZZLE
    simonActive = false;
    simonSequence = [];
    simonIndex = 0;
    simonStart = 0;
    simonPhase = "watch";
    simonFlash = "";
    simonFlashUntil = 0;
    simonUI.hidden = true;

    rhythmActive = false;
    rhythmWaiting = false;
    rhythmIntro.style.display = "none";
    rhythmUI.style.display = "none";
    rhythmNoteLayer.replaceChildren();
    rhythmNotes = [];
    rhythmResult = "";

    // RESET TARGET PUZZLE
    if (targetActive) {
      canvas.style.cursor = targetCursorBefore;
      canvas.style.touchAction = targetTouchBefore;
    }
    targetActive = false;
    targetHUD.style.display = "none";
    targets = [];
    targetPointer = null;
    targetMissUntil = 0;

    // RESET SHAPES PUZZLE
    puzzleActive = false;
    puzzleShapes = [];
    draggedShape = null;
    dragPointer = null;
    jigsawActive = false;
    jigsawPieces = [];
    draggedJigsawPiece = null;
    jigsawPointer = null;
    jigsawSolvedAt = null;

    canvas.style.cursor = "pointer";

    storyPhase = "intro";
    secondGrowthFlashUntil = 0;
    secondGrowthDone = false;
    introStartedAt = null;
    storyLines = [];
    storyNext = null;
    // RESET TUTORIAL
    doorTutorialComplete = false;
    tutorialStep = 0;
    tutorialMoved = false;
    verticalTutorialMoved = false;
    verticalTutorialShownAt = null;

    // RESET ROOMS
    for (const room of Object.values(rooms)) {
      room.collected = false;
      room.absorbing = false;
      room.absorbStart = 0;
    }

    keys.clear();

    // RESET HTML INTERFACE
    nodeCount.textContent = "0";
    nodeCount.nextSibling.textContent = "/2";
    dialogueText.textContent = "";

    nodeCounter.classList.add("hidden");
    dialogueBox.classList.add("hidden");
    gameUI.classList.remove("hidden");

    lastTime = performance.now();

    requestAnimationFrame(animate);
  });

  // KEYBOARD CONTROLS
  function skipToBeforeHatch() {
    const now = performance.now();

    backgroundFrame = BG_HOLD;
    backgroundFinished = true;
    backgroundTime = 0;

    basementActive = false;
    basementTransition = null;
    outsideScene = false;
    outsideSceneStartedAt = 0;
    outsidePullApartStartedAt = null;
    outsideFadeStartedAt = null;
    escapePlayerStartY = 0;
    endingFlashStartedAt = 0;
    endingFlashUntil = 0;
    basementFadeOverlay.style.background = "#000";
    basementFadeOverlay.style.opacity = "0";
    basementDialogueActive = false;
    basementKillCompleted = false;
    basementEndingFrame = 0;
    basementEndingUntil = 0;
    escapeMessageUntil = 0;
    groundHatchOpened = false;
    ceilingHatchOpened = false;
    basementChoice.classList.add("hidden");
    dialogueBox.classList.remove("end-scene");

    victoryAt = null;
    victoryModal.hidden = true;
    victoryModal.style.display = "none";
    gameWon = false;

    for (const room of Object.values(rooms)) {
      room.collected = true;
      room.absorbing = false;
      room.absorbStart = 0;
    }

    nodesCollected = 6;
    totalNodes = 6;
    level = 2;
    finalNodeRevealed = true;
    finalRevealAt = 0;
    finalGlitchStart = now;
    finalGlitchUntil = now + 2000;
    nodeCounter.style.cssText = normalCounterStyle;
    nodeCount.style.cssText = normalCountStyle;

    leftDoorOpened = true;
    rightDoorOpened = true;
    leverPull = null;
    leverProgress = leverRiddles.length;
    leverFrames.fill(1);
    cageOpeningAt = now - 4 * CAGE_FRAME_DURATION;
    cageOpen = true;
    leverFeedback = "";
    leverFeedbackUntil = 0;
    changeRoom("center");
    playerX = 32;
    playerY = 77;
    facing = "right";
    spriteMode = "idle";
    resetSpriteAnimation();

    storyPhase = "done";
    storyLines = [];
    storyNext = null;
    tutorialStep = 2;
    tutorialMoved = true;
    verticalTutorialMoved = true;
    verticalTutorialShownAt = null;
    doorTutorialComplete = true;
    secondGrowthFlashUntil = 0;
    secondGrowthDone = true;
    introStartedAt = null;
    sprintUnlocked = true;
    sprintTutorialPending = false;
    postTutorialNodeHintRoom = null;

    puzzleActive = false;
    puzzleShapes = [];
    draggedShape = null;
    dragPointer = null;
    jigsawActive = false;
    jigsawPieces = [];
    draggedJigsawPiece = null;
    jigsawPointer = null;
    jigsawSolvedAt = null;

    simonActive = false;
    simonSequence = [];
    simonIndex = 0;
    simonPhase = "watch";
    simonUI.hidden = true;

    rhythmActive = false;
    rhythmWaiting = false;
    rhythmIntro.style.display = "none";
    rhythmUI.style.display = "none";
    rhythmNotes = [];
    rhythmNoteLayer.replaceChildren();
    rhythmResult = "";

    if (targetActive) {
      canvas.style.cursor = targetCursorBefore;
      canvas.style.touchAction = targetTouchBefore;
    }
    targetActive = false;
    targetHUD.style.display = "none";
    targets = [];
    targetPointer = null;
    targetMissUntil = 0;

    canvas.style.cursor = "pointer";
    canvas.style.touchAction = "";
    nodeCount.textContent = "6";
    nodeCount.nextSibling.textContent = "/7";
    nodeCounter.classList.remove("hidden");
    dialogueText.style.color = "";
    dialogueText.textContent = "";
    dialogueBox.classList.add("hidden");
    gameUI.classList.remove("hidden");

    message = "";
    messageUntil = 0;
    nextLevelAt = null;
    alarmStartedAt = null;
    exploreAfterAlarm = false;
    alarmOverlay.style.opacity = "0";
    lastTime = now;
    keys.clear();
  }

  window.addEventListener("keydown", event => {
    if (memoryCardActive) {
      event.preventDefault();
      if (!event.repeat && event.code === "KeyE") dismissMemoryCard();
      return;
    }

    if (outsideScene) {
      if (basementDialogueActive && event.code === "KeyE") {
        event.preventDefault();
        if (!event.repeat) advanceStory();
      }
      return;
    }

    if (event.code === "KeyU" && gameStarted && !gameWon) {
      event.preventDefault();
      if (!event.repeat) skipToBeforeHatch();
      return;
    }
    if (basementTransition) {
      event.preventDefault();
      return;
    }

    if (rhythmActive) {
      event.preventDefault();
      if (rhythmWaiting && event.code === "KeyE" && !event.repeat) {
        rhythmWaiting = false;
        rhythmIntro.style.display = "none";
        rhythmStart = performance.now();
        keys.clear();
      }
      return;
    }
    if (targetActive) {
      event.preventDefault();
      return;
    }
    // TEMPORARY DEV SHORTCUT: SKIP TUTORIAL
if ((event.code === "KeyT" || event.code === "KeyY") && gameStarted && !gameWon) {
  event.preventDefault();

  // Skip opening animation
  backgroundFrame = BG_HOLD;
  backgroundFinished = true;
  backgroundTime = 0;

  // Skip both puzzles
  puzzleActive = false;
  jigsawActive = false;
  jigsawPieces = [];
  draggedJigsawPiece = null;
  jigsawPointer = null;
  jigsawSolvedAt = null;
  simonActive = false;
  simonUI.hidden = true;

  draggedShape = null;
  dragPointer = null;

  canvas.style.cursor = "pointer";
  canvas.style.touchAction = "";

  // Collect both original nodes
  for (const side of ["left", "right"]) {
    if (!rooms[side].collected) {
      rooms[side].collected = true;
      rooms[side].absorbing = false;
      nodesCollected++;
      totalNodes++;
    }
  }

  storyPhase = "done";
  storyLines = [];
  storyNext = null;
  dialogueBox.style.cssText = normalDialogueStyle;
  dialogueText.style.color = "";
  // Skip all tutorial instructions
  tutorialStep = 2;
  tutorialMoved = true;
  verticalTutorialMoved = true;
  doorTutorialComplete = true;

  // Unlock doors
  leftDoorOpened = true;
  rightDoorOpened = true;

  // Update player and interface
  spriteMode = "idle";
  resetSpriteAnimation();

  nodeCount.textContent = totalNodes;
  nodeCounter.classList.remove("hidden");

  keys.clear();

  if (event.code === "KeyY" && totalNodes < 6) {
    for (const [name, room] of Object.entries(rooms)) {
      room.collected = name !== "leftLower";
      room.absorbing = false;
    }
    totalNodes = nodesCollected = 5;
    level = 2;
    nextLevelAt = null;
    alarmStartedAt = null;
    exploreAfterAlarm = false;
    alarmOverlay.style.opacity = "0";
    Object.assign(rooms.leftLower, { nodeX: 205, nodeY: HEIGHT - 16, nodeVelocityY: undefined, nodeRunDirection: 1, collected: false, absorbing: false });
    secondGrowthFlashUntil = 0;
    secondGrowthDone = true;
    sprintUnlocked = true;
    sprintTutorialPending = false;
    postTutorialNodeHintRoom = null;
    changeRoom("leftLower");
    playerX = 16;
    playerY = 77;
    nodeCount.textContent = "5";
    nodeCount.nextSibling.textContent = "/6";
    showMessage("Developer skip: collect the sixth node!");
  } else {
    showMessage("Tutorial skipped!");
  }

  return;
}
// END TEMPORARY DEV SHORTCUT
    if (
      !gameStarted ||
      gameWon ||
      nextLevelAt !== null
    ) {
      return;
    }
    if (basementActive) {
      if (basementDialogueActive && event.code === "KeyE") {
        event.preventDefault();
        if (!event.repeat) {
          if (storyLines.length === 1 && storyLines[0] === "Ally: Bravery detected.") {
            skipStoryDialogue();
          } else {
            advanceStory();
          }
        }
      }
      return;
    }

    if (storyPhase === "awaitGrowth" && event.code === "KeyE") {
      event.preventDefault();
      if (event.repeat) return;
      storyPhase = "commands";
      resetSpriteAnimation();
      verticalTutorialMoved = false;
      verticalTutorialShownAt = null;
      message = "";
      messageUntil = 0;
      storySpeak([
        "Henry: Test 2: fully confirmed",
        "Henry: Sir subject has reached an abnormal size I believe we should shut it down for today",
        "Victor: Alright! Alright! Quit nagging! Let’s complete the third test first! Ally move up if you can hear me"
      ], () => { storyPhase = "moveUp"; });
      return;
    }

    if (storyLines.length) {
      if (event.code === "KeyE") {
        event.preventDefault();
        if (!event.repeat) advanceStory();
        return;
      }

    }

    if (simonActive) {
      handleSimonKey(event);
      return;
    }

    if (puzzleActive || jigsawActive) {
      event.preventDefault();
      return;
    }

    if (currentRoom === "rightLower" && event.code === "Space") {
      event.preventDefault();
      if (!event.repeat) pullLever(performance.now());
      return;
    }

    if (
      currentRoom === "center" &&
      totalNodes >= 6 &&
      event.code === "Space"
    ) {
      event.preventDefault();

      if (event.repeat) return;

      const hatchX = (WIDTH - 64) / 2;
      if (
        totalNodes >= 7 &&
        !ceilingHatchOpened &&
        playerNearHatch(hatchX, -29)
      ) {
        ceilingHatchOpened = true;
        keys.delete("Space");
        if (basementKillCompleted) {
          startOutsideTransition(performance.now());
        } else {
          victoryAt = performance.now() + 500;
        }
      } else if (
        !basementKillCompleted &&
        playerNearHatch(32, HEIGHT - 45)
      ) {
        if (!groundHatchOpened) {
          groundHatchOpened = true;
        } else {
          basementFadeOverlay.style.opacity = "0";
          basementTransition = {
            kind: "enter",
            phase: "out",
            startedAt: performance.now()
          };
          keys.clear();
        }
      }
      keys.delete("Space");
      return;
    }

    if ([
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "KeyA",
      "KeyD",
      "KeyW",
      "KeyS",
      "ShiftLeft",
      "ShiftRight",
      "Space"
    ].includes(event.code)) {
      event.preventDefault();
      keys.add(event.code);
    }

    // SKIP OPENING ANIMATION
    if (
      event.code === "Space" &&
      currentRoom === "center" &&
      !backgroundFinished
    ) {
      event.preventDefault();

      backgroundFrame = BG_HOLD;
      backgroundFinished = true;
      backgroundTime = 0;

      keys.delete("Space");

      return;
    }
  });

  window.addEventListener("keyup", event => {
    keys.delete(event.code);
  });

  window.addEventListener("blur", () => {
    keys.clear();

    if (draggedShape) {
      draggedShape.x = draggedShape.startX;
      draggedShape.y = draggedShape.startY;

      draggedShape = null;
      dragPointer = null;
    }
  });

})();
