import nodemailer from "nodemailer";

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.GOOGLE_USER,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    clientId: process.env.GOOGLE_CLIENT_ID
  },
});

transporter.verify().then(() => {
  console.log("Email transporter is ready for sending emails");
}).catch((err)=>{
  console.error("Email transporter is not ready",err);
});

const sendEmail = async function (email, subject, message) {
  console.log(email, subject, message);
  const details = await transporter.sendMail({
    from: `PrimeStudy <${process.env.SMTP_FROM_EMAIL}>`,
    to: email,
    subject: subject, 
    text: message,
  });
  console.log("Email sent successfully: ", details);
};

export default sendEmail;
