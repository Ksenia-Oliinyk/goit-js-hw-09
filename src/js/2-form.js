'use strict';

const formState = {
  email: '',
  message: '',
};

const formFeedback = document.querySelector('.feedback-form');

const savedState = localStorage.getItem('feedback-form-state');
if (savedState) {
  const state = JSON.parse(savedState);

  formState.email = state.email || '';
  formState.message = state.message || '';

  formFeedback.elements.email.value = state.email;
  formFeedback.elements.message.value = state.message;
}

formFeedback.addEventListener('input', event => {
  formState[event.target.name] = event.target.value.trim();

  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

formFeedback.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email.trim() || !formState.message.trim()) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem('feedback-form-state');
  formState.email = '';
  formState.message = '';
  formFeedback.reset();
});
