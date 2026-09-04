import { Input } from "antd";
import FieldLabel from "./FieldLabel.tsx";
import FieldError from "./FieldError.tsx";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (field: string, e: any) => void;
    required?: boolean;
    size?: number;
    field: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other Input.Password props
}

export default function FormPasswordField({
    id,
    label,
    value,
    onChange,
    required = false,
    size = 20,
    field,
    tooltip,
    getFieldError,
    ...passwordProps
}: FormPasswordFieldProps) {
    const error = getFieldError ? getFieldError(field ?? id) : undefined;

    return (
        <div className="field" style={{ position: 'relative' }}>
            <FieldLabel id={id} label={label} required={required} tooltip={tooltip} />
            <Input.Password
                id={id}
                value={value ?? ""}
                onChange={e => onChange(field, { value: e.target.value })}
                required={required}
                style={size ? { width: `${size}ch` } : undefined}
                status={error !== undefined ? "error" : undefined}
                {...passwordProps}
            />
            <FieldError error={error} />
        </div>
    );
}
