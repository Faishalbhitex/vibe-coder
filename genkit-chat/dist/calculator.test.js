import { describe, it, expect } from 'vitest';
import { runTool } from '@genkit-ai/core/tests';
import { calculatorTool } from './calculator';
describe('calculatorTool', () => {
    it('should add two numbers correctly', async () => {
        const result = await runTool(calculatorTool, { a: 5, b: 3, operator: '+' });
        expect(result).toBe(8);
    });
    it('should subtract two numbers correctly', async () => {
        const result = await runTool(calculatorTool, { a: 10, b: 4, operator: '-' });
        expect(result).toBe(6);
    });
    it('should multiply two numbers correctly', async () => {
        const result = await runTool(calculatorTool, { a: 7, b: 2, operator: '*' });
        expect(result).toBe(14);
    });
    it('should divide two numbers correctly', async () => {
        const result = await runTool(calculatorTool, { a: 20, b: 5, operator: '/' });
        expect(result).toBe(4);
    });
    it('should throw an error when dividing by zero', async () => {
        await expect(runTool(calculatorTool, { a: 10, b: 0, operator: '/' })).rejects.toThrow('Kesalahan: Pembagian dengan nol tidak diizinkan.');
    });
});
//# sourceMappingURL=calculator.test.js.map