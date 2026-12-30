export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject line.';
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }

  return errors;
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = values.subject.trim();
  const body = [
    `Hi Adwaith,`,
    ``,
    values.message.trim(),
    ``,
    `Best regards,`,
    values.name.trim(),
    values.email.trim(),
  ].join('\n');

  const params = new URLSearchParams({
    subject,
    body,
  });

  // URLSearchParams encodes spaces as '+', which some mail clients render literally.
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
