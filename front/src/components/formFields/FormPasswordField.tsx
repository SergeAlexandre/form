import { PasswordInput, Tooltip } from "@mantine/core";

interface FormPasswordFieldProps {
    id: string;
    label: string;
    value: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    onChange: (field: string, e: any) => void;
    required?: boolean;
    size?: number;
    field: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: unknown; // Allow forwarding of other PasswordInput props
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
    const labelNode = (
        <label htmlFor={id} className="block text-sm font-medium mb-2">
            {label} {required && "*"}
        </label>
    );
    return (
        <div className="field" style={{ position: 'relative' }}>
            {tooltip ? <Tooltip label={tooltip} withArrow multiline w={260}>{labelNode}</Tooltip> : labelNode}
            <PasswordInput
                id={id}
                size="xs"
                required={required}
                w={`calc(${size}ch + 3rem)`}
                value={value ?? ""}
                onChange={e => onChange(field, e.target)}
                error={error !== undefined}
                {...passwordProps}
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
