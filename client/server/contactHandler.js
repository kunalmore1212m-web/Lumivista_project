import nodemailer from 'nodemailer';

const NAME_PATTERN = /^[A-Za-z\u00C0-\u024F\s.'-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;
const LUMIVISTA_CONTACT_EMAIL = 'rhitvikverma.1999@gmail.com';
const LUMIVISTA_CONTACT_PHONE = '+91 77109 79446';

let smtpTransporter;
let smtpVerification;
let smtpConnectionKey;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

function formatSubmissionTimestamp(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'full',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST';
  } catch {
    return date.toISOString();
  }
}

export function validateContactPayload(body) {
  const errors = {};
  const name = String(body?.name || '').trim();
  const business = String(body?.business || '').trim();
  const email = String(body?.email || '').trim();
  const phone = String(body?.phone || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  const need = String(body?.need || '').trim();
  const description = String(body?.description || '').trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = 'Name can only contain letters and spaces.';
  } else if (name.replace(/[^A-Za-z\u00C0-\u024F]/g, '').length < 2) {
    errors.name = 'Please enter at least 2 letters.';
  } else if (name.length > 60) {
    errors.name = 'Name must be 60 characters or fewer.';
  }

  if (business && business.length < 2) {
    errors.business = 'Enter at least 2 characters or leave blank.';
  } else if (business.length > 100) {
    errors.business = 'Business name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Please enter your phone number.';
  } else if (!PHONE_PATTERN.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!need) {
    errors.need = 'Please choose a service.';
  } else if (need.length > 100) {
    errors.need = 'Please select a valid service.';
  }

  if (description.length > 1000) {
    errors.description = 'Message must be 1000 characters or fewer.';
  }

  return {
    errors,
    data: {
      name,
      business,
      email,
      phone,
      need,
      description,
    },
  };
}

