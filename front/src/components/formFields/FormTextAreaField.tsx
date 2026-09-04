import { Input } from "antd";
import FieldLabel from "./FieldLabel.tsx";
import FieldError from "./FieldError.tsx";

interface FormTextAreaFieldProps {
    id: string;
    label: string;
    required?: boolean;
    size?: number;
    value: string;
    field: string;
    tooltip?: string;
    onChange: (field: string, e: any) => void;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other Input.TextArea props
}

export default function FormTextAreaField({
    id,
    label,
    required = false,
    size = 40,
    value,
    field,
    tooltip,
    onChange,
    getFieldError,
    ...inputProps
}: FormTextAreaFieldProps) {
    const error = getFieldError ? getFieldError(field) : undefined;
    return (
        <div className="field" style={{ position: 'relative' }}>
            <FieldLabel id={id} label={label} required={required} tooltip={tooltip} />
            <Input.TextArea
                id={id}
                required={required}
                rows={3}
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
