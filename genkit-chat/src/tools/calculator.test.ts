
import { describe, it, expect } from 'vitest';


import { calculatorTool } from './calculator';

describe('calculatorTool', () => {
  it('should add two numbers correctly', async () => {
    const result = await calculatorTool.run({ a: 5, b: 3, operator: '+' });
    expect(result.result).toBe(8);
  });

  it('should subtract two numbers correctly', async () => {
    const result = await calculatorTool.run({ a: 10, b: 4, operator: '-' });
    expect(result.result).toBe(6);
  });

  it('should multiply two numbers correctly', async () => {
    const result = await calculatorTool.run({ a: 7, b: 2, operator: '*' });
    expect(result.result).toBe(14);
  });

  it('should divide two numbers correctly', async () => {
    const result = await calculatorTool.run({ a: 20, b: 5, operator: '/' });
    expect(result.result).toBe(4);
  });

  it('should throw an error when dividing by zero', async () => {
    await expect(calculatorTool.run({ a: 10, b: 0, operator: '/' })).rejects.toThrow(
      'Kesalahan: Pembagian dengan nol tidak diizinkan.'
    );
  });
});
