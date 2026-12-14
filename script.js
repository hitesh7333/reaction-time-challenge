const target = document.querySelector("#target");
const message = document.querySelector("#target-message");
const hint = document.querySelector("#target-hint");
const lastResult = document.querySelector("#last-result");
const bestResult = document.querySelector("#best-result");
const roundDisplay = document.querySelector("#round");

let state = "idle";
let signalTime = 0;
let timerId;
let round = 1;
let best = null;

function showMilliseconds(value) {
  return `${value} <small>ms</small>`;
}

function startRound() {
  window.clearTimeout(timerId);
  state = "waiting";
  target.className = "target waiting";
  target.setAttribute("aria-label", "Wait for green, then click");
  message.textContent = "Wait for green…";
  hint.textContent = "don't click too soon";
  timerId = window.setTimeout(() => {
    state = "go";
    signalTime = performance.now();
    target.className = "target go";
    target.setAttribute("aria-label", "Green! Click now");
    message.textContent = "NOW!";
    hint.textContent = "click as fast as you can";
  }, 1500 + Math.random() * 3000);
}

function finishRound() {
  const reaction = Math.round(performance.now() - signalTime);
  state = "result";
  round += 1;
  roundDisplay.textContent = String(round).padStart(2, "0");
  lastResult.innerHTML = showMilliseconds(reaction);
  if (best === null || reaction < best) {
    best = reaction;
    bestResult.innerHTML = showMilliseconds(best);
    message.textContent = "New personal best!";
  } else {
    message.textContent = reaction < 200 ? "Lightning fast!" : "Nice reflexes!";
  }
  hint.textContent = "click to try again";
  target.className = "target result";
  target.setAttribute("aria-label", "Try the reaction test again");
}

function handleClick() {
  if (state === "idle" || state === "result" || state === "early") {
    startRound();
    return;
  }
  if (state === "waiting") {
    window.clearTimeout(timerId);
    state = "early";
    target.className = "target early";
    target.setAttribute("aria-label", "Too soon. Click to try again");
    message.textContent = "Too soon!";
    hint.textContent = "wait for green next time · click to retry";
    return;
  }
  finishRound();
}

target.addEventListener("click", handleClick);
