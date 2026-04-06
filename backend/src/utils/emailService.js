const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

exports.sendOTP = async (email, otp) => {
    // Dev Mode Utility: Always log the OTP
    console.log(`\n========================================`);
    console.log(`[DEV MODE] OTP for ${email}: ${otp}`);
    console.log(`========================================\n`);

    if (process.env.NODE_ENV !== 'production' && (!process.env.SMTP_USER || process.env.SMTP_USER === 'your_gmail_address')) {
        console.log('Skipping real email send. No SMTP credentials or still using placeholder.');
        return;
    }

    try {
        await transporter.sendMail({
            from: `"LuxEstates Verification" <${process.env.SMTP_USER}>`,
            to: email,
            subject: 'Your Verification Code',
            text: `Your OTP is: ${otp}. It will expire in 15 minutes.`,
            html: `<b>Your OTP is: ${otp}</b><br/>It will expire in 15 minutes.`
        });
    } catch (error) {
        console.error('Error sending email:', error.message);
    }
};
