import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendOrderNotification(order) {
  const requiredSettings = [
    "SMTP_HOST",
    "SMTP_USER",
    "SMTP_PASSWORD",
    "ORDER_NOTIFICATION_EMAIL",
  ];

  const missingSettings = requiredSettings.filter(
    (setting) => !process.env[setting]
  );

  if (missingSettings.length > 0) {
    throw new Error(`Missing email settings: ${missingSettings.join(", ")}`);
  }

  const money = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN")}`;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.ORDER_NOTIFICATION_EMAIL,
    subject: `New order request: ${order.productName}`,
    text: [
      "A new order request was received.",
      "",
      `Order ID: ${order._id}`,
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
      `Email: ${order.email}`,
      `Address: ${order.address}`,
      "",
      `Product: ${order.productName}`,
      `Size: ${order.size}`,
      `Quantity: ${order.quantity}`,
      `Unit price: ${money(order.unitPrice)}`,
      `Total: ${money(order.totalPrice)}`,
    ].join("\n"),
  });
}