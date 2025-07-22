import { InputTextarea } from "primereact/inputtextarea";

interface FormTextAreaFieldProps {
  id: string;
  label: string;
  required?: boolean;
  size?: number;
  value: string;
  field?: string;
  tooltip?: string;
  onChange: (field: string, e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  [key: string]: any; // Allow forwarding of other InputTextarea props
}

export default function FormTextAreaField({
  id,
  label,
  required = false,
  size = 20,
  value,
  field,
  tooltip,
  onChange,
  ...inputProps
}: FormTextAreaFieldProps) {
  return (
    <div className="field">
      <label
        htmlFor={id}
        className="block text-sm font-medium mb-2"
      >
        {label} {required && "*"}
      </label>
      <InputTextarea
        id={id}
        required={required}
        cols={size}
        value={value}
        onChange={e => onChange(field ?? id, e)}
        {...(tooltip ? { tooltip } : {})}
        {...inputProps}
      />
    </div>
  );
} 