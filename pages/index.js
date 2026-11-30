import { v4 as uuidv4 } from "https://jspm.dev/uuid";
import { initialTodos, validationConfig } from "../utils/constants.js";
import Todo from "../components/Todo.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import TodoCounter from "../components/TodoCounter.js";

const addTodoButton = document.querySelector(".button_action_add");
const addTodoForm = document.querySelector("#add-todo-form");

const todoCounter = new TodoCounter(initialTodos, ".counter__text");

function renderTodo(item) {
  const todo = new Todo(item, "#todo-template", {
    onToggle: (isCompleted) => {
      todoCounter.updateCompleted(isCompleted);
    },
    onDelete: (wasCompleted) => {
      if (wasCompleted) {
        todoCounter.updateCompleted(false);
      }

      todoCounter.updateTotal(false);
    },
  });

  return todo.getView();
}

const section = new Section({
  items: initialTodos,
  renderer: renderTodo,
  containerSelector: ".todos__list",
});

section.renderItems();

const addTodoPopup = new PopupWithForm({
  popupSelector: "#add-todo-popup",
  handleFormSubmit: (formData) => {
    const newTodo = {
      id: uuidv4(),
      name: formData.name,
      date: formData.date,
      completed: false,
    };

    section.addItem(renderTodo(newTodo));
    todoCounter.updateTotal(true);
    addTodoPopup.close();
  },
});

addTodoPopup.setEventListeners();

addTodoButton.addEventListener("click", () => {
  addTodoPopup.open();
});

const newTodoValidator = new FormValidator(validationConfig, addTodoForm);
newTodoValidator.enableValidation();
