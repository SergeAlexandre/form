import { TextInput, Tooltip } from "@mantine/core";

interface FormTextFieldProps {
    id: string;
    label: string;
    value: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    onChange: (field: string, e: any) => void;
    field: string;
    required?: boolean;
    size?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other TextInput props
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
    const labelNode = (
        <label htmlFor={id} className="block text-sm font-medium mb-2">
            {label} {required && "*"}
        </label>
    );
    return (
        <div className="field" style={{ position: 'relative' }}>
            {tooltip ? <Tooltip label={tooltip} withArrow multiline w={260}>{labelNode}</Tooltip> : labelNode}
            <TextInput
                id={id}
                size="xs"
                required={required}
                w={`calc(${size}ch + 2rem)`}
                value={value ?? ""}
                onChange={e => onChange(field, e.target)}
                error={error !== undefined}
                {...inputProps}
            />
            {(error !== undefined) && (
                <div className="form-error-popup">
                    <small>
                        <span className="form-error-arrow">&#9650;</span><span>{error}</span>
                    </small>
                </div>
            )}
        </div>
    );
}
