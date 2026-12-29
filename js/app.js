// Send the contact form without leaving the page
const form = document.querySelector('.contact-form form');
const statusText = form.querySelector('.form-status');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  statusText.textContent = 'Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message);
    }

    statusText.textContent = 'Message sent. Thank you!';
    form.reset();
  } catch (error) {
    statusText.textContent = 'Message not sent. Please try again.';
    console.error(error);
  } finally {
    button.disabled = false;
  }
});