import nodemailer from "nodemailer";

let transporter;

function getTransporter() {
  if (transporter) return transporter;

  const hasSmtp = process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;
  transporter = hasSmtp
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      })
    : nodemailer.createTransport({ jsonTransport: true });

  return transporter;
}

export async function sendMail({ to, subject, text, html }) {
  const message = await getTransporter().sendMail({
    from: process.env.MAIL_FROM || "HRMS <no-reply@hrms.local>",
    to,
    subject,
    text,
    html
  });

  if (message.message) {
    console.log("Email generated:", message.message);
  }

  return message;
}

export async function sendLeaveApplicationMail({ employee, manager, hrs, leave }) {
  const recipients = [employee.email, manager?.email, ...hrs.map((hr) => hr.email)].filter(Boolean);
  const subject = `Leave request from ${employee.name}`;
  const text = `${employee.name} applied for ${leave.days} day(s) leave from ${leave.fromDate.toDateString()} to ${leave.toDate.toDateString()}. Reason: ${leave.reason}`;

  return sendMail({ to: recipients, subject, text });
}
