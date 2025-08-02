import { z } from 'zod';
export declare const calculatorTool: import("genkit").ToolAction<z.ZodObject<{
    a: z.ZodNumber;
    b: z.ZodNumber;
    operator: z.ZodEnum<["+", "-", "*", "/"]>;
}, "strip", z.ZodTypeAny, {
    a: number;
    b: number;
    operator: "+" | "-" | "*" | "/";
}, {
    a: number;
    b: number;
    operator: "+" | "-" | "*" | "/";
}>, z.ZodNumber>;
//# sourceMappingURL=calculator.d.ts.map