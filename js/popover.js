// Bootstrap Popover - Contact Form
// Grab every [data-bs-toggle="popover"]
const popoverPhoneTrigger = document.querySelectorAll('[data-bs-toggle="popover"]');

// loop through array and apply popover functionality to each array value
const popoverPhoneList = [...popoverPhoneTrigger].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));