export type FieldType = 'string' | 'boolean' | 'integer' | 'number' | 'object';
export type DisplayType = 'text' | 'password' | 'switch' | 'textInteger' | 'textArea' | 'fieldSet';

export interface DynamicField {
  name: string;
  type?: FieldType;
  displayType?: DisplayType;
  required?: boolean;
  label?: string;
  tooltip?: string;
  default?: string | number | boolean | null;
  condition?: string;
  size?: number;
  fields?: DynamicField[];
}

export interface DynamicLayout {
  fields: DynamicField[];
}

export interface FormContext {
  schema: DynamicLayout;
  initialValues: Record<string, unknown>;
  label: string;
}
