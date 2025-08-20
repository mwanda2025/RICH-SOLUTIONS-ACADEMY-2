'use server';

import { z } from 'zod';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(1, { message: "O nome é obrigatório." }),
  email: z.string().email({ message: "Endereço de e-mail inválido." }),
  message: z.string().min(1, { message: "A mensagem é obrigatória." }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Por favor, corrija os erros e tente novamente.',
      isSuccess: false,
    };
  }

  const { name, email, message } = validatedFields.data;

  try {
    await resend.emails.send({
      from: 'Rich Solutions Academy <onboarding@resend.dev>', // Este e-mail precisa ser um domínio verificado no Resend
      to: 'davisenglishcenter@gmail.com', // MUDE AQUI para o seu e-mail de destino
      subject: `Nova mensagem de ${name} - Formulário de Contato`,
      reply_to: email,
      html: `<p><strong>Nome:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Mensagem:</strong></p>
             <p>${message}</p>`,
    });

    return {
      message: 'Obrigado pela sua mensagem! Entraremos em contato em breve.',
      isSuccess: true,
    };
  } catch (error) {
    console.error('Email sending error:', error);
    return {
      message: 'Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente mais tarde.',
      isSuccess: false,
    };
  }
}
