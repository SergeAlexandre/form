import { Switch, Tooltip } from "@mantine/core";

interface FormBooleanFieldProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (field: string, e: { value: boolean }) => void;
    field: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other Switch props
}

export default function FormSwitchField({
    id,
    label,
    checked,
    onChange,
    field,
    tooltip,
    getFieldError,
    ...switchProps
}: FormBooleanFieldProps) {
    const error = getFieldError ? getFieldError(field) : undefined;
    const labelNode = (
        <label htmlFor={id} className="block text-sm font-medium mb-0 min-w-[120px]">
            {label}
        </label>
    );
    return (
        <div className="field flex items-center gap-2" style={{ position: 'relative' }}>
            {tooltip ? <Tooltip label={tooltip} withArrow multiline w={260}>{labelNode}</Tooltip> : labelNode}
            <Switch
                id={id}
                size="sm"
                checked={checked}
                onChange={e => onChange(field, { value: e.currentTarget.checked })}
                {...switchProps}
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
