import { InputTextarea } from "primereact/inputtextarea";

interface FormTextAreaFieldProps {
    id: string;
    label: string;
    required?: boolean;
    size?: number;
    value: string;
    field?: string;
    tooltip?: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onChange: (field: string, e: any) => void;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other InputTextarea props
}

export default function FormTextAreaField({
    id,
    label,
    required = false,
    size = 40,
    value,
    field,
    tooltip,
    onChange,
    getFieldError,
    ...inputProps
}: FormTextAreaFieldProps) {
  const error = getFieldError ? getFieldError(field ?? id) : undefined;
  return (
    <div className="field" style={{ position: 'relative' }}>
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
        onChange={e => onChange(field ?? id, e.target)}
        {...(tooltip ? { tooltip } : {})}
        invalid={error !== undefined}   // className={error ? "p-invalid" : ""}
        {...inputProps}
      />
      {(error !== undefined) && (
          <div className="form-error-popup">
            <small>
              <span style={{'fontSize': '0.9rem'}} className="pi pi-angle-up"></span><span>{error}</span>
            </small>
          </div>
      )}

    </div>
  );
} 