declare module '@marcbachmann/cel-js' {
  export function evaluate(expression: string, data: Record<string, unknown>): unknown;
}
