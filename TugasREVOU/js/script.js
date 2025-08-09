document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');
    const todoList = document.getElementById('todo-list');
    const filterInput = document.getElementById('filter-input');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (todoInput.value.trim() === '' || todoDate.value === '') {
            alert('Please fill in both task and date!');
            return;
        }

        const li = document.createElement('li');
        li.innerHTML = `${todoInput.value} - <small>${todoDate.value}</small> 
                        <button class="delete-btn">Delete</button>`;

        todoList.appendChild(li);

        todoInput.value = '';
        todoDate.value = '';
    });

    todoList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            e.target.parentElement.remove();
        }
    });

    filterInput.addEventListener('input', () => {
        const filterValue = filterInput.value.toLowerCase();
        document.querySelectorAll('#todo-list li').forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(filterValue) ? '' : 'none';
        });
    });
});
