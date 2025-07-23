import { InputText } from "primereact/inputtext";

interface FormTextFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    field?: string;
    required?: boolean;
    size?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any;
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
                onChange={e => onChange(field ?? id, e)}
                tooltip={tooltip}
                className={error ? "p-invalid" : ""}
                {...inputProps}
            />
            {error && (
                <div className="form-error-popup">
                    <small>
                        <span style={{'font-size': '0.9rem'}} className="pi pi-angle-up"></span><span>{error}</span>
                        {/*<div style={{float: 'right'}}>{error}</div>*/}
                        {/*<div style={{float: 'left'}}><span style={{'font-size': '0.9rem'}} className="pi pi-angle-up"></span></div>*/}
                        {/*<div style={{float: 'right'}}>{error}</div>*/}
                    </small>
                </div>
            )}
        </div>
    );
} 