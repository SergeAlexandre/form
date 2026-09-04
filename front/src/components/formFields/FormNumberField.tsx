import { NumberInput, Tooltip } from "@mantine/core";

interface FormNumberFieldProps {
    id: string;
    label: string;
    value: number | null;
    onChange: (field: string, e: any) => void;
    field: string;
    required?: boolean;
    size?: number;
    maxFractionDigits?: number;
    tooltip?: string;
    getFieldError?: (field: string) => string | undefined;

    [key: string]: any; // Allow forwarding of other NumberInput props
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
    const labelNode = (
        <label htmlFor={id} className="block text-sm font-medium mb-2">
            {label} {required && "*"}
        </label>
    );
    const handleChange = (v: number | string) => {
        // Normalize Mantine's `number | string` value back to `number | null`
        const n = (v === "" || v === null || v === undefined) ? null : Number(v);
        onChange(field, { value: (n !== null && Number.isNaN(n)) ? null : n });
    };
    return (
        <div className="field" style={{ position: 'relative' }}>
            {tooltip ? <Tooltip label={tooltip} withArrow multiline w={260}>{labelNode}</Tooltip> : labelNode}
            <NumberInput
                id={id}
                size="xs"
                required={required}
                w={`calc(${size}ch + 4rem)`}
                value={value ?? ""}
                onChange={handleChange}
                allowDecimal={maxFractionDigits > 0}
                decimalScale={maxFractionDigits}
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
