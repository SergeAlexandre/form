import { UpOutlined } from "@ant-design/icons";

interface FieldErrorProps {
    error?: string;
}

/*
Small popup displayed next to a field when it is in error.
Tooltips are already used to provide user info, so errors get their own visual.
*/
export default function FieldError({ error }: FieldErrorProps) {
    if (error === undefined) return null;
    return (
        <div className="form-error-popup">
            <small>
                <UpOutlined style={{ fontSize: '0.9rem' }} /><span>{error}</span>
            </small>
        </div>
    );
}
