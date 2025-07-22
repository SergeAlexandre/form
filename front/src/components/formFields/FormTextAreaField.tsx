import { InputTextarea } from "primereact/inputtextarea";

interface FormTextAreaFieldProps {
  id: string;
  label: string;
  required?: boolean;
  size?: number;
  [key: string]: any; // Allow forwarding of other InputTextarea props
}

export default function FormTextAreaField({
  id,
  label,
  required = false,
  size = 20,
  ...inputProps
}: FormTextAreaFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="block text-sm font-medium mb-2">
        {label} {required && "*"}
      </label>
      <InputTextarea
        id={id}
        required={required}
        cols={size}
        style={!size ? { width: '100%' } : undefined}
        {...inputProps}
      />
    </div>
  );
} 