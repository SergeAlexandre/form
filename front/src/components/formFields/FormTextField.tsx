import { InputText } from "primereact/inputtext";

interface FormTextFieldProps {
    id: string;
    label: string;
    required?: boolean;
    size?: number;
    [key: string]: any; // Allow forwarding of other InputText props
}

export default function FormTextField({ 
    id, 
    label, 
    required = false, 
    size = 20,
    ...inputProps 
}: FormTextFieldProps) {
    return (
        <div className="field">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {label} {required && "*"}
            </label>
            <InputText
                id={id}
                required={required}
                size={size}
                {...inputProps}
            />
        </div>
    );
} 