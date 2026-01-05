require('dotenv').config()
const express=require('express')
const mongoose = require('mongoose')
const nodemailer = require('nodemailer');
const cors = require('cors')
const corsOptions = require('./config/corsOptions')
const app=express()
const connectDB = require("./config/dbConn")
connectDB()
const PORT=process.env.PORT ||1005
app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/auth",require('./Routers/userRout'))
app.use("/api/game",require('./Routers/gameRout'))
app.use("/api/file",require('./Routers/fileRout'))
const transporter = nodemailer.createTransport({
    host: 'smtp.example.com', // Replace with your SMTP server details
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: 'your_email@example.com', // Replace with your email
        pass: 'your_email_password'  // Replace with your email password
    }
});

app.post('/send-email', async (req, res) => {
    const { to, subject, text } = req.body;

    const mailOptions = {
        from: 'your_email@example.com', // Sender address
        to: to, // Recipient address
        subject: subject,
        text: text,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: ' + info.response);
        res.status(200).send('Email sent successfully');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error sending email');
    }
});
mongoose.connection.once('open', () => {
    console.log('connected to mongoDB');
    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}`);
    })

})
 mongoose.connection.on('error', err => {
     console.log(err);
 })