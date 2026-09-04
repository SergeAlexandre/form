import { InputNumber } from "antd";
import FieldLabel from "./FieldLabel.tsx";
import FieldError from "./FieldError.tsx";

interface FormNumberFieldProps {
    id: string;
    label: string;
    value: number | null;
    onChange: (field: string, e: any) => void;
    field: string;
    required?: boolean;
    size?: number;
    maxFractionDigits?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;

    [key: string]: any; // Allow forwarding of other InputNumber props
}

export default function FormNumberField({
    id,
    label,
    value,
    onChange,
    field,
    required = false,
    size = 3,
    maxFractionDigits = 0,
    tooltip,
    getFieldError,
    ...inputProps
}: FormNumberFieldProps) {
    const error = getFieldError ? getFieldError(field ?? id) : undefined;
    return (
        <div className="field" style={{ position: 'relative' }}>
            <FieldLabel id={id} label={label} required={required} tooltip={tooltip} />
            <InputNumber
                id={id}
                value={value ?? null}
                onChange={value => onChange(field, { value })}
                precision={maxFractionDigits}
                style={size ? { width: `${size + 6}ch` } : undefined}
                status={error !== undefined ? "error" : undefined}
                {...inputProps}
            />
            <FieldError error={error} />
        </div>
    );
}
