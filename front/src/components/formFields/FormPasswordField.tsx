import {Password} from "primereact/password";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    onChange: (field: string, e: any) => void;
    required?: boolean;
    size?: number;
    field?: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other Password props
}

export default function FormPasswordField({
    id,
    label,
    value,
    onChange,
    required = false,
    size = 20,
    field,
    tooltip,
    getFieldError,
    ...passwordProps
}: FormPasswordFieldProps) {
    const inputStyle = size ? {width: `${size}ch`} : undefined;
    const error = getFieldError ? getFieldError(field ?? id) : undefined;

    return (
        <div className="field" style={{ position: 'relative' }}>
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <Password
                inputId={id}
                value={value}
                onChange={e => onChange(field ?? id, e.target)}
                toggleMask
                required={required}
                inputStyle={inputStyle}
                invalid={error !== undefined}
                {...(tooltip ? {tooltip} : {})}
                {...passwordProps}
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