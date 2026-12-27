export function initContact() {
  const submitBtn = document.getElementById('submitConnectBtn');
  const connectWidget = document.getElementById('connectWidget');

  if (submitBtn && connectWidget) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const nameVal = connectWidget.querySelector('#name').value.trim();
      const emailVal = connectWidget.querySelector('#email').value.trim();
      const messageVal = connectWidget.querySelector('#message').value.trim();

      if (!nameVal || !emailVal || !messageVal) {
        alert('Please fill in all fields.');
        return;
      }

      const recipient = connectWidget.getAttribute('data-email') || 'pratyush13032006@gmail.com';
      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
      const body = encodeURIComponent(`${messageVal}\n\n— ${nameVal}\n${emailVal}`);

      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Opening email client...';
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

      setTimeout(() => {
        connectWidget.querySelector('#name').value = '';
        connectWidget.querySelector('#email').value = '';
        connectWidget.querySelector('#message').value = '';
        submitBtn.innerHTML = originalText;
      }, 1500);
    });
  }
}
