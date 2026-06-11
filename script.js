let tasks = []

function addtask() {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({text, completed: false});
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }else {
        tasks = [];
    }
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        const taskText = document.createElement('span');

        taskText.textContent = task.text;
        taskText.classList.add('task-text');
        if (task.completed) {
            taskText.classList.add('completed');
        }

        li.appendChild(taskText);


        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        const completeBtn = document.createElement('button');
        completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
        completeBtn.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        const btnContainer = document.createElement('div');
        btnContainer.classList.add('task-buttons');
        btnContainer.appendChild(completeBtn);
        btnContainer.appendChild(deleteBtn);

        // Show Edit only when task is NOT completed
        if (!task.completed) {
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => {
                const newText = document.createElement('input');
                newText.type = 'text';
                newText.value = task.text;
                newText.classList.add('edit-input');
                li.replaceChild(newText, taskText);
                newText.focus();
                editBtn.textContent = 'Save';

                editBtn.onclick = () => {
                    const updatedText = newText.value.trim();
                    if (updatedText) {
                        task.text = updatedText;
                        saveTasks();
                    } else {
                        alert('Task cannot be empty!');
                    }
                    renderTasks();
                };
                newText.onkeypress = (e) => {
                    if (e.key === 'Enter') {
                        editBtn.click();
                    }
                    if (e.key === 'Escape') {
                        renderTasks();
                    }
                };
            };
            btnContainer.appendChild(editBtn);
        }

        li.appendChild(btnContainer);
        taskList.appendChild(li);

    });
}

window.addEventListener('load', () => {
    loadTasks();
    renderTasks();
});