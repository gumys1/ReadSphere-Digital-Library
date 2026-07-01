document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('membershipForm');

  if (!form) {
    return;
  }

  const fields = {
    fullName: document.getElementById('fullName'),
    emailAddress: document.getElementById('emailAddress'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    contactNumber: document.getElementById('contactNumber'),
    membershipId: document.getElementById('membershipId'),
    message: document.getElementById('message')
  };

  const formAlert = document.getElementById('formAlert');

  function setInvalid(field, message) {
    field.classList.add('is-invalid');
    field.classList.remove('is-valid');
    const feedback = field.parentElement.querySelector('.invalid-feedback');

    if (feedback) {
      feedback.textContent = message;
    }
  }

  function clearState(field) {
    field.classList.remove('is-invalid');
    field.classList.remove('is-valid');
  }

  function showMessage(message, type) {
    formAlert.className = `alert alert-${type}`;
    formAlert.textContent = message;
    formAlert.classList.remove('d-none');
  }

  function hideMessage() {
    formAlert.className = 'alert d-none';
    formAlert.textContent = '';
  }

  function hasValue(value) {
    return value.trim() !== '';
  }

  function validateFullName() {
    const value = fields.fullName.value.trim();

    if (!hasValue(value)) {
      setInvalid(fields.fullName, 'Full name is required.');
      return false;
    }

    clearState(fields.fullName);
    return true;
  }

  function validateEmail() {
    const value = fields.emailAddress.value.trim();

    if (!hasValue(value)) {
      setInvalid(fields.emailAddress, 'Email address is required.');
      return false;
    }

    if ((value.match(/@/g) || []).length !== 1) {
      setInvalid(fields.emailAddress, 'Email must contain exactly one @ symbol.');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setInvalid(fields.emailAddress, 'Enter a valid email structure.');
      return false;
    }

    clearState(fields.emailAddress);
    return true;
  }

  function validatePassword() {
    const passwordValue = fields.password.value;

    if (!hasValue(passwordValue)) {
      setInvalid(fields.password, 'Password is required.');
      return false;
    }

    clearState(fields.password);
    return true;
  }

  function validateConfirmPassword() {
    const passwordValue = fields.password.value;
    const confirmValue = fields.confirmPassword.value;

    if (!hasValue(confirmValue)) {
      setInvalid(fields.confirmPassword, 'Please confirm your password.');
      return false;
    }

    if (passwordValue !== confirmValue) {
      setInvalid(fields.confirmPassword, 'Passwords do not match.');
      return false;
    }

    clearState(fields.confirmPassword);
    return true;
  }

  function validateContactNumber() {
    const value = fields.contactNumber.value.trim();

    if (!hasValue(value)) {
      setInvalid(fields.contactNumber, 'Contact number is required.');
      return false;
    }

    if (!/^[0-9-]+$/.test(value)) {
      setInvalid(fields.contactNumber, 'Use only numeric digits and hyphens.');
      return false;
    }

    const digitCount = value.replace(/-/g, '').length;

    if (digitCount === 0 || digitCount > 11) {
      setInvalid(fields.contactNumber, 'Contact number must contain up to 11 digits.');
      return false;
    }

    clearState(fields.contactNumber);
    return true;
  }

  function validateMembershipId() {
    const value = fields.membershipId.value.trim();

    if (!hasValue(value)) {
      setInvalid(fields.membershipId, 'Membership ID is required.');
      return false;
    }

    if (!/^RS-\d{4}$/i.test(value)) {
      setInvalid(fields.membershipId, 'Use the format RS-2026.');
      return false;
    }

    clearState(fields.membershipId);
    return true;
  }

  function validateMessage() {
    const value = fields.message.value.trim();

    if (!hasValue(value)) {
      setInvalid(fields.message, 'Message is required.');
      return false;
    }

    clearState(fields.message);
    return true;
  }

  function clearFieldStates() {
    Object.values(fields).forEach(clearState);
  }

  fields.fullName.addEventListener('input', validateFullName);
  fields.emailAddress.addEventListener('input', validateEmail);
  fields.password.addEventListener('input', () => {
    validatePassword();

    if (fields.confirmPassword.value.trim() !== '') {
      validateConfirmPassword();
    }
  });
  fields.confirmPassword.addEventListener('input', validateConfirmPassword);
  fields.contactNumber.addEventListener('input', validateContactNumber);
  fields.membershipId.addEventListener('input', validateMembershipId);
  fields.message.addEventListener('input', validateMessage);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    hideMessage();

    const isValid = [
      validateFullName(),
      validateEmail(),
      validatePassword(),
      validateConfirmPassword(),
      validateContactNumber(),
      validateMembershipId(),
      validateMessage()
    ].every(Boolean);

    if (!isValid) {
      showMessage('Please fix the highlighted fields and try again.', 'danger');
      return;
    }

    form.reset();
    clearFieldStates();
    showMessage('Your membership inquiry was submitted successfully.', 'success');
  });
});