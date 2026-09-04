import { Input } from "antd";
import FieldLabel from "./FieldLabel.tsx";
import FieldError from "./FieldError.tsx";

interface FormTextFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (field: string, e: any) => void;
    field: string;
    required?: boolean;
    size?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other Input props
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
    getFieldError,
    ...inputProps
}: FormTextFieldProps) {
    const error = getFieldError ? getFieldError(field) : undefined;
    return (
        <div className="field" style={{ position: 'relative' }}>
            <FieldLabel id={id} label={label} required={required} tooltip={tooltip} />
            <Input
                id={id}
                required={required}
                style={size ? { width: `${size}ch` } : undefined}
                value={value ?? ""}
                onChange={e => onChange(field, { value: e.target.value })}
                status={error !== undefined ? "error" : undefined}
                {...inputProps}
            />
            <FieldError error={error} />
        </div>
    );
}
