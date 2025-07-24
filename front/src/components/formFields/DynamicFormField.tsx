import FormTextField from "./FormTextField.tsx";
import FormSwitchField from "./FormSwitchField.tsx";

interface DynamicFormFieldProps {
    field: any
    data: any
    onChange: (field: string, e: any) => void;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other InputNumber props
}

export default function DynamicFormField({
    field,
    data,
    onChange,
    getFieldError,
    ...inputProps
}: DynamicFormFieldProps) {
    console.log("DynamicFormField for", field)
    console.log("field.displayType", field.displayType)
    console.log("field.type", field.type)
    if (field.displayType === undefined) {
        switch (field.type) {
            case "string": {
                field.displayType = 'text';
                break;
            }
            case "boolean": {
                field.displayType = "switch"
                break
            }
            default: {
                const err = "field(" + field.name + "):  No default displayType for typeXXX" + field.type
                console.log(err)
                throw new Error(err)
            }
        }
    }
    if (field.label == undefined) {
        field.label = field.name
    }
    switch (field.displayType) {
        case "text": {
            if (field.size == undefined) {
                field.size = 20
            }
            return (<FormTextField id={field.name} field={field.name} label={field.label} value={data[field.name]} onChange={onChange} required={field.required} size={field.size} tooltip={field.tooltip} getFieldError={getFieldError}  {...inputProps} />);
        }
        case "switch": {
            return (<FormSwitchField id={field.name} label={field.label} checked={!!data[field.name]} onChange={onChange} tooltip={field.tooltip} getFieldError={getFieldError}  {...inputProps} />)
        }
        default: {
            const err = "field(" + field.name + "):  No implementation for displayType " + field.displayType
            console.log(err)
            throw new Error(err)
        }
    }
};
