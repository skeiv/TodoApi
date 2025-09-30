const uri = '/api/TodoItems';
const categoriesUri = '/api/ItemCategories';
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
            _displayCategories(data);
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

    fetch(uri + '/' +itemId, {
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
    const name = (itemCount === 1) ? 'to-do' : 'to-dos';
    document.getElementById('counter').textContent = `${itemCount} ${name}`;
}

function _displayItems(data) {
    const tBody = document.getElementById('todos');
    tBody.innerHTML = '';

    _displayCount(data.length);

    const button = document.createElement('button');

    data.forEach(item => {
        let isCompleteCheckbox = document.createElement('input');
        isCompleteCheckbox.type = 'checkbox';
        isCompleteCheckbox.disabled = true;
        isCompleteCheckbox.checked = item.isComplete;

        let editButton = button.cloneNode(false);
        editButton.innerText = 'Edit';
        editButton.setAttribute('onclick', 'displayEditForm('+item.id+')');

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Delete';
        deleteButton.setAttribute('onclick', 'deleteItem('+item.id+')');

        let tr = tBody.insertRow();

        let td1 = tr.insertCell(0);
        td1.appendChild(isCompleteCheckbox);

        let td2 = tr.insertCell(1);
        let textNode = document.createTextNode(item.name);
        td2.appendChild(textNode);

        let td3 = tr.insertCell(2);
        let categoryText = item.categoryName || 'No Category';
        let categoryNode = document.createTextNode(categoryText);
        td3.appendChild(categoryNode);

        let td4 = tr.insertCell(3);
        td4.appendChild(editButton);

        let td5 = tr.insertCell(4);
        td5.appendChild(deleteButton);
    });

    todos = data;
}

function _populateCategorySelects() {
    const addCategorySelect = document.getElementById('add-category');
    const editCategorySelect = document.getElementById('edit-category');
    
    // Clear existing options
    addCategorySelect.innerHTML = '<option value="">Select Category</option>';
    editCategorySelect.innerHTML = '<option value="">Select Category</option>';
    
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

function _displayCategories(data) {
    const tBody = document.getElementById('categories');
    tBody.innerHTML = '';

    const button = document.createElement('button');

    data.forEach(category => {
        let editButton = button.cloneNode(false);
        editButton.innerText = 'Edit';
        editButton.setAttribute('onclick', 'displayEditCategoryForm(' + category.id + ')');

        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Delete';
        deleteButton.setAttribute('onclick', 'deleteCategory(' + category.id + ')');

        let tr = tBody.insertRow();

        let td1 = tr.insertCell(0);
        let textNode = document.createTextNode(category.name);
        td1.appendChild(textNode);

        let td2 = tr.insertCell(1);
        let descNode = document.createTextNode(category.description || '');
        td2.appendChild(descNode);

        let td3 = tr.insertCell(2);
        td3.appendChild(editButton);

        let td4 = tr.insertCell(3);
        td4.appendChild(deleteButton);
    });
}

function displayEditCategoryForm(id) {
    const category = categories.find(cat => cat.id === id);
    
    const newName = prompt('Enter new category name:', category.name);
    if (newName && newName.trim() !== '') {
        const newDescription = prompt('Enter new description (optional):', category.description || '');
        
        const updatedCategory = {
            id: category.id,
            name: newName.trim(),
            description: newDescription.trim() || null
        };

        fetch(categoriesUri + '/' + id, {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedCategory)
        })
            .then(() => getCategories())
            .catch(error => console.error('Unable to update category.', error));
    }
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category?')) {
        fetch(categoriesUri + '/' + id, {
            method: 'DELETE'
        })
            .then(() => getCategories())
            .catch(error => console.error('Unable to delete category.', error));
    }
}

