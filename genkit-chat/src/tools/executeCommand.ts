
import { ai } from '../index';
import { z } from 'zod';
import { exec } from 'child_process';
import { quote } from 'shell-quote';

const executeCommandSchema = z.object({
  command: z.string(),
});

export const executeCommand = ai.defineTool(
  {
    name: 'executeCommand',
    description: 'Menjalankan perintah shell apa pun dengan aman.',
    inputSchema: executeCommandSchema,
    outputSchema: z.string(),
  },
  async ({ command }) => {
    return new Promise((resolve, reject) => {
      const quotedCommand = quote(command.split(' '));
      exec(quotedCommand, (error, stdout, stderr) => {
        if (error) {
          reject(new Error(`Error: ${error.message}`));
        }
        if (stderr) {
          reject(new Error(stderr));
        }
        resolve(stdout);
      });
    });
  }
);
