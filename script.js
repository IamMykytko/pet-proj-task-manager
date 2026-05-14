//

// Змінні
const taskForm = document.getElementById("task-manager-form");
const taskTitleInput = document.getElementById("task-manager-title");
const taskDescriptionInput = document.getElementById(
  "task-manager-description",
);
const taskList = document.getElementById("task-manager-list");

// Функція додавання завдання
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskTitle = taskTitleInput.value.trim();
  const taskDescription = taskDescriptionInput.value.trim();

  // Перевірка на порожність введених даних
  if (taskTitle !== "" && taskDescription !== "") {
    addTask(taskTitle, taskDescription);
    taskTitleInput.value = "";
    taskDescriptionInput.value = "";
  }
});

// Функція створення завдання
function addTask(taskTitle, taskDescription) {
  // Створення елементів списку
  const li = document.createElement("li");
  // Створення блоку для завдання
  const taskDiv = document.createElement("div");
  taskDiv.className = "task-manager-block";

  // Створення заголовку
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskTitle;

  // Створення опису
  const taskDescriptionSpan = document.createElement("p");
  taskDescriptionSpan.textContent = taskDescription;
  taskDescriptionSpan.className = "task-manager-description";

  // Створення кнопки редагування
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  editButton.addEventListener("click", function () {
    editTask(li, taskSpan, taskDescriptionSpan);
  });

  // Створення кнопки видалення
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function () {
    deleteTask(li);
  });

  // Додавання елементів завдання до блоку та списку
  taskDiv.appendChild(taskSpan);
  taskDiv.appendChild(editButton);
  taskDiv.appendChild(deleteButton);
  li.appendChild(taskDiv);
  li.appendChild(taskDescriptionSpan);
  taskList.appendChild(li);
}

// Функція редагування завдання
function editTask(li, taskSpan, taskDescriptionSpan) {
  // Знаходження інформації про поточне завдання, що буде редагуватись
  const currentTitle = taskSpan.textContent;
  const currentDescription = taskDescriptionSpan.textContent;

  // Додавання класу "Режим редагування"
  li.classList.add("task-manager-edit-mode");

  // Зміна назви
  const titleInput = document.createElement("input");
  titleInput.type = "text";
  titleInput.value = currentTitle;

  // Зміна опису
  const descriptionInput = document.createElement("input");
  descriptionInput.type = "text";
  descriptionInput.value = currentDescription;

  // Видалення попередньої кнопки зберігання
  const existingSaveContainer = li.querySelector(
    ".task-manager-save-container",
  );
  if (existingSaveContainer) {
    li.removeChild(existingSaveContainer);
  }

  // Створення кнопки збереження
  const saveButton = document.createElement("button");
  saveButton.textContent = "Save";

  // Функція заміни старої інформації завдання на нову
  saveButton.addEventListener("click", function () {
    // Нові назви та опис
    const newTitle = titleInput.value.trim();
    const newDescription = descriptionInput.value.trim();
    // Перевірка на порожність нових назви та опису
    if (newTitle !== "" && newDescription !== "") {
      taskSpan.textContent = newTitle;
      taskDescriptionSpan.textContent = newDescription;
      // Вставка нової інформації завдання
      li.insertBefore(taskSpan.parentElement, titleInput);
      li.insertBefore(taskDescriptionSpan, descriptionInput);
      // Прибирання елементів редагування
      li.removeChild(titleInput);
      li.removeChild(descriptionInput);
      li.removeChild(saveButton.parentElement);
      // Вимкнення режиму редагування
      li.classList.remove("task-manager-edit-mode");
    }
  });

  // Створення кнопки збереження
  const saveContainer = document.createElement("div");
  saveContainer.className = "task-manager-save-container";
  saveContainer.appendChild(saveButton);

  // Додавання оновленого завдання
  li.insertBefore(titleInput, taskSpan.parentElement);
  li.insertBefore(descriptionInput, taskDescriptionSpan);
  li.appendChild(saveContainer);

  // Прибирання попередніх записів
  li.removeChild(taskSpan.parentElement);
  li.removeChild(taskDescriptionSpan);
}

// Функція видалення завдання
function deleteTask(li) {
  taskList.removeChild(li);
}
