import nodemailer from 'nodemailer';

const NAME_PATTERN = /^[A-Za-z\u00C0-\u024F\s.'-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;

let smtpTransporter;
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
    return (
      new Intl.DateTimeFormat('en-IN', {
        dateStyle: 'full',
        timeStyle: 'medium',
        timeZone: 'Asia/Kolkata',
      }).format(date) + ' IST'
    );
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
  const port = Number(process.env.SMTP_PORT || 587);
  const rawSecureValue = process.env.SMTP_SECURE;
  const secureValue =
    rawSecureValue == null
      ? port === 465
        ? 'true'
        : 'false'
      : String(rawSecureValue).trim().toLowerCase();
  const secureValid = ['true', 'false', '1', '0'].includes(secureValue);
  const secure = secureValue === 'true' || secureValue === '1';
  const user = String(process.env.SMTP_USER || process.env.GMAIL_USER || '').trim();
  const pass = String(process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const adminEmail = String(process.env.ADMIN_EMAIL || process.env.CONTACT_RECEIVER || user).trim();

  return { host, port, secure, secureValid, user, pass, adminEmail };
}

function getTransporter(config) {
  const connectionKey = `${config.host}:${config.port}:${config.secure}:${config.user}:${config.pass}`;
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
  }

  return smtpTransporter;
}

