import { InputSwitch } from "primereact/inputswitch";

interface FormBooleanFieldProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (field: string, e: { value: boolean }) => void;
    field?: string;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other InputSwitch props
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
    const error = getFieldError ? getFieldError(field ?? id) : undefined;
    return (
        <div className="field flex items-center gap-2" style={{ position: 'relative' }}>
            <label
                htmlFor={id}
                className="block text-sm font-medium mb-0 min-w-[120px]"
            >
                {label}
            </label>
            <InputSwitch
                id={id}
                checked={checked}
                onChange={e => onChange(field ?? id, e)}
                {...(tooltip ? { 'tooltip': tooltip } : {})}
                {...switchProps}
            />
            {(error !== undefined) && (
                <div className="form-error-popup">
                    <small>
                        <span style={{'fontSize': '0.9rem'}} className="pi pi-angle-up"></span><span>{error}</span>
                    </small>
                </div>
            )}
        </div>
    );
} 