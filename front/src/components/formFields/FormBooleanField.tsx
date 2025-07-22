import { InputSwitch } from "primereact/inputswitch";

interface FormBooleanFieldProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (field: string, e: { value: boolean }) => void;
    field?: string;
    tooltip?: string;
    [key: string]: any; // Allow forwarding of other InputSwitch props
}

export default function FormBooleanField({ 
    id, 
    label, 
    checked,
    onChange,
    field,
    tooltip,
    ...switchProps 
}: FormBooleanFieldProps) {
    return (
        <div className="field flex items-center gap-2">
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
        </div>
    );
} 