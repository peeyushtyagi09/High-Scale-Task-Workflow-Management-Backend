const nodemailer = require("nodemailter");
const { mail } = require("../example.env");

const mailTransporter = nodemailer.createTransport({
    host: mail.host, 
    port: mail.port, 
    secure: mail.port === 465, 
    auth: {
        user: mail.user, 
        pass: mail.pass.
    },
})

module.exports = mailTransporter;