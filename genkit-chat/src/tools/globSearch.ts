
import { ai } from '../index';
import { z } from 'zod';
import { glob } from 'glob';

const globSearchSchema = z.object({
  pattern: z.string(),
});

export const globSearch = ai.defineTool(
  {
    name: 'globSearch',
    description: 'Mencari file menggunakan pola glob.',
    inputSchema: globSearchSchema,
    outputSchema: z.array(z.string()),
  },
  async ({ pattern }) => {
    try {
      const files = await glob(pattern);
      return files;
    } catch (error: any) {
      throw new Error(`Kesalahan pada pencarian glob: ${error.message}`);
    }
  }
);
