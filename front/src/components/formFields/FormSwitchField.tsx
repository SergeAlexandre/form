import { Switch } from "antd";
import FieldLabel from "./FieldLabel.tsx";
import FieldError from "./FieldError.tsx";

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
    return (
        <div className="field" style={{ position: 'relative' }}>
            <FieldLabel id={id} label={label} tooltip={tooltip} />
            <Switch
                id={id}
                checked={checked}
                onChange={value => onChange(field, { value })}
                {...switchProps}
            />
            <FieldError error={error} />
        </div>
    );
}
