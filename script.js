document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const taskCount = document.getElementById('task-count');
    const filterButtons = document.querySelector('.filter-buttons');
    const clearCompletedBtn = document.getElementById('clear-completed-btn');

    // App state
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    // --- FUNCTIONS ---

    // Save tasks to local storage
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Render tasks to the page
    const renderTasks = () => {
        taskList.innerHTML = '';

        const filteredTasks = tasks.filter(task => {
            if (currentFilter === 'active') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true; // 'all'
        });

        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.setAttribute('data-id', task.id);
            if (task.completed) {
                li.classList.add('completed');
            }

            li.innerHTML = `
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            `;
            taskList.appendChild(li);
        });

        updateTaskCount();
    };

    // Update the count of active tasks
    const updateTaskCount = () => {
        const activeTasks = tasks.filter(task => !task.completed).length;
        taskCount.textContent = `${activeTasks} item${activeTasks !== 1 ? 's' : ''} left`;
    };

    // Add a new task
    const addTask = (text) => {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
    };

    // Toggle a task's completed status
    const toggleTask = (id) => {
        tasks = tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks();
        renderTasks();
    };

    // Delete a task
    const deleteTask = (id) => {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    };

    // Clear all completed tasks
    const clearCompleted = () => {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
    };

    // --- EVENT LISTENERS ---

    // Form submission for new task
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        if (taskText) {
            addTask(taskText);
            taskInput.value = '';
        }
    });

    // Task list clicks (for delete and toggle)
    taskList.addEventListener('click', (e) => {
        const id = parseInt(e.target.closest('li').getAttribute('data-id'));
        if (e.target.classList.contains('task-checkbox')) {
            toggleTask(id);
        }
        if (e.target.closest('.delete-btn')) {
            deleteTask(id);
        }
    });

    // Filter button clicks
    filterButtons.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            document.querySelector('.filter.active').classList.remove('active');
            e.target.classList.add('active');
            currentFilter = e.target.getAttribute('data-filter');
            renderTasks();
        }
    });

    // Clear completed button click
    clearCompletedBtn.addEventListener('click', clearCompleted);

    // Initial render on page load
    renderTasks();
});