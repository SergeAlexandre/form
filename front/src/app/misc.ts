import { DynamicField } from './form-schema';

export function setNestedValue(obj: any, path: string, value: any): void {
  const keys = path.split('.');
  const lastKey = keys.pop();
  let curr = obj;

  for (const key of keys) {
    if (curr[key] == null) {
      curr[key] = {};
    }
    curr = curr[key];
  }

  curr[lastKey!] = value;
}

export function getNestedValue(obj: any, path: string): any | undefined {
  const keys = path.split('.');
  let curr = obj;

  for (const key of keys) {
    if (curr == null) {
      return undefined;
    }
    curr = curr[key];
  }

  return curr;
}

export function buildDefaultData(fields: DynamicField[], path = ''): Record<string, unknown> {
  const data: Record<string, unknown> = {};

  fields.forEach((field) => {
    const fieldPath = path ? `${path}.${field.name}` : field.name;

    if (field.type === 'object' || field.fields !== undefined) {
      setNestedValue(data, fieldPath, buildDefaultData(field.fields ?? []));
      return;
    }

    if (field.default !== undefined) {
      setNestedValue(data, fieldPath, field.default);
    }
  });

  return data;
}
