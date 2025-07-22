import { Password } from "primereact/password";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    size?: number;
    [key: string]: any; // Allow forwarding of other Password props
}

export default function FormPasswordField({ 
    id, 
    label, 
    value,
    onChange,
    required = false,
    size = 20,
    ...passwordProps 
}: FormPasswordFieldProps) {
    const inputStyle = size ? { width: `${size}ch` } : undefined;
    return (
        <div className="field">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <Password
                inputId={id}
                value={value}
                onChange={onChange}
                toggleMask
                required={required}
                inputStyle={inputStyle}
                {...passwordProps}
            />
        </div>
    );
} 