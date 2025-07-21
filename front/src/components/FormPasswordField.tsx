import { Password } from "primereact/password";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    className?: string;
    [key: string]: any; // Allow forwarding of other Password props
}

export default function FormPasswordField({ 
    id, 
    label, 
    value,
    onChange,
    required = false,
    className = "w-full",
    ...passwordProps 
}: FormPasswordFieldProps) {
    return (
        <div className="field">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <Password
                id={id}
                value={value}
                onChange={onChange}
                className={className}
                toggleMask
                {...passwordProps}
            />
        </div>
    );
} 