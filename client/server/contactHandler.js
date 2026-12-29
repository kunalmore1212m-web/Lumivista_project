import nodemailer from 'nodemailer';

const NAME_PATTERN = /^[A-Za-z\u00C0-\u024F\s.'-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;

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

function getGmailConfig() {
  const user = String(process.env.GMAIL_USER || '').trim();
  const rawPass = String(process.env.GMAIL_APP_PASSWORD || '').trim();
  const pass = rawPass.replace(/\s+/g, '');
  const receiver = String(process.env.CONTACT_RECEIVER || user).trim();

  return { user, pass, receiver };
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
    `Interested Service: ${data.need}`,
    `Submission Date and Time: ${submittedAt}`,
    '',
    'Project Description:',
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
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Interested Service</td>
              <td style="padding:10px 0;color:#0b4a66;font-weight:700;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.need)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;vertical-align:top;">Submitted On</td>
              <td style="padding:10px 0;color:#4a5d6e;vertical-align:top;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px 18px;background:#f4f9fc;border-left:3px solid #0bbbdc;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b4a66;">Project Description</p>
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

  const { user, pass, receiver } = getGmailConfig();
  if (!user || !pass || !receiver) {
    console.error('Gmail SMTP environment variables missing. Set GMAIL_USER, GMAIL_APP_PASSWORD, and CONTACT_RECEIVER.');
    return {
      status: 503,
      body: {
        ok: false,
        message: 'Email service is not configured yet. Please contact us directly by phone or email.',
      },
    };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user,
      pass,
    },
  });

  const submittedAt = formatSubmissionTimestamp();
  const { text, html } = buildEmailContent(data, submittedAt);
  const customerEmail = stripHeaderBreaks(data.email);
  const businessEmail = stripHeaderBreaks(receiver);
  const customerIsBusinessContact = customerEmail.toLowerCase() === businessEmail.toLowerCase();

  const sendToRecipient = async (recipient, replyTo) => {
    const result = await transporter.sendMail({
      from: `"Lumivista Website" <${user}>`,
      to: recipient,
      replyTo,
      subject: 'New Consultation Request – Lumivista',
      text,
      html,
    });
    const accepted = result.accepted?.some(
      (address) => String(address).toLowerCase() === recipient.toLowerCase(),
    );
    if (!accepted) {
      const error = new Error('SMTP server did not accept the recipient address.');
      error.code = 'EINVALIDRECIPIENT';
      throw error;
    }
  };

  try {
    await sendToRecipient(businessEmail, customerEmail);

    if (!customerIsBusinessContact) {
      try {
        await sendToRecipient(customerEmail, businessEmail);
      } catch (error) {
        error.contactRecipientFailure = true;
        throw error;
      }
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: 'Thank you! Your request was emailed to you and the Lumivista inbox.',
      },
    };
  } catch (error) {
    console.error('Gmail SMTP send failed:', error?.code || error?.message || error);
    const isAuthError = error?.code === 'EAUTH' || error?.responseCode === 535;
    return {
      status: 500,
      body: {
        ok: false,
        message: error?.contactRecipientFailure
          ? 'Your request reached Lumivista, but the email address you entered could not receive the message. Please check the address and try again.'
          : isAuthError
          ? 'Email authentication failed. Please check the Gmail App Password configuration.'
          : 'Could not send your message right now. Please try again or email us directly.',
      },
    };
  }
}
