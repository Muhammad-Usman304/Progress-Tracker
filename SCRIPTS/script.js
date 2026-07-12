// Toggle project description display
function showdesc(button) {
  const project = button.closest(".project");
  const proj_desc = project.querySelector(".project-description");

  if (proj_desc.style.display === "none" || proj_desc.style.display === "") {
    proj_desc.style.display = "block";
  } else {
    proj_desc.style.display = "none";
  }
}

// Show add-project section and hide main content
document.querySelector("#addbtn").addEventListener("click", () => {
  document.querySelector(".add-project-section").style.display = "block";
  document.querySelector(".content").style.display = "none";
});

// -------------------::Fetch Data from Local Storage::--------------------
window.onload = function () {
  const savedProjects = localStorage.getItem("Tasks-Data");
  if (savedProjects) {
    document.querySelector(".details-table").innerHTML = savedProjects;
    attachCheckboxListeners();
  }
};

// -------------------::Add Tasks to a Project::-------------------------
var proj_tasks = document.querySelector("#project-tasks");
var add_task_btn = document.querySelector(".add-task-btn");
var tasks_div = document.querySelector(".tasks");
var tasks_of_project = [];

add_task_btn.addEventListener("click", () => {
  if (proj_tasks.value !== "" && !tasks_of_project.includes(proj_tasks.value)) {
    tasks_of_project.push(proj_tasks.value);

    tasks_div.innerHTML += `
    <div class="task-no">
      <p class="proj-tasks">${proj_tasks.value}</p>
      <div>
        <img src="/IMAGES/delete.svg" id="delete-task" onclick="deletetask(this)">
        <img src="/IMAGES/edit.svg" id="edit-task" onclick="edittask(this)">
      </div>
    </div>`;
    proj_tasks.value = "";
  } else {
    alert("Task already exists or empty.");
  }
});


function edittask(scope) {
  const new_task = prompt("Edit your task:", scope.parentElement.previousElementSibling.innerHTML);
  if (new_task) {
    scope.parentElement.previousElementSibling.innerHTML = new_task;
  }
  saveToLocalStorage();
}

function deletetask(scope) {
  scope.parentElement.parentElement.remove();
  saveToLocalStorage();
}

function saveToLocalStorage() {
  const localstorageDATA = document.querySelector(".details-table").innerHTML;
  localStorage.setItem("Tasks-Data", localstorageDATA); 
}

// -------------------::Add Project::-------------------------
document.querySelector("#add-proj-btn").addEventListener("click", () => {
  let temp = "";
  const proj_name = document.querySelector("#project-name").value;
  const proj_deadline = document.querySelector("#project-deadline").value;
  const proj_type = document.querySelector("#project-type").value;

  if (!proj_name || !proj_deadline || !proj_type) {
    alert("Please fill out all the fields!");
    return;
  }

  tasks_of_project.forEach(task => {
    temp += `
    <div style="display: flex;justify-content: space-between;">
      <div class="checked" style="padding-top: 5px;">
        <input type="checkbox" onclick="updateProgressBar(this.closest('.project'))" class="checkmark">
        <label>${task}</label>
      </div>
      <div>
        <img src="/IMAGES/delete.svg" id="delete-task" onclick="deletetask(this)">
        <img src="/IMAGES/edit.svg" id="edit-task" onclick="edittask(this)">
      </div>
    </div>`;
  });

  document.querySelector("#projects").innerHTML += `
    <div class="project" style="display: flex;">
      <div style="width: 900px;">
        <div class="project-name">
          <label class="proj-name" style="font-size: 20px;">${proj_name}</label>
          <button class="dropbtn" onclick="showdesc(this)">
            <img src="/IMAGES/arrowdown.svg" alt="">
          </button>
        </div>
        <div class="project-description" style="display: none;">${temp}</div>
      </div>
      <div style="width: 1px;height: inherit;background-color: grey;"></div>
      <div>
        <div class="progressbar" id="progress" style="display: flex;">
          <div class="progress-container">
            <div class="progress-bar" id="progress-bar"></div>
          </div>
          <h5 class="progress-info">0%</h5>
        </div>
      </div>
    </div>`;

  document.querySelector("#deadline").innerHTML += `<div class="date"><label>${proj_deadline}</label></div>`;
  document.querySelector("#type").innerHTML += `<div class="date"><label>${proj_type}</label></div>`;
  document.querySelector("#serial").innerHTML += `<div class="serial-no"><h3>${document.querySelectorAll(".serial-no").length + 1}</h3></div>`;

  document.querySelector("#project-name").value = "";
  document.querySelector("#project-deadline").value = "";
  document.querySelector("#project-type").value = "";
  tasks_div.innerHTML = "";
  tasks_of_project = [];

  saveToLocalStorage();

  attachCheckboxListeners();

  document.querySelector(".add-project-section").style.display = "none";
  document.querySelector(".content").style.display = "block";
});

function attachCheckboxListeners() {
  const checkboxes = document.querySelectorAll('.checkmark');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      updateProgressBar(this.closest('.project'));
    });
  });
}

// ------------------::Progress Bar Update::----------------------
function updateProgressBar(project) {
  const checkboxes = project.querySelectorAll('input[type="checkbox"]');
  const progressBar = project.querySelector(".progress-bar");
  const progressInfo = project.querySelector(".progress-info");

  const completedTasks = Array.from(checkboxes).filter(checkbox => checkbox.checked).length;
  const totalTasks = checkboxes.length;
  const percentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  progressBar.style.width = `${percentage}%`;
  progressInfo.innerHTML = `${Math.floor(percentage)}%`;

  saveToLocalStorage(); 
}

// ------------------::Role-based Display::----------------------
document.querySelector(".signin-btn").addEventListener("click", () => {
  const role = document.querySelector("#role").value;
  const fetchData_LS = localStorage.getItem("Tasks-Data");

  if (fetchData_LS) {
    document.querySelector(".details-table").innerHTML = fetchData_LS;
  }

  if (role === "admin") {
    document.querySelector(".login-section").style.display = "none";
    document.querySelector(".bar").style.display = "flex";
  } else if (role === "User") {
    document.querySelector(".login-section").style.display = "none";
    document.querySelector(".bar").style.display = "none";
    document.querySelector(".content").style.height = "99%";
    document.querySelector(".details-table").style.height = "93%";
  }

  document.querySelector(".content").style.display = "block";
  document.querySelector(".add-project-section").style.display = "none";
});
