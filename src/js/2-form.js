let formData = {
    email: '',
    message: '',
};

const refs = {
    feedbackForm: document.querySelector('.feedback-form'),
};

const STORAGE_KEY = 'feedback-form-state';

populateForm();

refs.feedbackForm.addEventListener('input', event => {
    const fieldName = event.target.name;
    const fieldValue = event.target.value.trim();

    formData[fieldName] = fieldValue;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

refs.feedbackForm.addEventListener('submit', event => {

    event.preventDefault();

    if (!formData.email || !formData.message) {
        alert('Fill please all fields');
        return;
    }

    console.log(formData);

    event.target.reset();
    localStorage.removeItem(STORAGE_KEY);
    formData = { email: '', message: '' };
});


function populateForm() { 
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        const parsedData = JSON.parse(savedData);

        formData.email = parsedData.email || '';
        formData.message = parsedData.message || '';

        refs.feedbackForm.elements.email.value = formData.email;
        refs.feedbackForm.elements.message.value = formData.message;
    }
}
