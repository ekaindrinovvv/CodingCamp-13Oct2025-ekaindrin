let einDb = [];

// Tambah task
function addTask() {
    const taskInput = document.getElementById('todo-input');
    const taskDate = document.getElementById('todo-date');

    if (validateInput(taskInput.value, taskDate.value)) {
        const newTask = {
            task: taskInput.value,
            date: taskDate.value,
        };

        // Tambahkan ke "database"
        einDb.push(newTask);

        renderTasks();

        // Kosongkan input setelah menambahkan
        taskInput.value = '';
        taskDate.value = '';
    }
}

// Render semua task
function renderTasks() {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    einDb.forEach((item, index) => {
        taskList.innerHTML += `<li>${item.task} - ${item.date}</li>`;
    });
}

// Hapus semua task
function deleteAllTasks() {
    einDb = []; // kosongkan array
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';
    console.log('Deleted all tasks');
}

// Hapus semua task
function filterTasks() {
    const filterDate = document.getElementById('todo-date').value;
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    // Jika tidak ada tanggal filter, tampilkan semua task
    if (filterDate.trim() === '') {
        renderTasks();
        return;
    }

    // Filter array task berdasarkan tanggal yang dipilih
    const filtered = einDb.filter(task => task.date === filterDate);

    if (filtered.length === 0) {
        taskList.innerHTML = '<li>Tidak ada task pada tanggal ini.</li>';
        return;
    }

    filtered.forEach(item => {
        taskList.innerHTML += `<li>${item.task} - ${item.date}</li>`;
    });
}

// Validasi input
function validateInput(task, date) {
    if (task.trim() === '' || date.trim() === '') {
        alert('Please enter both task and due date.');
        return false;
    }
    return true;
}