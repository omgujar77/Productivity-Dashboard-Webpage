// Implementation of opening cards after clicks

function openFeatures() {
  var allElems = document.querySelectorAll(".elem");
  var fullElemPage = document.querySelectorAll(".fullElem");
  var fullElemPageBackBtn = document.querySelectorAll(".fullElem .back");

  allElems.forEach(function (elem) {
    elem.addEventListener("click", function () {
      fullElemPage[elem.id].style.display = "block";
    });
  });

  fullElemPageBackBtn.forEach(function (back) {
    back.addEventListener("click", function () {
      fullElemPage[back.id].style.display = "none";
    });
  });
}
openFeatures();

// Implementation for weather - Functionality goes here

function weatherFunctionality() {
  // I have removed API key for security purpose
  var apiKey = "266c33b74af495600476c0a159beb696";
  var city = "Amravati";

  var header1Time = document.querySelector(".header1 h1");
  var header1Date = document.querySelector(".header1 h2");
  var header2Temp = document.querySelector(".header2 h2");
  var header2Condition = document.querySelector(".header2 h4");
  var precipitation = document.querySelector(".header2 .precipitation");
  var humidity = document.querySelector(".header2 .humidity");
  var wind = document.querySelector(".header2 .wind");

  var data = null;

  async function weatherAPICall() {
    var response = await fetch(
      `http://api.weatherstack.com/v1/current.json?key=${apiKey}&q=${city}`
    );
    data = await response.json();

    header2Temp.innerHTML = `${data.current.temp_c}°C`;
    header2Condition.innerHTML = `${data.current.condition.text}`;
    wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
    humidity.innerHTML = `Humidity: ${data.current.humidity}%`;
    precipitation.innerHTML = `Heat Index : ${data.current.heatindex_c}%`;
  }

  weatherAPICall();

  function timeDate() {
    const totalDaysOfWeek = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];

    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    var date = new Date();
    var dayOfWeek = totalDaysOfWeek[date.getDay()];
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var seconds = date.getSeconds();
    var tarik = date.getDate();
    var month = monthNames[date.getMonth()];
    var year = date.getFullYear();

    header1Date.innerHTML = `${tarik} ${month}, ${year}`;

    if (hours > 12) {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart(
        "2",
        "0"
      )}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart(
        "2",
        "0"
      )} PM`;
    } else {
      header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart(
        "2",
        "0"
      )}:${String(minutes).padStart("2", "0")}:${String(seconds).padStart(
        "2",
        "0"
      )} AM`;
    }
  }

  setInterval(() => {
    timeDate();
  }, 1000);
}
weatherFunctionality();

// Implementation for To DO = List functionality goes here

function todoList() {
  var currentTask = [];

  if (localStorage.getItem("currentTask")) {
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
  } else {
    console.log("Task list is Empty");
  }

  function renderTask() {
    var allTask = document.querySelector(".allTask");

    var sum = "";

    currentTask.forEach(function (elem, idx) {
      sum =
        sum +
        `<div class="task">
        <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
        <button id=${idx}>Mark as Completed</button>
        </div>`;
    });

    allTask.innerHTML = sum;

    localStorage.setItem("currentTask", JSON.stringify(currentTask));

    document.querySelectorAll(".task button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentTask.splice(btn.id, 1);
        renderTask();
      });
    });
  }
  renderTask();

  let form = document.querySelector(".addTask form");
  let taskInput = document.querySelector(".addTask form #task-input");
  let taskDetailsInput = document.querySelector(".addTask form textarea");
  let taskCheckbox = document.querySelector(".addTask form #check");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    currentTask.push({
      task: taskInput.value,
      details: taskDetailsInput.value,
      imp: taskCheckbox.checked,
    });
    renderTask();

    taskCheckbox.checked = false;
    taskInput.value = "";
    taskDetailsInput.value = "";
  });
}
todoList();

// Implementation for daily - planner functionality goes here

