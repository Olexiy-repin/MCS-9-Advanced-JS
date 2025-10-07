const refs = {
  feedbackForm: document.querySelector('.js-feedback-form'),
};

let formData = {
  username: '',
  email: '',
  message: '',
};

const fillFormFields = feedbackForm => {
  const formDataFromLS = JSON.parse(localStorage.getItem('feedback-form-state'));

  if (formDataFromLS === null) {
    return;
  }

  formData = formDataFromLS;

  const formDataDromLSKeys = Object.keys(formDataFromLS);

  console.dir(feedbackForm.elements);

  for (const key of formDataDromLSKeys) {
    console.log(feedbackForm.elements[key], formDataFromLS[key]);

    feedbackForm.elements[key].value = formDataFromLS[key];
  }
};

fillFormFields(refs.feedbackForm);

const onFormFieldChange = event => {
  const { target: formField } = event;

  const formFieldName = formField.name;
  const formFieldValue = formField.value;

  formData[formFieldName] = formFieldValue;

  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
};

const onFeedbackFormSubmit = event => {
  event.preventDefault();

  const formDataValues = Object.values(formData);

  if (formDataValues.includes('')) {
    alert('Усі поля мають бути заповнені!');

    return;
  }

  localStorage.removeItem('feedback-form-state');
  refs.feedbackForm.reset();

  console.log(formData);
};

refs.feedbackForm.addEventListener('change', onFormFieldChange);
refs.feedbackForm.addEventListener('submit', onFeedbackFormSubmit);
