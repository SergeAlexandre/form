import { Textarea, Tooltip } from "@mantine/core";

interface FormTextAreaFieldProps {
    id: string;
    label: string;
    required?: boolean;
    size?: number;
    value: string;
    field: string;
    tooltip?: string;
    //onChange: (field: string, e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onChange: (field: string, e: any) => void;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other Textarea props
}

export default function FormTextAreaField({
    id,
    label,
    required = false,
    size = 40,
    value,
    field,
    tooltip,
    onChange,
    getFieldError,
    ...inputProps
}: FormTextAreaFieldProps) {
  const error = getFieldError ? getFieldError(field) : undefined;
  const labelNode = (
      <label htmlFor={id} className="block text-sm font-medium mb-2">
        {label} {required && "*"}
      </label>
  );
  return (
    <div className="field" style={{ position: 'relative' }}>
      {tooltip ? <Tooltip label={tooltip} withArrow multiline w={260}>{labelNode}</Tooltip> : labelNode}
      <Textarea
        id={id}
        size="xs"
        required={required}
        w={`calc(${size}ch + 2rem)`}
        autosize
        minRows={2}
        maxRows={8}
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
