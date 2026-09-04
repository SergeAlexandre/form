import { Tooltip } from "antd";

interface FieldLabelProps {
    id: string;
    label: string;
    required?: boolean;
    tooltip?: string;
}

export default function FieldLabel({ id, label, required = false, tooltip }: FieldLabelProps) {
    const content = (
        <label htmlFor={id} className="field-label">
            {label} {required && "*"}
        </label>
    );
    return tooltip ? <Tooltip title={tooltip}>{content}</Tooltip> : content;
}
