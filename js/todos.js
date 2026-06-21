window.addEventListener('load', () => {
    const newItemInput = document.getElementById('newItemInput');
    const todoList = document.getElementById('todoList');
    const todoForm = document.getElementById('todoForm');

    function addTodoItem(event) {
        event.preventDefault();
        const newTodoName = newItemInput.value;

        if (!newTodoName) {
            return;
        }

        const newTodoItem = { id: crypto.randomUUID(), name: newTodoName };

        const newListItem = document.createElement('li');
        newListItem.className = 'list-item';
        newListItem.setAttribute('data-todo-id', newTodoItem.id);

        const listItemNameElement = document.createElement('span');
        listItemNameElement.className = 'list-item-name';
        listItemNameElement.innerText = newTodoItem.name;

        const deleteItemButton = document.createElement('button');
        deleteItemButton.setAttribute('data-delete-id', newTodoItem.id);
        deleteItemButton.innerText = 'Löschen';
        deleteItemButton.addEventListener('click', deleteButtonClicked);

        newListItem.appendChild(listItemNameElement);
        newListItem.appendChild(deleteItemButton);
        todoList.appendChild(newListItem);

        newItemInput.value = '';
        newItemInput.focus();
    }

    function deleteButtonClicked(event) {
        const idToBeDeleted = event.target.getAttribute('data-delete-id');
        const listItemToBeDeleted = todoList
            .querySelectorAll(`[data-todo-id="${idToBeDeleted}"]`)
            .item(0);

        todoList.removeChild(listItemToBeDeleted);
    }

    todoForm.addEventListener('submit', addTodoItem);
});
