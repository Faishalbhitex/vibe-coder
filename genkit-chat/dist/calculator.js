import { ai } from './index';
import { z } from 'zod';
const calculatorSchema = z.object({
    a: z.number(),
    b: z.number(),
    operator: z.enum(['+', '-', '*', '/']),
});
export const calculatorTool = ai.defineTool({
    name: 'calculatorTool',
    description: 'Alat untuk melakukan operasi matematika dasar: penjumlahan, pengurangan, perkalian, dan pembagian.',
    inputSchema: calculatorSchema,
    outputSchema: z.number(),
}, async ({ a, b, operator }) => {
    switch (operator) {
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case '/':
            if (b === 0) {
                throw new Error('Kesalahan: Pembagian dengan nol tidak diizinkan.');
            }
            return a / b;
        default:
            throw new Error(`Operator tidak valid: ${operator}`);
    }
});
//# sourceMappingURL=calculator.js.map