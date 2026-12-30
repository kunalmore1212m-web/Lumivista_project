import nodemailer from 'nodemailer';

const NAME_PATTERN = /^[A-Za-z\u00C0-\u024F\s.'-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;
const DEFAULT_LOGO_URL = 'https://lumivista-project.vercel.app/logo.png';

function getLogoUrl() {
  const explicitUrl = String(process.env.EMAIL_LOGO_URL || '').trim();
  if (/^https?:\/\//i.test(explicitUrl)) {
    return explicitUrl;
  }
  const siteUrl = String(process.env.SITE_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(siteUrl)) {
    return `${siteUrl}/logo.png`;
  }
  return DEFAULT_LOGO_URL;
}

const FONT_STACK = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";

function buildEmailRow(label, valueHtml, options = {}) {
  const isBold = Boolean(options.bold);
  const valueColor = options.color || '#1b2d3c';
  const weight = isBold ? '700' : '400';
  const whiteSpace = options.preWrap ? 'white-space:pre-wrap;' : '';
  const borderBottom = options.noBorder ? '' : 'border-bottom:1px solid #e6eef2;';

  return `
                <tr>
                  <td style="padding:14px 16px 14px 0;${borderBottom}font-family:${FONT_STACK};font-size:15px;line-height:1.5;color:#5b6d7c;font-weight:400;width:140px;vertical-align:top;">${escapeHtml(label)}</td>
                  <td style="padding:14px 0;${borderBottom}font-family:${FONT_STACK};font-size:15px;line-height:1.5;color:${valueColor};font-weight:${weight};vertical-align:top;word-break:break-word;${whiteSpace}">${valueHtml}</td>
                </tr>`;
}

function buildEmailShell({ heading, logoUrl, preheader, bodyHtml }) {
  const safeLogoUrl = escapeHtml(logoUrl);
  const safeHeading = escapeHtml(heading);
  const safePreheader = escapeHtml(preheader || heading);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${safeHeading}</title>
</head>
<body style="margin:0;padding:0;background-color:#eef5f9;font-family:${FONT_STACK};color:#1b2d3c;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${safePreheader}</div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;background-color:#eef5f9;">
    <tr>
      <td align="center" style="padding:28px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;border-collapse:separate;border-spacing:0;background-color:#ffffff;border:1px solid #d7e6ee;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(4,23,36,0.08);">
          <tr>
            <td bgcolor="#062c42" style="padding:22px 32px 24px;background-color:#062c42;background-image:linear-gradient(108deg,#041724 0%,#062c42 46%,#046885 82%,#01809e 100%);border-radius:16px 16px 0 0;">
              <img src="${safeLogoUrl}" alt="LUMIVISTA — Illuminate. Inspire. Impact." height="44" style="display:block;height:44px;width:auto;max-width:210px;border:0;outline:none;text-decoration:none;margin:0 0 14px;font-family:${FONT_STACK};font-size:13px;font-weight:700;letter-spacing:0.08em;color:#27d7ee;" />
              <h1 style="margin:0;font-family:${FONT_STACK};font-size:23px;line-height:1.25;font-weight:700;letter-spacing:-0.01em;color:#ffffff;">${safeHeading}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:30px 32px 34px;background-color:#ffffff;border-radius:0 0 16px 16px;">
              ${bodyHtml}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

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

function buildAdminEmail(data, submittedAt, logoUrl = getLogoUrl()) {
  const companyDisplay = data.business || 'Not provided';
  const messageDisplay = data.description || 'Not provided';

  const text = [
    `New Consultation Request - ${data.name}`,
    '========================================',
    '',
    `Name: ${data.name}`,
    `Company: ${companyDisplay}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service: ${data.need}`,
    `Message: ${messageDisplay}`,
    `Submitted: ${submittedAt}`,
  ].join('\n');

  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);
  const telHref = escapeHtml(data.phone.replace(/\s+/g, ''));

  const bodyHtml = `
              <p style="margin:0 0 16px;font-family:${FONT_STACK};font-size:15.5px;line-height:1.6;color:#1b2d3c;">A new consultation request has been submitted through the LumiVista website.</p>
              <p style="margin:0 0 10px;font-family:${FONT_STACK};font-size:15.5px;line-height:1.5;font-weight:700;color:#06384d;">Here are the submitted details:</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;">
                ${buildEmailRow('Name', escapeHtml(data.name))}
                ${buildEmailRow('Company', escapeHtml(companyDisplay))}
                ${buildEmailRow('Email', `<a href="mailto:${safeEmail}" style="color:#084b63;text-decoration:none;">${safeEmail}</a>`)}
                ${buildEmailRow('Phone', `<a href="tel:${telHref}" style="color:#1b2d3c;text-decoration:none;">${safePhone}</a>`)}
                ${buildEmailRow('Service', escapeHtml(data.need), { bold: true, color: '#084b63' })}
                ${buildEmailRow('Message', escapeHtml(messageDisplay), { preWrap: true })}
                ${buildEmailRow('Submitted', escapeHtml(submittedAt), { color: '#4a5d6e' })}
              </table>
              <p style="margin:26px 0 0;font-family:${FONT_STACK};font-size:14px;line-height:1.6;color:#5b6d7c;">
                Reply directly to this email to respond to <strong style="color:#1b2d3c;">${escapeHtml(data.name)}</strong> (<a href="mailto:${safeEmail}" style="color:#084b63;text-decoration:none;">${safeEmail}</a>).
              </p>`;

  const html = buildEmailShell({
    heading: 'New Consultation Request',
    logoUrl,
    preheader: `New consultation request from ${data.name} for ${data.need}`,
    bodyHtml,
  });

  return { text, html };
}

function buildUserConfirmationEmail(data, logoUrl = getLogoUrl()) {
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

  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone);

  const bodyHtml = `
              <p style="margin:0 0 18px;font-family:${FONT_STACK};font-size:16px;line-height:1.6;color:#1b2d3c;">Hello ${escapeHtml(data.name)},</p>
              <p style="margin:0 0 18px;font-family:${FONT_STACK};font-size:16px;line-height:1.6;color:#1b2d3c;">Thank you for contacting LumiVista!</p>
              <p style="margin:0 0 26px;font-family:${FONT_STACK};font-size:16px;line-height:1.6;color:#1b2d3c;">We have successfully received your consultation request.<br />Our team will contact you shortly.</p>
              <p style="margin:0 0 10px;font-family:${FONT_STACK};font-size:15.5px;line-height:1.5;font-weight:700;color:#06384d;">Here is a copy of your submitted details:</p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="width:100%;border-collapse:collapse;">
                ${buildEmailRow('Name', escapeHtml(data.name))}
                ${buildEmailRow('Company', escapeHtml(companyDisplay))}
                ${buildEmailRow('Email', `<span style="color:#1b2d3c;text-decoration:none;">${safeEmail}</span>`)}
                ${buildEmailRow('Phone', `<span style="color:#1b2d3c;text-decoration:none;">${safePhone}</span>`)}
                ${buildEmailRow('Service', escapeHtml(data.need), { bold: true, color: '#084b63' })}
                ${buildEmailRow('Message', escapeHtml(messageDisplay), { preWrap: true })}
              </table>
              <p style="margin:28px 0 4px;font-family:${FONT_STACK};font-size:15.5px;line-height:1.5;color:#1b2d3c;">Thank you,</p>
              <p style="margin:0;font-family:${FONT_STACK};font-size:16px;line-height:1.4;font-weight:700;color:#0b2234;">LumiVista Team</p>`;

  const html = buildEmailShell({
    heading: 'Thank You for Contacting LumiVista',
    logoUrl,
    preheader: `Thank you for contacting LumiVista, ${data.name}! We have received your consultation request.`,
    bodyHtml,
  });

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

  const logoUrl = getLogoUrl();
  const adminContent = buildAdminEmail(data, submittedAt, logoUrl);
  const userContent = buildUserConfirmationEmail(data, logoUrl);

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
