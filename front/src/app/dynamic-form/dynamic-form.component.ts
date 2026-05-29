import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicField, DynamicLayout } from '../form-schema';
import { DynamicFormFieldComponent } from '../dynamic-form-field/dynamic-form-field.component';
import { getNestedValue, setNestedValue } from '../misc';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [CommonModule, DynamicFormFieldComponent],
  templateUrl: './dynamic-form.component.html'
})
export class DynamicFormComponent {
  @Input({ required: true }) layout!: DynamicLayout;
  @Input({ required: true }) initialValue!: Record<string, unknown>;
  @Output() cancel = new EventEmitter<void>();

  data: Record<string, unknown> = {};
  errors: Record<string, unknown> = {};

  ngOnChanges(): void {
    this.data = structuredClone(this.initialValue ?? {});
    this.errors = {};
  }

  handleChange(field: string, value: string | number | boolean | null): void {
    this.errors = {};
    this.data = structuredClone(this.data);
    setNestedValue(this.data, field, value);
  }

  getFieldError(field: string): string | undefined {
    return getNestedValue(this.errors, field);
  }

  handleApply(): void {
    this.errors = this.validate(this.data);
  }

  handleOk(): void {
    alert(JSON.stringify(this.data, null, 2));
  }

  private validate(data: Record<string, unknown>): Record<string, unknown> {
    return this.buildRequiredError(data, {}, this.layout.fields, '');
  }

  private buildRequiredError(
    data: Record<string, unknown>,
    errs: Record<string, unknown>,
    fields: DynamicField[],
    path: string
  ): Record<string, unknown> {
    fields.forEach((field) => {
      const fieldPath = path ? `${path}.${field.name}` : field.name;

      if (field.type === 'object' || field.fields !== undefined) {
        this.buildRequiredError(data, errs, field.fields ?? [], fieldPath);
        return;
      }

      if (!field.required) {
        return;
      }

      const value = getNestedValue(data, fieldPath);

      switch (field.type) {
        case 'string':
        case undefined:
          if (typeof value !== 'string' || value.trim().length === 0) {
            setNestedValue(errs, fieldPath, 'This field is required');
          }
          break;
        case 'number':
        case 'integer':
          if (value === undefined || value === null) {
            setNestedValue(errs, fieldPath, 'This field is required');
          }
          break;
        case 'boolean':
          break;
        default:
          throw new Error(`field(${fieldPath}): No required validation for type ${field.type}`);
      }
    });

    return errs;
  }
}
