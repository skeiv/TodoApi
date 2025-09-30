// Глобальные переменные для API
let uri = window.uri || '/api/TodoItems';
let categoriesUri = window.categoriesUri || '/api/ItemCategories';
let todos = [];
let categories = [];

function getItems() {
    fetch(uri)
        .then(response => response.json())
        .then(data => _displayItems(data))
        .catch(error => console.error('Unable to get items.', error));
}

function getCategories() {
    fetch(categoriesUri)
        .then(response => response.json())
        .then(data => {
            categories = data;
            _populateCategorySelects();
        })
        .catch(error => console.error('Unable to get categories.', error));
}

function addItem() {
    const addNameTextbox = document.getElementById('add-name');
    const addCategorySelect = document.getElementById('add-category');

    const item = {
        isComplete: false,
        name: addNameTextbox.value.trim(),
        categoryId: addCategorySelect.value ? parseInt(addCategorySelect.value) : null
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(response => response.json())
        .then(() => {
            getItems();
            addNameTextbox.value = '';
            addCategorySelect.value = '';
        })
        .catch(error => console.error('Unable to add item.', error));
}

function addCategory() {
    const addCategoryNameTextbox = document.getElementById('add-category-name');
    const addCategoryDescriptionTextbox = document.getElementById('add-category-description');

    const category = {
        name: addCategoryNameTextbox.value.trim(),
        description: addCategoryDescriptionTextbox.value.trim() || null
    };

    fetch(categoriesUri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(category)
    })
        .then(response => response.json())
        .then(() => {
            getCategories();
            addCategoryNameTextbox.value = '';
            addCategoryDescriptionTextbox.value = '';
        })
        .catch(error => console.error('Unable to add category.', error));
}

function deleteItem(id) {
    fetch(uri + '/' + id, {
        method: 'DELETE'
    })
        .then(() => getItems())
        .catch(error => console.error('Unable to delete item.', error));
}

function displayEditForm(id) {
    const item = todos.find(item => item.id === id);

    document.getElementById('edit-name').value = item.name;
    document.getElementById('edit-id').value = item.id;
    document.getElementById('edit-isComplete').checked = item.isComplete;
    document.getElementById('edit-category').value = item.categoryId || '';
    document.getElementById('editForm').style.display = 'block';
}

function updateItem() {
    const itemId = document.getElementById('edit-id').value;
    const item = {
        id: parseInt(itemId, 10),
        isComplete: document.getElementById('edit-isComplete').checked,
        name: document.getElementById('edit-name').value.trim(),
        categoryId: document.getElementById('edit-category').value ? parseInt(document.getElementById('edit-category').value) : null
    };

    fetch(uri + '/' + itemId, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
        .then(() => getItems())
        .catch(error => console.error('Unable to update item.', error));

    closeInput();

    return false;
}

function closeInput() {
    document.getElementById('editForm').style.display = 'none';
}

function _displayCount(itemCount) {
    const name = (itemCount === 1) ? 'задача' : 'задач';
    document.getElementById('counter').textContent = `${itemCount} ${name}`;
}

function _displayItems(data) {
    const tBody = document.getElementById('todos');
    tBody.innerHTML = '';

    _displayCount(data.length);

    data.forEach(item => {
        let isCompleteCheckbox = document.createElement('input');
        isCompleteCheckbox.type = 'checkbox';
        isCompleteCheckbox.disabled = true;
        isCompleteCheckbox.checked = item.isComplete;
        isCompleteCheckbox.className = 'form-check-input';

        let editButton = document.createElement('button');
        editButton.innerText = 'Редактировать';
        editButton.className = 'btn btn-sm btn-warning me-2';
        editButton.setAttribute('onclick', 'displayEditForm(' + item.id + ')');

        let deleteButton = document.createElement('button');
        deleteButton.innerText = 'Удалить';
        deleteButton.className = 'btn btn-sm btn-danger';
        deleteButton.setAttribute('onclick', 'deleteItem(' + item.id + ')');

        let tr = tBody.insertRow();

        let td1 = tr.insertCell(0);
        td1.appendChild(isCompleteCheckbox);

        let td2 = tr.insertCell(1);
        let textNode = document.createTextNode(item.name);
        td2.appendChild(textNode);

        let td3 = tr.insertCell(2);
        let categoryText = item.category ? item.category.name : 'Без категории';
        let categoryNode = document.createTextNode(categoryText);
        td3.appendChild(categoryNode);

        let td4 = tr.insertCell(3);
        td4.appendChild(editButton);
        td4.appendChild(deleteButton);
    });

    todos = data;
}

function _populateCategorySelects() {
    const addCategorySelect = document.getElementById('add-category');
    const editCategorySelect = document.getElementById('edit-category');
    
    // Clear existing options
    addCategorySelect.innerHTML = '<option value="">Выберите категорию</option>';
    editCategorySelect.innerHTML = '<option value="">Выберите категорию</option>';
    
    // Add category options
    categories.forEach(category => {
        const option1 = document.createElement('option');
        option1.value = category.id;
        option1.textContent = category.name;
        addCategorySelect.appendChild(option1);
        
        const option2 = document.createElement('option');
        option2.value = category.id;
        option2.textContent = category.name;
        editCategorySelect.appendChild(option2);
    });
}

// Обработчики событий для форм
document.addEventListener('DOMContentLoaded', function() {
    // Обработчик для формы добавления задачи
    const addItemForm = document.getElementById('addItemForm');
    if (addItemForm) {
        addItemForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addItem();
        });
    }

    // Обработчик для формы добавления категории
    const addCategoryForm = document.getElementById('addCategoryForm');
    if (addCategoryForm) {
        addCategoryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addCategory();
        });
    }

    // Обработчик для формы редактирования
    const editItemForm = document.getElementById('editItemForm');
    if (editItemForm) {
        editItemForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateItem();
        });
    }
});