function buildAdminEmail(data, submittedAt) {
  const companyDisplay = data.business || 'Not provided';
  const messageDisplay = data.description || 'Not provided';

  const text = [
    `New Consultation Request - ${data.name}`,
    '========================================',
    '',
    `Name: ${data.name}`,
    `Company Name: ${companyDisplay}`,
    `Email Address: ${data.email}`,
    `Phone Number: ${data.phone}`,
    `Service: ${data.need}`,
    `Submitted On: ${submittedAt}`,
    '',
    'Message:',
    messageDisplay,
  ].join('\n');

  const html = `
    <div style="margin:0;padding:24px;background:#f4f9fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#102030;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d9e6ee;border-radius:14px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#071d2c 0%,#0b4a66 60%,#007a9c 100%);padding:22px 26px;color:#ffffff;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7de6f5;">LumiVista Website Inquiry</p>
          <h2 style="margin:0;font-size:21px;line-height:1.25;font-weight:700;">New Consultation Request</h2>
        </div>
        <div style="padding:24px 26px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;width:150px;border-bottom:1px solid #edf3f7;vertical-align:top;">Name</td>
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
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Service</td>
              <td style="padding:10px 0;color:#0b4a66;font-weight:700;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.need)}</td>
            </tr>
            <tr>
              <td style="padding:10px 12px 10px 0;color:#5b6d7e;font-weight:600;vertical-align:top;">Submitted On</td>
              <td style="padding:10px 0;color:#4a5d6e;vertical-align:top;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px 18px;background:#f4f9fc;border-left:3px solid #0bbbdc;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b4a66;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#1a2e40;white-space:pre-wrap;">${escapeHtml(messageDisplay)}</p>
          </div>

          <p style="margin:18px 0 0;font-size:12px;color:#6c7f91;">
            Click <strong>Reply</strong> to respond directly to ${escapeHtml(data.name)} (${escapeHtml(data.email)}).
          </p>
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

function buildUserConfirmationEmail(data) {
  const companyDisplay = data.business || 'Not provided';
  const messageDisplay = data.description || 'Not provided';

  const text = [
    `Hello ${data.name},`,
    '',
    'Thank you for contacting LumiVista!',
    '',
    'We have successfully received your consultation request.',
    'Our team will contact you shortly.',
    '',
    'Here is a copy of your submitted details:',
    '',
    `Name: ${data.name}`,
    `Company: ${companyDisplay}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service: ${data.need}`,
    `Message: ${messageDisplay}`,
    '',
    'Thank you,',
    'LumiVista Team',
  ].join('\n');

  const html = `
    <div style="margin:0;padding:24px;background:#f4f9fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#102030;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d9e6ee;border-radius:14px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#071d2c 0%,#0b4a66 60%,#007a9c 100%);padding:22px 26px;color:#ffffff;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#7de6f5;">LumiVista</p>
          <h2 style="margin:0;font-size:21px;line-height:1.25;font-weight:700;">Thank You for Contacting LumiVista</h2>
        </div>
        <div style="padding:24px 26px;">
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Hello ${escapeHtml(data.name)},</p>
          <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#344a5c;">Thank you for contacting LumiVista!</p>
          <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#344a5c;">We have successfully received your consultation request.<br />Our team will contact you shortly.</p>
          <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:#0b4a66;">Here is a copy of your submitted details:</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;width:130px;border-bottom:1px solid #edf3f7;vertical-align:top;">Name</td>
              <td style="padding:9px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.name)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Company</td>
              <td style="padding:9px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(companyDisplay)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Email</td>
              <td style="padding:9px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.email)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Phone</td>
              <td style="padding:9px 0;color:#102030;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.phone)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;border-bottom:1px solid #edf3f7;vertical-align:top;">Service</td>
              <td style="padding:9px 0;color:#0b4a66;font-weight:700;border-bottom:1px solid #edf3f7;vertical-align:top;">${escapeHtml(data.need)}</td>
            </tr>
            <tr>
              <td style="padding:9px 12px 9px 0;color:#5b6d7e;font-weight:600;vertical-align:top;">Message</td>
              <td style="padding:9px 0;color:#344a5c;white-space:pre-wrap;vertical-align:top;">${escapeHtml(messageDisplay)}</td>
            </tr>
          </table>
          <p style="margin:22px 0 0;font-size:14.5px;line-height:1.6;color:#344a5c;">Thank you,<br /><strong style="color:#102030;">LumiVista Team</strong></p>
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

function isRecipientAccepted(info, recipient) {
  return (
    Array.isArray(info?.accepted) &&
    info.accepted.some((address) => String(address).trim().toLowerCase() === recipient.toLowerCase())
  );
}

function isAuthError(error) {
  return error?.code === 'EAUTH' || error?.responseCode === 535;
}

export async function processContactSubmission(rawBody) {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return { status: 400, body: { ok: false, message: 'Invalid request payload.' } };
  }

  const { errors, data } = validateContactPayload(rawBody);
  if (Object.keys(errors).length > 0) {
    return {
      status: 400,
      body: { ok: false, message: 'Please fix the highlighted fields.', errors },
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
        adminSent: false,
        userSent: false,
        message: 'Email service is not configured yet. Please contact us directly by phone or email.',
      },
    };
  }

  const transporter = getTransporter(config);

  const submittedAt = formatSubmissionTimestamp();
  const safeName = stripHeaderBreaks(data.name);
  const senderAddress = stripHeaderBreaks(config.user);
  const adminEmail = stripHeaderBreaks(config.adminEmail);
  const userEmail = stripHeaderBreaks(data.email);

  const adminContent = buildAdminEmail(data, submittedAt);
  const userContent = buildUserConfirmationEmail(data);

  let adminSent = false;
  let adminError = null;
  let userSent = false;
  let userError = null;

  console.info('Processing contact SMTP submission:', {
    adminEmail,
    userEmail,
    host: config.host,
    port: config.port,
    secure: config.secure,
  });

  // 1. Send Admin Email (always from SMTP sender, replyTo set to user's email)
  try {
    const adminInfo = await transporter.sendMail({
      from: `"LumiVista Website" <${senderAddress}>`,
      to: adminEmail,
      replyTo: userEmail,
      subject: `New Consultation Request - ${safeName}`,
      text: adminContent.text,
      html: adminContent.html,
    });

    if (isRecipientAccepted(adminInfo, adminEmail)) {
      adminSent = true;
      console.info('Admin SMTP email sent:', {
        recipient: adminEmail,
        messageId: adminInfo?.messageId || null,
        accepted: adminInfo?.accepted || [],
        rejected: adminInfo?.rejected || [],
      });
    } else {
      adminError = new Error('SMTP server did not accept the admin recipient.');
      console.error('Admin SMTP recipient rejected:', {
        recipient: adminEmail,
        rejected: adminInfo?.rejected || [],
      });
    }
  } catch (error) {
    adminError = error;
    console.error('Admin SMTP delivery failed:', {
      recipient: adminEmail,
      code: error?.code || 'SMTP_ERROR',
      responseCode: error?.responseCode || null,
      message: error?.message || 'Unknown error',
    });
  }

  // 2. Send User Confirmation Email (separate email using the same transporter & SMTP sender)
  try {
    const userInfo = await transporter.sendMail({
      from: `"LumiVista" <${senderAddress}>`,
      to: userEmail,
      replyTo: adminEmail,
      subject: 'Thank You for Contacting LumiVista',
      text: userContent.text,
      html: userContent.html,
    });

    if (isRecipientAccepted(userInfo, userEmail)) {
      userSent = true;
      console.info('User confirmation SMTP email sent:', {
        recipient: userEmail,
        messageId: userInfo?.messageId || null,
        accepted: userInfo?.accepted || [],
        rejected: userInfo?.rejected || [],
      });
    } else {
      userError = new Error('SMTP server did not accept the user recipient.');
      console.error('User confirmation SMTP recipient rejected:', {
        recipient: userEmail,
        rejected: userInfo?.rejected || [],
      });
    }
  } catch (error) {
    userError = error;
    console.error('User confirmation SMTP delivery failed:', {
      recipient: userEmail,
      code: error?.code || 'SMTP_ERROR',
      responseCode: error?.responseCode || null,
      message: error?.message || 'Unknown error',
    });
  }

  // Both delivered
  if (adminSent && userSent) {
    return {
      status: 200,
      body: {
        ok: true,
        adminSent: true,
        userSent: true,
        message: 'Thank you! Your consultation request has been sent, and a confirmation email has been delivered to your inbox.',
      },
    };
  }

  // Partial failure: admin received, user confirmation failed
  if (adminSent && !userSent) {
    return {
      status: 207,
      body: {
        ok: false,
        partial: true,
        adminSent: true,
        userSent: false,
        message: 'Your consultation request was received by our team, but we could not send the confirmation email to your address. Please double-check your email address.',
      },
    };
  }

  // Partial failure: user received confirmation, admin notification failed
  if (!adminSent && userSent) {
    return {
      status: 500,
      body: {
        ok: false,
        partial: true,
        adminSent: false,
        userSent: true,
        message: 'A confirmation email was sent to your address, but our team notification failed. Please contact us directly so we do not miss your inquiry.',
      },
    };
  }

  // Both failed
  const firstError = adminError || userError;
  return {
    status: 500,
    body: {
      ok: false,
      partial: false,
      adminSent: false,
      userSent: false,
      message: isAuthError(firstError)
        ? 'Email authentication failed. Please check the Gmail App Password configuration.'
        : 'Could not send your consultation request right now. Please try again or email us directly.',
    },
  };
}
