import { Resend } from 'resend';

let resend: Resend | null = null;
function getResend() {
  if (!resend && process.env.RESEND_API_KEY) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }
  return resend;
}

export async function sendWelcomeEmail(to: string, name: string, role: string): Promise<void> {
  const client = getResend();
  if (!client) {
    console.log(`[email] Welcome email queued for ${to} (set RESEND_API_KEY to enable sending)`);
    return;
  }

  const firstName = name.split(' ')[0];

  await client.emails.send({
    from: 'Healthy Vignettes <info@healthyvignettes.com>',
    to,
    subject: `Welcome to Healthy Vignettes, ${firstName}`,
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#FAFAF7;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#FFFFFF;border:1px solid #E7EBDF;border-radius:16px;overflow:hidden;">
    <div style="background:#1F3A0E;padding:32px 40px;">
      <div style="font-family:'Sora',sans-serif;font-size:22px;font-weight:800;color:#F4F9EC;letter-spacing:-0.02em;">
        Healthy Vignettes
      </div>
    </div>
    <div style="padding:40px;">
      <h1 style="font-size:24px;font-weight:700;color:#1C211B;margin:0 0 12px;">Welcome, ${firstName}!</h1>
      <p style="font-size:15px;line-height:1.7;color:#5B615A;margin:0 0 20px;">
        Your account has been created. As a <strong style="color:#3E7A1E;">${role}</strong>, you now have access to
        our full knowledge base and feature documentation.
      </p>
      <a href="https://healthyvignettes.com/features"
         style="display:inline-block;background:#3E7A1E;color:#FFFFFF;font-size:15px;font-weight:700;text-decoration:none;padding:13px 24px;border-radius:999px;">
        Explore features →
      </a>
      <p style="font-size:13px;line-height:1.6;color:#9AA092;margin:28px 0 0;">
        Questions? Reply to this email or reach us at <a href="mailto:info@healthyvignettes.com" style="color:#3E7A1E;">info@healthyvignettes.com</a>
      </p>
    </div>
    <div style="background:#F5F8F0;padding:16px 40px;border-top:1px solid #E7EBDF;">
      <p style="font-size:12px;color:#9AA092;margin:0;">© ${new Date().getFullYear()} Healthy Vignettes · HIPAA-aligned healthcare technology</p>
    </div>
  </div>
</body>
</html>`,
  });
}
