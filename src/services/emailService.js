const EMAILJS_ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send';

/**
 * Sends a welcome notice email to a new Youth Association applicant via EmailJS REST API.
 * Configure NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in .env.
 */
export async function sendWelcomeEmail({
  fullName,
  email,
  phone,
  age,
  interest,
  message,
  lang,
}) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return {
      sent: false,
      reason: 'not_configured',
    };
  }

  const welcomeSubject =
    lang === 'si'
      ? `තරුණ සංගමය (YA) වෙත සාදරයෙන් පිළිගනිමු, ${fullName}!`
      : `Welcome to Youth Association (YA), ${fullName}!`;

  const welcomeMessage =
    lang === 'si'
      ? `හිතවත් ${fullName},\n\nතරුණ සංගමය (YA) සඳහා ඔබගේ සාමාජික අයදුම්පත අප වෙත සාර්ථකව ලැබුණි. "${interest}" අංශය සඳහා ඔබ එක්වීම පිළිබඳව අපි ඉතා සතුටු වෙමු.\n\nඅපගේ සාමාජික සම්බන්ධීකාරකවරයා පැය 48ක් ඇතුළත ඔබව සම්බන්ධ කරගනු ඇත.\n\nස්තුතියි,\nතරුණ සංගමය (YA)`
      : `Hi ${fullName},\n\nThank you for applying to join Youth Association (YA)! We are excited to welcome you to our "${interest}" community.\n\nOur membership coordinator will review your details and reach out within 48 hours with upcoming orientation and event details.\n\nWarm regards,\nYouth Association (YA)`;

  const response = await fetch(EMAILJS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        name: fullName,
        to_name: fullName,
        email,
        to_email: email,
        user_email: email,
        phone,
        age,
        interest,
        notes: message || '-',
        welcome_subject: welcomeSubject,
        welcome_message: welcomeMessage,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Failed to send welcome email');
  }

  return { sent: true };
}