function getSmtpConfig() {
  const host = String(process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.SMTP_PORT || 465);
  const rawSecureValue = process.env.SMTP_SECURE;
  const secureValue = rawSecureValue == null
    ? (port === 465 ? 'true' : 'false')
    : String(rawSecureValue).trim().toLowerCase();
  const secureValid = ['true', 'false', '1', '0'].includes(secureValue);
  const secure = secureValue === 'true' || secureValue === '1';
  const user = String(process.env.SMTP_USER || process.env.GMAIL_USER || '').trim();
  const pass = String(process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const adminEmail = String(process.env.ADMIN_EMAIL || process.env.CONTACT_RECEIVER || user).trim();

  return { host, port, secure, secureValid, user, pass, adminEmail };
}

function getVerifiedTransporter(config) {
  const connectionKey = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (!smtpTransporter || smtpConnectionKey !== connectionKey) {
    smtpTransporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: { user: config.user, pass: config.pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
    smtpConnectionKey = connectionKey;
    smtpVerification = null;
  }

  if (!smtpVerification) {
    smtpVerification = smtpTransporter.verify().catch((error) => {
      smtpVerification = null;
      throw error;
    });
  }

  return smtpVerification.then(() => smtpTransporter);
}

function buildEmailContent(data, submittedAt) {
  const companyDisplay = data.business || 'Not provided';
  const descriptionDisplay = data.description || 'Not provided';

  const text = [
    'New Consultation Request – Lumivista',
    '====================================',
    '',
    `Customer Name: ${data.name}`,
    `Company Name: ${companyDisplay}`,
    `Email Address: ${data.email}`,
    `Phone Number: ${data.phone}`,
    `Selected Service: ${data.need}`,
    `Submission Date and Time: ${submittedAt}`,
    '',
    'Message:',
    descriptionDisplay,
  ].join('\n');

  const html = `
    <div style="margin:0;padding:24px;background:#f4f9fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#102030;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d9e6ee;border-radius:14px;overflow:hidden;box-shadow:0 8px 24px rgba(7,29,44,0.06);">
        <div style="background:linear-gradient(135deg,#071d2c 0%,#0b4a66 60%,#007a9c 100%);padding:22px 26px;color:#ffffff;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7de6f5;">Lumivista Website Inquiry</p>
          <h2 style="margin:0;font-size:21px;line-height:1.25;font-weight:700;">New Consultation Request</h2>
        </div>
        <div style="padding:24px 26px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;width:170px;border-bottom:1px solid #edf3f7;vertical-align:top;">Customer Name</td>
              <td style="padding:10px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Company Name</td>
              <td style="padding:10px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(companyDisplay)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Email Address</td>
              <td style="padding:10px 0;border-bottom:1px solid #edf3f7;vertical-align:top;">
                <a href="mailto:${escapeHtml(data.email)}" style="color:#007a9c;text-decoration:none;font-weight:600;">${escapeHtml(data.email)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Phone Number</td>
              <td style="padding:10px 0;border-bottom:1px solid #edf3f7;vertical-align:top;">
                <a href="tel:${escapeHtml(data.phone.replace(/\s+/g, ''))}" style="color:#102030;text-decoration:none;">${escapeHtml(data.phone)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Selected Service</td>
              <td style="padding:10px 0;color:#0b4a66;font-weight:700;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.need)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;vertical-align:top;">Submitted On</td>
              <td style="padding:10px 0;color:#4a5d6e;vertical-align:top;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px 18px;background:#f4f9fc;border-left:3px solid #0bbbdc;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b4a66;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#1a2e40;white-space:pre-wrap;">${escapeHtml(descriptionDisplay)}</p>
          </div>

          <p style="margin:18px 0 0;font-size:12px;color:#6c7f91;">
            Tip: Click <strong>Reply</strong> directly in Gmail to respond to ${escapeHtml(data.name)} (${escapeHtml(data.email)}).
          </p>
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

function buildCustomerConfirmation(data) {
  const safeName = escapeHtml(data.name);
  const text = [
    `Hi ${data.name},`,
    '',
    'Thank you for contacting Lumivista. We have received your enquiry successfully.',
    'Our team will review the details and contact you shortly.',
    '',
    `Service: ${data.need}`,
    '',
    `Email: ${LUMIVISTA_CONTACT_EMAIL}`,
    `Phone: ${LUMIVISTA_CONTACT_PHONE}`,
    '',
    'Lumivista',
  ].join('\n');

  const html = `
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Thank You for Contacting Lumivista!</title>
      </head>
      <body style="margin:0;padding:24px;background:#f1f7fa;font-family:Arial,Helvetica,sans-serif;color:#102030;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d9e6ee;border-radius:14px;overflow:hidden;">
          <tr>
            <td style="padding:28px 30px;background:linear-gradient(135deg,#071d2c 0%,#0b4a66 60%,#007a9c 100%);color:#ffffff;">
              <p style="margin:0 0 8px;color:#7de6f5;font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">Lumivista</p>
              <h1 style="margin:0;font-size:25px;line-height:1.3;">Thank you for contacting us!</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:30px;">
              <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hi ${safeName},</p>
              <p style="margin:0 0 14px;font-size:15px;line-height:1.7;color:#405466;">We have received your enquiry successfully. Our team will review it and contact you shortly.</p>
              <p style="margin:0 0 22px;font-size:15px;line-height:1.7;color:#405466;">You asked us about <strong style="color:#0b4a66;">${escapeHtml(data.need)}</strong>.</p>
              <div style="padding:18px 20px;background:#f2f8fb;border-left:3px solid #0bbbdc;border-radius:8px;">
                <p style="margin:0 0 10px;font-size:13px;font-weight:bold;color:#0b4a66;">Need to reach us?</p>
                <p style="margin:0 0 6px;font-size:14px;line-height:1.5;color:#405466;">Email: <a href="mailto:${LUMIVISTA_CONTACT_EMAIL}" style="color:#007a9c;text-decoration:none;">${LUMIVISTA_CONTACT_EMAIL}</a></p>
                <p style="margin:0;font-size:14px;line-height:1.5;color:#405466;">Phone: <a href="tel:+917710979446" style="color:#007a9c;text-decoration:none;">${LUMIVISTA_CONTACT_PHONE}</a></p>
              </div>
              <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#405466;">Regards,<br /><strong style="color:#102030;">The Lumivista Team</strong></p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 30px;background:#f7fafc;border-top:1px solid #e5edf2;color:#718192;font-size:12px;line-height:1.5;">This is an automatic confirmation that we received your message.</td>
          </tr>
        </table>
      </body>
    </html>
  `;

  return { text, html };
}

export async function processContactSubmission(rawBody) {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: { ok: false, message: 'Invalid request payload.' },
    };
  }

  const { errors, data } = validateContactPayload(rawBody);
  if (Object.keys(errors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        message: 'Please fix the highlighted fields.',
        errors,
      },
    };
  }

  const config = getSmtpConfig();
  if (
    !config.host ||
    !Number.isInteger(config.port) ||
    config.port < 1 ||
    config.port > 65535 ||
    !config.secureValid ||
    !EMAIL_PATTERN.test(config.user) ||
    !config.pass ||
    !EMAIL_PATTERN.test(config.adminEmail)
  ) {
    console.error('Contact SMTP configuration is incomplete.');
    return {
      status: 503,
      body: {
        ok: false,
        message: 'Email service is not configured yet. Please contact us directly by phone or email.',
      },
    };
  }

  const submittedAt = formatSubmissionTimestamp();
  const { text: adminText, html: adminHtml } = buildEmailContent(data, submittedAt);
  const { text: customerText, html: customerHtml } = buildCustomerConfirmation(data);
  const customerEmail = stripHeaderBreaks(data.email);
  const adminEmail = stripHeaderBreaks(config.adminEmail);

  try {
    const transporter = await getVerifiedTransporter(config);
    const deliveries = await Promise.allSettled([
      transporter.sendMail({
        from: `Lumivista <${config.user}>`,
        to: adminEmail,
        replyTo: customerEmail,
        subject: 'New Consultation Request - Lumivista',
        text: adminText,
        html: adminHtml,
      }),
      transporter.sendMail({
        from: `Lumivista <${config.user}>`,
        to: customerEmail,
        replyTo: adminEmail,
        subject: 'Thank You for Contacting Lumivista!',
        text: customerText,
        html: customerHtml,
      }),
    ]);

    const [adminDelivery, customerDelivery] = deliveries;
    const smtpFailure = deliveries.find((delivery) => delivery.status === 'rejected');
    if (smtpFailure) throw smtpFailure.reason;

    const wasAccepted = (delivery, recipient) =>
      delivery.value.accepted?.some(
        (address) => String(address).toLowerCase() === recipient.toLowerCase(),
      );
    if (!wasAccepted(adminDelivery, adminEmail) || !wasAccepted(customerDelivery, customerEmail)) {
      const error = new Error('SMTP server did not accept both email recipients.');
      error.code = 'EINVALIDRECIPIENT';
      throw error;
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: 'Your enquiry was sent successfully. A confirmation email is on its way to you.',
      },
    };
  } catch (error) {
    console.error('Contact SMTP delivery failed:', error?.code || 'SMTP_ERROR');
    const isAuthError = error?.code === 'EAUTH' || error?.responseCode === 535;
    return {
      status: 500,
      body: {
        ok: false,
        message: isAuthError
          ? 'Email authentication failed. Please check the Gmail App Password configuration.'
          : 'Could not send your message right now. Please try again or email us directly.',
      },
    };
  }
}
