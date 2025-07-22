import { InputNumber } from "primereact/inputnumber";

interface FormNumberFieldProps {
    id: string;
    label: string;
    value: number | null;
    onChange: (field: string, e: any) => void;
    field?: string;
    required?: boolean;
    size?: number;
    maxFractionDigits?: number;
    tooltip?: string;
    [key: string]: any; // Allow forwarding of other InputNumber props
}

export default function FormNumberField({
    id,
    label,
    value,
    onChange,
    field,
    required = false,
    size = 20,
    maxFractionDigits = 0,
    tooltip,
    ...inputProps
}: FormNumberFieldProps) {
    return (
        <div className="field">
            <label
                htmlFor={id}
                className="block text-sm font-medium mb-2"
            >
                {label} {required && "*"}
            </label>
            <InputNumber
                id={id}
                value={value}
                onChange={e => onChange(field ?? id, e)}
                maxFractionDigits={maxFractionDigits}
                inputClassName="w-full"
                required={required}
                size={size}
                {...(tooltip ? { tooltip } : {})}
                {...inputProps}
            />
        </div>
    );
} 