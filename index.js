const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: '25ricky08@gmail.com',
    pass: 'GOOGLE SE NIKAL LE LAWDE',
  },
});

const mailOptions = {
  from: '25ricky08@gmail.com',
  to: '25ricky08@gmail.com',
  subject: 'JOB DEDO BHAI',
  text: 'referral bhi chalega',

  attachments: [
    {
      filename: 'resume.pdf',
      path: 'https://drive.google.com/uc?export=download&id=1gm8YUOf6PaKWTaI9_pJoFJauGEgrHKQv'
    } 
  ]
};

for (let idx = 0; idx < 1; idx++) {
  setTimeout(() => {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return console.error('Error:', error);
      }

      console.log('Email sent:', info.response);
    });
  }, idx * 1000);
}