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
    ...passwordProps 
}: FormPasswordFieldProps) {
    const inputStyle = size ? { width: `${size}ch` } : undefined;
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
                {...(tooltip ? { tooltip } : {})}
                {...passwordProps}
            />
        </div>
    );
} 