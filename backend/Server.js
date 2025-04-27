require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json()); // bodyParser ya no es necesario en versiones modernas de express

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    secure: true, // Asegurando que use conexión segura
    port: 465,    // Puerto seguro
});

app.post('/api/contacto', (req, res) => {
    const { nombre, correo, celular, mensaje } = req.body;

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        replyTo: correo,
        subject: `Nuevo mensaje de contacto de ${nombre}`,
        text: `
Nombre: ${nombre}
Correo: ${correo}
Celular: ${celular}

Mensaje:
${mensaje}
        `
    };

    transporter.sendMail(mailOptions)
        .then(info => {
            console.log('Correo enviado: ' + info.response);
            res.status(200).json({ message: 'Correo enviado exitosamente' });
        })
        .catch(error => {
            console.error('Error al enviar correo:', error);
            res.status(500).json({ message: 'Error al enviar correo' });
        });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
