// Todo List Application

class TodoApp {
    constructor() {
        this.todos = JSON.parse(localStorage.getItem('todos')) || [];
        this.input = document.getElementById('todoInput');
        this.list = document.getElementById('todoList');
        this.addBtn = document.getElementById('addBtn');
        this.clearBtn = document.getElementById('clearCompleted');
        this.taskCount = document.getElementById('taskCount');
        
        this.bindEvents();
        this.render();
    }
    
    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        this.clearBtn.addEventListener('click', () => this.clearCompleted());
    }
    
    addTodo() {
        const text = this.input.value.trim();
        if (!text) return;
        
        this.todos.push({
            id: Date.now(),
            text: text,
            completed: false
        });
        
        this.input.value = '';
        this.save();
        this.render();
    }
    
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.save();
            this.render();
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.save();
        this.render();
    }
    
    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.save();
        this.render();
    }
    
    save() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    
    render() {
        this.list.innerHTML = this.todos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}">
                <input 
                    type="checkbox" 
                    class="todo-checkbox" 
                    ${todo.completed ? 'checked' : ''}
                    onchange="app.toggleTodo(${todo.id})">
                <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">Delete</button>
            </li>
        `).join('');
        
        const count = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        this.taskCount.textContent = `${count} task${count !== 1 ? 's' : ''} (${completed} completed)`;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app
const app = new TodoApp();