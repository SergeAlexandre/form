import { InputText } from "primereact/inputtext";

interface FormTextFieldProps {
    id: string;
    label: string;
    required?: boolean;
    className?: string;
    [key: string]: any; // Allow forwarding of other InputText props
}

export default function FormTextField({ 
    id, 
    label, 
    required = false, 
    className = "w-full",
    ...inputProps 
}: FormTextFieldProps) {
    return (
        <div className="field">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <InputText
                id={id}
                className={className}
                required={required}
                {...inputProps}
            />
        </div>
    );
} 