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
    [key: string]: any; // Allow forwarding of other InputText props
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
    ...inputProps 
}: FormTextFieldProps) {
    return (
        <div className="field">
            <label
                htmlFor={id}
                className="block text-sm font-medium mb-2"
            >
                {label} {required && "*"}
            </label>
            <InputText
                id={id}
                required={required}
                size={size}
                value={value}
                onChange={e => onChange(field ?? id, e)}
                {...(tooltip ? { 'tooltip': tooltip } : {})}
                {...inputProps}
            />
        </div>
    );
} 