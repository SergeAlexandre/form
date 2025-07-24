import { InputText } from "primereact/inputtext";

interface FormTextFieldProps {
    id: string;
    label: string;
    value: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    onChange: (field: string, e: any) => void;
    field?: string;
    required?: boolean;
    size?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other Password props
}

export default function FormTextField({
    id,
    label,
    value,
    onChange,
    field,
    required = false,
    size = 20,
    tooltip,
    getFieldError,
    ...inputProps
}: FormTextFieldProps) {
    const error = getFieldError ? getFieldError(field ?? id) : undefined;
    return (
        <div className="field" style={{ position: 'relative' }}>
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <InputText
                id={id}
                required={required}
                size={size}
                value={value}
                onChange={e => onChange(field ?? id, e.target)}
                tooltip={tooltip}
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