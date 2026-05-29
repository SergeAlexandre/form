import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { evaluate } from '@marcbachmann/cel-js';
import { DisplayType, DynamicField } from '../form-schema';
import { getNestedValue } from '../misc';

@Component({
  selector: 'app-dynamic-form-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dynamic-form-field.component.html'
})
export class DynamicFormFieldComponent {
  @Input() parentField = '';
  @Input({ required: true }) field!: DynamicField;
  @Input({ required: true }) data!: Record<string, unknown>;
  @Input() getFieldError?: (field: string) => string | undefined;
  @Output() valueChange = new EventEmitter<{ field: string; value: string | number | boolean | null }>();

  get normalizedField(): DynamicField {
    return {
      ...this.field,
      type: this.field.type ?? (this.field.fields ? 'object' : 'string'),
      label: this.field.label ?? this.field.name,
      displayType: this.field.displayType ?? this.defaultDisplayType()
    };
  }

  get fieldName(): string {
    return this.parentField ? `${this.parentField}.${this.field.name}` : this.field.name;
  }

  get fieldId(): string {
    return this.fieldName.replaceAll('.', '-');
  }

  get value(): any {
    return getNestedValue(this.data, this.fieldName);
  }

  get error(): string | undefined {
    return this.getFieldError?.(this.fieldName);
  }

  get visible(): boolean {
    if (!this.field.condition) {
      return true;
    }
    return Boolean(evaluate(this.field.condition, this.data));
  }

  get inputSize(): number {
    return this.normalizedField.size ?? (this.normalizedField.displayType === 'textInteger' ? 3 : 20);
  }

  onValueChange(value: string | number | boolean | null): void {
    this.valueChange.emit({ field: this.fieldName, value });
  }

  onNumberChange(value: string): void {
    this.onValueChange(value === '' ? null : Number(value));
  }

  private defaultDisplayType(): DisplayType {
    switch (this.field.type ?? (this.field.fields ? 'object' : 'string')) {
      case 'string':
        return 'text';
      case 'boolean':
        return 'switch';
      case 'integer':
      case 'number':
        return 'textInteger';
      case 'object':
        return 'fieldSet';
      default:
        throw new Error(`field(${this.field.name}): No default displayType`);
    }
  }
}
