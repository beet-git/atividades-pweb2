import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Injectable()
export class StorageService {
  async upload(file: Express.Multer.File): Promise<string> {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_KEY;
    const bucket = process.env.SUPABASE_BUCKET || 'anexos';

    if (!url || !key) {
      throw new InternalServerErrorException(
        'Configure as credenciais do Supabase no arquivo .env',
      );
    }

    const supabase = createClient(url, key);
    const nomeArquivo = `${randomUUID()}${extname(file.originalname).toLowerCase()}`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(nomeArquivo, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new InternalServerErrorException(
        `Erro ao enviar arquivo: ${error.message}`,
      );
    }

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(nomeArquivo);

    return data.publicUrl;
  }
}
