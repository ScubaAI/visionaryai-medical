import { Resend } from 'resend';
import 'dotenv/config';

const resend = new Resend(process.env.RESEND_API_KEY); 

const HTML_CONTENT = `<!DOCTYPE html>
<html>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #1e293b; max-width: 500px; margin: 0 auto; background-color: #ffffff; padding: 20px;">
    <div style="border: 1px solid #e2e8f0; border-radius: 24px; padding: 35px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); text-align: center;">
        
        <h2 style="color: #1e40af; font-size: 20px; margin-bottom: 10px; font-weight: 700;">
            Estimado Dr. Ernesto Andrade,
        </h2>
        
        <p style="font-size: 16px; color: #475569; line-height: 1.6; margin-bottom: 25px;">
            En una práctica de excelencia como la suya, la experiencia del paciente comienza desde el primer contacto digital. ¿Cómo asegurar que cada lead reciba atención inmediata y que su agenda esté protegida contra inasistencias?
            <br><br>
            Con <strong>Helena AI</strong>, implementamos una infraestructura de agendamiento inteligente que asegura cada valoración mediante pago previo automático. Gracias a la tecnología de <strong>Groq</strong>, sus pacientes reciben triaje especializado y atención de élite 24/7, blindando su tiempo para lo que realmente importa: el quirófano.
        </p>

        <div style="margin: 25px 0; background-color: #f8fafc; padding: 30px; border-radius: 20px; border: 1px solid #e2e8f0;">
            <p style="font-size: 17px; color: #1e293b; font-weight: bold; margin-bottom: 15px;">
                Infraestructura Médica de Élite
            </p>
            <a href="https://medical2.visionaryai.lat/" target="_blank">
                <img src="https://storage2.me-qr.com/qr/303006365.png" alt="QR Propuesta" style="width: 140px; height: 140px; border-radius: 10px; margin-bottom: 15px;">
            </a>
            <p style="font-size: 14px; color: #475569; text-align: left; margin-left: 10px;">
                ✅ <strong>Sincronización Cal.com:</strong> Control total y automatizado de su disponibilidad.<br>
                ✅ <strong>Triaje de Alta Precisión:</strong> Calificación inmediata de candidatos quirúrgicos.<br>
                ✅ <strong>Garantía de Compromiso:</strong> Citas blindadas mediante confirmación prepagada.
            </p>
        </div>

        <a href="https://medical2.visionaryai.lat/" style="background: #1e40af; color: white; padding: 16px 30px; text-decoration: none; border-radius: 50px; font-weight: bold; display: inline-block; font-size: 15px; margin-bottom: 10px;">
            Ver Solución de Agendamiento
        </a>

        <br>

        <a href="https://wa.me/584120676453?text=Hola%20Mary,%20soy%20el%20Dr.%20Ernesto%20Andrade,%20vi%20el%20correo%20de%20Helena%20AI" style="background: #25D366; color: white; padding: 12px 25px; text-decoration: none; border-radius: 50px; font-weight: bold; display: inline-block; font-size: 14px;">
            Contactar a Mary Alviarez (WhatsApp)
        </a>

        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #f1f5f9;">
            <p style="font-size: 11px; color: #94a3b8; letter-spacing: 0.5px; margin: 0;">
                MEDICAL.VISIONARYAI.LAT | RENTABILIDAD MÉDICA ELITE
            </p>
        </div>
    </div>
</body>
</html>`;

async function enviarEmail() {
    try {
        const { data, error } = await resend.emails.send({
            from: 'Visionary AI <info@medical.visionaryai.lat>', 
            to: ['ea@ernestoandrade.com'],
            subject: 'Infraestructura de Agendamiento y Blindaje de Agenda - Dr. Ernesto Andrade',
            html: HTML_CONTENT,
        });
        if (error) return console.error('Error:', error);
        console.log('¡Misión cumplida! Correo enviado al Dr. Ernesto Andrade. ID:', data.id);
    } catch (err) {
        console.error('Error crítico:', err);
    }
}
enviarEmail();