
import { ai } from '../index';
import { z } from 'zod';
import { promises as fs } from 'fs';
import * as path from 'path';

const fileHandlerSchema = z.object({
  operation: z.enum(['read', 'write', 'delete']),
  path: z.string(),
  content: z.string().optional(),
});

export const fileHandler = ai.defineTool(
  {
    name: 'fileHandler',
    description: 'Melakukan operasi dasar pada file tunggal (baca, tulis, hapus).',
    inputSchema: fileHandlerSchema,
    outputSchema: z.string(),
  },
  async ({ operation, path: filePath, content }) => {
    try {
      switch (operation) {
        case 'read':
          const data = await fs.readFile(filePath, 'utf8');
          return data;
        case 'write':
          if (content === undefined) {
            throw new Error('Content is required for write operation.');
          }
          await fs.mkdir(path.dirname(filePath), { recursive: true });
          await fs.writeFile(filePath, content, 'utf8');
          return `File berhasil ditulis di: ${filePath}`;
        case 'delete':
          await fs.unlink(filePath);
          return `File berhasil dihapus: ${filePath}`;
        default:
          throw new Error(`Operasi tidak valid: ${operation}`);
      }
    } catch (error: any) {
      throw new Error(`Kesalahan pada operasi file: ${error.message}`);
    }
  }
);
