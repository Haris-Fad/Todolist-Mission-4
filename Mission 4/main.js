// Bikin variable
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dateInput = document.getElementById("dateInput");
const btnAddTask = document.getElementById("btnAddTask");
const btnDelAll = document.getElementById("btnDelAll");
const btnCheckAll = document.getElementById("btnCheckAll");
const taskList = document.getElementById("taskList");
const doneTask = document.getElementById("doneTask");
const timeElement = document.getElementById("dateTime");

// Fungsi untuk menampilkan jam dan tanggal real-time
function updateDateTime() {
  const now = new Date();
  const date = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });
  const time = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  timeElement.innerHTML = `${date}<br>${time}`;
}
setInterval(updateDateTime, 1000);

// Event saat klik tombol Add Task
btnAddTask.addEventListener("click", (e) => {
  e.preventDefault();

  const task = taskInput.value.trim();
  const level = priority.value;
  const date = dateInput.value;

  // Validasi saat input
  if (!task || !level || !date) {
    alert("Tolong diisi dengan lengkap: Task, Priority, dan Date.");
    return;
  }

  // Buat elemen task baru
  const li = document.createElement("li");
  li.classList.add("task-item");

  // Tambahkan class warna berdasarkan priority
  if (level === "Low") {
    li.classList.add("low");
  } else if (level === "Medium") {
    li.classList.add("medium");
  } else if (level === "High") {
    li.classList.add("high");
  }

// Set data attributes agar bisa diakses kembali
  li.dataset.task = task;
  li.dataset.level = level;
  li.dataset.date = date;

// Isi HTML task
  li.innerHTML = `
    <section class="task-list">
      <input type="checkbox" class="checkbox" title="Tandai selesai?" />
      <span class="task-text"><strong>${task}</strong> <br> <small>Deadline: ${date}</small></span>
      <div class="btn-task-list">
        <button class="edit" type="button" title="Edit">✏️</button>
        <button class="delete" type="button" title="Hapus">🗑️</button>
      </div>
    </section>
  `;

// Cek deadline
  const today = new Date();
  const deadline = new Date(date);
  today.setHours(0, 0, 0, 0);
  deadline.setHours(0, 0, 0, 0);

  if (deadline < today) {
    li.classList.add("deadline-passed");
}


// Checkbox
  const checkbox = li.querySelector("input[type='checkbox']");
  checkbox.addEventListener("change", (e) => {
    if (e.target.checked) {
      li.classList.add("done");
      doneTask.appendChild(li);
    } else {
      li.classList.remove("done");
      taskList.appendChild(li);
    }
  });

// Button delete
  const btnDelete = li.querySelector(".delete");
  btnDelete.addEventListener("click", () => {
    li.remove();
  });

// Button edit
  const btnEdit = li.querySelector(".edit");
  btnEdit.addEventListener("click", () => {
    const currentTask = li.dataset.task;
    const newTask = prompt("Edit task:", currentTask);

    if (newTask && newTask.trim() !== "") {
      li.dataset.task = newTask.trim(); 
      const level = li.dataset.level;
      const date = li.dataset.date;

      const span = li.querySelector(".task-text");
      span.innerHTML = `<strong>${newTask}</strong> <br> <small>Deadline: ${date}</small>`;
    }
  });

  // Tambahkan ke list
  taskList.appendChild(li);

  // Reset input form
  taskInput.value = "";
  dateInput.value = "";
  priority.value = "Low";
});

// Tombol Delete All
  btnDelAll.addEventListener("click", () => {
    if (confirm("Yakin untuk menghapus semua task?")) {
      taskList.innerHTML = "";
      doneTask.innerHTML = "";
    }
  });

// Tombol Checked All
  btnCheckAll.addEventListener("click", () => {
    const allTasks = taskList.querySelectorAll("li");
    allTasks.forEach((li) => {
      const checkbox = li.querySelector("input[type='checkbox']");
      checkbox.checked = true;
      li.classList.add("done");
      doneTask.appendChild(li);
    });
  });