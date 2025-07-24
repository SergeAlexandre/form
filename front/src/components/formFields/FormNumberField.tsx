import {InputNumber} from "primereact/inputnumber";

interface FormNumberFieldProps {
    id: string;
    label: string;
    value: number | null;
    onChange: (field: string, e: any) => void;
    field?: string;
    required?: boolean;
    size?: number;
    maxFractionDigits?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;

    [key: string]: any; // Allow forwarding of other InputNumber props
}

export default function
    FormNumberField({
                        id,
                        label,
                        value,
                        onChange,
                        field,
                        required = false,
                        size = 3,
                        maxFractionDigits = 0,
                        tooltip,
                        getFieldError,
                        ...inputProps
                    }: FormNumberFieldProps) {
    const error = getFieldError ? getFieldError(field ?? id) : undefined;
    return (
        <div className="field" style={{ position: 'relative' }}>
            <label
                htmlFor={id}
                className="block text-sm font-medium mb-2"
            >
                {label} {required && "*"}
            </label>
            <InputNumber
                id={id}
                value={value}
                onChange={e => onChange(field ?? id, e)}
                maxFractionDigits={maxFractionDigits}
                inputClassName="w-full"
                required={required}
                size={size}
                {...(tooltip ? {tooltip} : {})}
                invalid={error !== undefined}   // className={error ? "p-invalid" : ""}
                {...inputProps}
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