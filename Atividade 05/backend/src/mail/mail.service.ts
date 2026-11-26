import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  async enviarEmailTarefa(email: string, titulo: string): Promise<void> {
    const apiKey = process.env.RESEND_API_KEY;
    const remetente = process.env.MAIL_FROM;

    if (!apiKey || !remetente) {
      this.logger.warn('Resend não configurado. E-mail não enviado.');
      return;
    }

    try {
      const resend = new Resend(apiKey);

      const { error } = await resend.emails.send({
        from: remetente,
        to: email,
        subject: 'Nova tarefa criada',
        html: `<h2>Tarefa criada com sucesso!</h2><p>${titulo}</p>`,
      });

      if (error) {
        this.logger.error(`Erro ao enviar e-mail: ${error.message}`);
      }
    } catch (error) {
      this.logger.error(`Falha no envio do e-mail: ${String(error)}`);
    }
  }
}
