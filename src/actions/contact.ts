'use server';

import type { ContactFormState } from '@/types';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function sendContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get('name')?.toString().trim() ?? '';
  const email = formData.get('email')?.toString().trim() ?? '';
  const company = formData.get('company')?.toString().trim() ?? '';
  const projectType = formData.get('projectType')?.toString().trim() ?? '';
  const message = formData.get('message')?.toString().trim() ?? '';
  const consent = formData.get('consent')?.toString() === 'on';

  if (!name || name.length < 2) {
    return { success: false, error: 'Please enter your name.' };
  }
  if (!email || !isValidEmail(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }
  if (!projectType) {
    return { success: false, error: 'Please select a project type.' };
  }
  if (!message || message.length < 10) {
    return { success: false, error: 'Please enter a message (at least 10 characters).' };
  }
  if (!consent) {
    return { success: false, error: 'Please accept the privacy policy.' };
  }

  // ─────────────────────────────────────────────────────────────
  // TODO: Connect your email service here.
  //
  // Example using Resend (https://resend.com):
  //
  //   import { Resend } from 'resend';
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: 'Kontakt <noreply@yourdomain.de>',
  //     to: process.env.CONTACT_EMAIL!,
  //     replyTo: email,
  //     subject: `Neue Anfrage von ${name} – ${projectType}`,
  //     text: [
  //       `Name: ${name}`,
  //       `E-Mail: ${email}`,
  //       `Unternehmen: ${company || '–'}`,
  //       `Projektart: ${projectType}`,
  //       ``,
  //       message,
  //     ].join('\n'),
  //   });
  // ─────────────────────────────────────────────────────────────

  console.log('[Contact Form]', { name, email, company, projectType, message });

  return { success: true };
}