let tasks = JSON.parse(localStorage.getItem("mytasks")) || [];

function save() {
  localStorage.setItem("mytasks", JSON.stringify(tasks));
}

function show() {
  let ul = document.getElementById("tasks");
  if (!ul) return; 

  ul.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onclick = function() {
      tasks[i].done = checkbox.checked;
      save();
      show();
    };

    let span = document.createElement("span");
    span.textContent = task.text;
    if (task.done) {
      span.className = "done";
    }

    let btn = document.createElement("button");
    btn.textContent = "X";
    btn.className = "delete";
    btn.onclick = function() {
      tasks.splice(i, 1);
      save();
      show();
    };

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btn);
    ul.appendChild(li);
  }
}

function addTask() {
  let input = document.getElementById("newtask");
  if (!input) return;

  let text = input.value.trim();

  if (text != "") {
    tasks.push({text: text, done: false});
    save();
    show();
    input.value = "";
  }
}


document.getElementById("newtask").onkeypress = function(e) {
  if (e.key == "Enter") {
    addTask();
  }
};


show();

let themeBtn = document.getElementById("theme");

function toggleTheme() {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    themeBtn.textContent = "🌑";
    localStorage.setItem("theme", "light");
  } else {
    document.body.classList.add("dark");
    themeBtn.textContent = "🌑";
    localStorage.setItem("theme", "dark");
  }
}

themeBtn.onclick = toggleTheme;


let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "🌑";
}