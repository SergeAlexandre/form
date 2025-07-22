import { InputText } from "primereact/inputtext";

interface FormTextFieldProps {
    id: string;
    label: string;
    required?: boolean;
    size?: number;
    value: string;
    field?: string;
    onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    [key: string]: any; // Allow forwarding of other InputText props
}

export default function FormTextField({ 
    id, 
    label, 
    required = false, 
    size = 20,
    value,
    field,
    onChange,
    ...inputProps 
}: FormTextFieldProps) {
    return (
        <div className="field">
            <label htmlFor={id} className="block text-sm font-medium mb-2">
                {required && "*"} {label}:
            </label>
            <InputText
                id={id}
                required={required}
                size={size}
                value={value}
                onChange={e => onChange(field ?? id, e)}
                {...inputProps}
            />
        </div>
    );
} 