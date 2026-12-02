import Popup from "./Popup.js";

class PopupWithForm extends Popup {
  constructor({ popupSelector, handleFormSubmit }) {
    super(popupSelector);

    this._form = this._popupElement.querySelector(".popup__form");
    this._inputList = this._form.querySelectorAll(".popup__input");
    this._handleFormSubmit = handleFormSubmit;
  }

  _getInputValues() {
    const formData = {};

    this._inputList.forEach((input) => {
      formData[input.name] = input.value;
    });

    return formData;
  }

  getForm() {
    return this._form;
  }

  setEventListeners() {
    super.setEventListeners();

    this._form.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const values = this._getInputValues();
      this._handleFormSubmit(values);
    });
  }
}

export default PopupWithForm;
