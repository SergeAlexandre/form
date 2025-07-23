import { Password } from "primereact/password";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    size?: number;
    field?: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | void;
    [key: string]: any; // Allow forwarding of other Password props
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
    getFieldError = (field: string) => {},
    ...passwordProps
}: FormPasswordFieldProps) {
    const inputStyle = size ? { width: `${size}ch` } : undefined;
    const isError: boolean = getFieldError(field ?? id) !== undefined;

    return (
        <div className="field">
            <label
                htmlFor={id}
                className="block text-sm font-medium mb-2"
            >
                {label} {required && "*"}
            </label>
            <Password
                inputId={id}
                value={value}
                onChange={e => onChange(field ?? id, e)}
                toggleMask
                required={required}
                inputStyle={inputStyle}
                invalid={isError}
                {...(tooltip ? { tooltip } : {})}
                {...passwordProps}
            />
            {isError && <div><small className="p-error">{getFieldError(field ?? id)}</small></div>}
        </div>
    );
} 