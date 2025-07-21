import { InputSwitch } from "primereact/inputswitch";

interface FormBooleanFieldProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: (e: { value: boolean }) => void;
    [key: string]: any; // Allow forwarding of other InputSwitch props
}

export default function FormBooleanField({ 
    id, 
    label, 
    checked,
    onChange,
    ...switchProps 
}: FormBooleanFieldProps) {
    return (
        <div className="field flex items-center gap-2">
            <label htmlFor={id} className="block text-sm font-medium mb-0 min-w-[120px]">
                {label}
            </label>
            <InputSwitch
                id={id}
                checked={checked}
                onChange={onChange}
                {...switchProps}
            />
        </div>
    );
} 