function dailyPlanner() {
  var dayPlanner = document.querySelector(".day-planner");

  var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};

  var hours = Array.from(
    { length: 18 },
    (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`
  );

  var wholeDaySum = "";
  hours.forEach(function (elem, idx) {
    var savedData = dayPlanData[idx] || "";

    wholeDaySum =
      wholeDaySum +
      `<div class= "day-planner-time">
  <p>${elem}</p>
  <input id="${idx}" type="text" placeholder="..." value="${savedData}">
  </div>`;
  });

  dayPlanner.innerHTML = wholeDaySum;

  var dayPlannerInput = document.querySelectorAll(".day-planner input");

  dayPlannerInput.forEach(function (elem) {
    elem.addEventListener("input", function () {
      console.log("hello");
      dayPlanData[elem.id] = elem.value;

      localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));
    });
  });
}
dailyPlanner();

// Implementation for Motivatinal - Quotes functionality goes here

function motivationalQuote() {
  var motivationQuoteContent = document.querySelector(".motivation-2 h1");
  var motivationAuthor = document.querySelector(".motivation-3 h2");

  async function fetchQuote() {
    let response = await fetch("https://api.quotable.io/random");
    let data = await response.json();

    motivationQuoteContent.innerHTML = data.content;
    motivationAuthor.innerHTML = data.author;
  }

  fetchQuote();
}
motivationalQuote();

// Implementation for pomodoro - Timer functionality goes here

function pomodoroTimer() {
  var timer = document.querySelector(".pomo-timer h1");
  var startBtn = document.querySelector(".pomo-timer .start-timer");
  var pauseBtn = document.querySelector(".pomo-timer .pause-timer");
  var resetBtn = document.querySelector(".pomo-timer .reset-timer");
  var session = document.querySelector(".pomodoro-fullpage .session");
  var isWorkSession = true;

  let totalSeconds = 25 * 60;
  let timerInterval = null;

  function updateTimer() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    timer.innerHTML = `${String(minutes).padStart("2", "0")}:${String(
      seconds
    ).padStart("2", "0")}`;
  }
  function startTimer() {
    clearInterval(timerInterval);

    if (isWorkSession) {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          isWorkSession = false;
          clearInterval(timerInterval);
          timer.innerHTML = "05:00";
          session.innerHTML = "Take a Break";
          session.style.backgroundColor = "var(--trio1-clr) ";
          totalSeconds = 5 * 60;
          updateTimer();
        }
      }, 1000);
    } else {
      timerInterval = setInterval(function () {
        if (totalSeconds > 0) {
          totalSeconds--;
          updateTimer();
        } else {
          isWorkSession = true;
          clearInterval(timerInterval);
          timer.innerHTML = "25:00";
          session.innerHTML = "Work Session";
          session.style.backgroundColor = "var(--trio5-clr) ";
          totalSeconds = 25 * 60;
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
  }
  function resetTimer() {
    clearInterval(timerInterval);
    totalSeconds = 25 * 60;
    updateTimer();
  }
  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}
pomodoroTimer();

// Implementation for Daily - Goals functionality goes here

function dailyGoals() {
  // Array to store goals
  let currentGoal = [];

  // Load goals from localStorage
  if (localStorage.getItem("currentGoal")) {
    currentGoal = JSON.parse(localStorage.getItem("currentGoal"));
  }

  // Select elements (MATCHING YOUR HTML)
  const form = document.querySelector(".daily-goal-container form");
  const goalInput = document.getElementById("goal-input");
  const allGoals = document.querySelector(".allGoals");

  // Render goals on page
  function renderGoal() {
    let sum = "";

    currentGoal.forEach((elem, idx) => {
      sum += `
      <div class="Goal">
        <h5>${elem.goal}</h5>
        <button data-id="${idx}">Completed✔️</button>
      </div>
    `;
    });

    allGoals.innerHTML = sum;

    // Save to localStorage
    localStorage.setItem("currentGoal", JSON.stringify(currentGoal));

    // Remove goal on button click
    document.querySelectorAll(".Goal button").forEach((btn) => {
      btn.addEventListener("click", function () {
        const index = this.getAttribute("data-id");
        currentGoal.splice(index, 1);
        renderGoal();
      });
    });
  }

  // Form submit (Add Goal)
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (goalInput.value.trim() === "") return;

    currentGoal.push({
      goal: goalInput.value.trim(),
    });

    goalInput.value = "";
    renderGoal();
  });

  // Initial render
  renderGoal();
}
dailyGoals();

// Implementation for Change - Theme functionality goes here

function changeTheme() {
  var rootElement = document.documentElement;
  var buttons = document.querySelectorAll(".theme, .mode");

  var flag = 0;

  function toggleTheme() {
    if (flag == 0) {
      rootElement.style.setProperty("--primary-clr", "#57595B");
      rootElement.style.setProperty("--secondary-clr", "#CCE5CF");
      rootElement.style.setProperty("--trio1-clr", "#ff0000");
      rootElement.style.setProperty("--trio2-clr", "#feba17");
      rootElement.style.setProperty("--trio3-clr", "#FF937E");
      rootElement.style.setProperty("--trio4-clr", "#fcf6d9");
      rootElement.style.setProperty("--trio5-clr", "#393E46");
      rootElement.style.setProperty("--red", "#ff0000");
      rootElement.style.setProperty("--green", "#393E46");
      rootElement.style.setProperty("--black", "#000000");
      flag = 1;

    } else if (flag == 1) {
      rootElement.style.setProperty("--primary-clr", "#030303");
      rootElement.style.setProperty("--secondary-clr", "#D4C9BE");
      rootElement.style.setProperty("--trio1-clr", "#123458");
      rootElement.style.setProperty("--trio2-clr", "#f9dfdf");
      rootElement.style.setProperty("--trio3-clr", "#393E46");
      rootElement.style.setProperty("--trio4-clr", "#fcf6d9");
      rootElement.style.setProperty("--trio5-clr", "#bb8ed0");
      rootElement.style.setProperty("--red", "#030303");
      rootElement.style.setProperty("--green", "#393E46");
      rootElement.style.setProperty("--black", "#000000");
      flag = 2;

    } else if (flag == 2) {
      rootElement.style.setProperty("--primary-clr", "#cf0f0f");
      rootElement.style.setProperty("--secondary-clr", "#fbefef");
      rootElement.style.setProperty("--trio1-clr", "#feba17");
      rootElement.style.setProperty("--trio2-clr", "#f9dfdf");
      rootElement.style.setProperty("--trio3-clr", "#f79a19");
      rootElement.style.setProperty("--trio4-clr", "#fcf6d9");
      rootElement.style.setProperty("--trio5-clr", "#bb8ed0");
      rootElement.style.setProperty("--red", "#ff0000");
      rootElement.style.setProperty("--green", "rgb(9, 138, 89)");
      rootElement.style.setProperty("--black", "#000000");
      flag = 0;
    }
  }

  // Both buttons
  buttons.forEach(function (btn) {
    btn.addEventListener("click", toggleTheme);
  });
}

changeTheme();
