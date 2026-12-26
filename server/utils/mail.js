import nodemailer from 'nodemailer';

// Tanpa SMTP_HOST, email hanya disimulasikan di terminal.
export async function sendOrderMail(buyer, orders) {
  const items = orders.map(o => `- ${o.title} x${o.quantity}`).join('\n');
  const mails = [
    { to: buyer, subject: 'ShopEZ order confirmation', text: `Thank you for your order:\n${items}` },
    { to: process.env.SELLER_EMAIL || 'admin@shopez.com', subject: 'New ShopEZ order', text: `New order from ${buyer}:\n${items}` }
  ];
  const { SMTP_HOST: host, SMTP_PORT: port = 587, SMTP_USER: user, SMTP_PASS: pass } = process.env;
  try {
    if (!host) return mails.forEach(m => console.log(`[Email simulasi] ${m.to}: ${m.subject}`));
    const smtp = nodemailer.createTransport({ host, port: Number(port), secure: Number(port) === 465, auth: { user, pass } });
    for (const m of mails) await smtp.sendMail({ from: user, ...m });
  } catch (error) {
    console.error('Email gagal:', error.message);
  }
}
