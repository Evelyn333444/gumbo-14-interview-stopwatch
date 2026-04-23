let startTime, elapsedTime = 0, timerInterval;

function timeToString(time) {
  let diffInHrs = time / 3600000;
  let hh = Math.floor(diffInHrs);

  let diffInMin = (diffInHrs - hh) * 60;
  let mm = Math.floor(diffInMin);

  let diffInSec = (diffInMin - mm) * 60;
  let ss = Math.floor(diffInSec);

  return `${hh.toString().padStart(2, '0')}:${mm.toString().padStart(2, '0')}:${ss.toString().padStart(2, '0')}`;
}

function toggle() {
  const btn = document.getElementById("startStop");
  if (btn.innerText === "Start") {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      document.getElementById("display").innerHTML = timeToString(elapsedTime);
    }, 10);
    btn.innerText = "Stop";
  } else {
    clearInterval(timerInterval);
    btn.innerText = "Start";
  }
}

function reset() {
  clearInterval(timerInterval);
  elapsedTime = 0;
  document.getElementById("display").innerHTML = "00:00:00";
  document.getElementById("startStop").innerText = "Start";
}