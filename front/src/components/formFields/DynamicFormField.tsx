import FormTextField from "./FormTextField.tsx";
import FormPasswordField from "./FormPasswordField.tsx";
import FormSwitchField from "./FormSwitchField.tsx";
import FormNumberField from "./FormNumberField.tsx";
import FormTextAreaField from "./FormTextAreaField.tsx";
import { Fieldset } from '@mantine/core';
import {getNestedValue} from "../../utils/misc.ts";
import { evaluate } from '@marcbachmann/cel-js'


interface DynamicFormFieldProps {
    parentField: string
    field: any
    data: any
    onChange: (field: string, e: any) => void;
    getFieldError?: (field: string) => string | undefined;
    [key: string]: any; // Allow forwarding of other InputNumber props
}

export default function DynamicFormField({
    parentField,
    field,
    data,
    onChange,
    getFieldError,
    ...inputProps
}: DynamicFormFieldProps) {
    // console.log("DynamicFormField for", field)
    // console.log("field.displayType", field.displayType)
    // console.log("field.type", field.type)

    const isStrEmpty = (str: string | null) => {
        return (!str || str.trim().length === 0)
    }

    if (field.type === undefined && field.fields !== undefined) {
        field.type = "object"
    }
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
            case "integer": {
                field.displayType = "textInteger"
                break
            }
            case "object": {
                field.displayType = "fieldSet"
                break
            }
            default: {
                const err = "field(" + field.name + "):  No default displayType for type " + field.type
                console.log(err)
                throw new Error(err)
            }
        }
    }
    if (field.label == undefined) {
        field.label = field.name
    }
    //console.log("DynamicFormField1", field.name, parentField)
    let fieldName = field.name
    if (!isStrEmpty(parentField)) {
        fieldName = parentField + "." + field.name;
    }
    //console.log("DynamicFormField2", field.name, parentField)
    const fieldId = fieldName.toString().replace(".", "-")
    if (!isStrEmpty(field.condition)) {
        if(!evaluate(field.condition, data)) {
            return
        }
    }
    switch (field.displayType) {
        case "text": {
            if (field.size == undefined) {
                field.size = 20
            }
            return (<FormTextField id={fieldId} field={fieldName} label={field.label} value={getNestedValue(data, fieldName)} onChange={onChange} required={field.required} size={field.size} tooltip={field.tooltip} getFieldError={getFieldError}  {...inputProps} />);
        }
        case "password": {
            if (field.size == undefined) {
                field.size = 20
            }
            return (<FormPasswordField id={fieldId} field={fieldName} label={field.label} value={getNestedValue(data, fieldName)} onChange={onChange} required={field.required} size={field.size} tooltip={field.tooltip} getFieldError={getFieldError}  {...inputProps} />);
        }
        case "switch": {
            return (<FormSwitchField id={fieldId} field={fieldName} label={field.label} checked={!!getNestedValue(data, fieldName)} onChange={onChange} tooltip={field.tooltip} getFieldError={getFieldError}  {...inputProps} />)
        }
        case "textInteger": {
            if (field.size == undefined) {
                field.size = 3
            }
            return (<FormNumberField id={fieldId} field={fieldName} label={field.label} value={getNestedValue(data, fieldName)} onChange={onChange} required={field.required} tooltip={field.tooltip} getFieldError={getFieldError} size={field.size} maxFractionDigits={0}  {...inputProps} />)
        }
        case "textArea": {
            if (field.size == undefined) {
                field.size = 40
            }
            return (<FormTextAreaField id={fieldId} field={fieldName} label={field.label} value={getNestedValue(data, fieldName)} onChange={onChange} required={field.required} tooltip={field.tooltip} getFieldError={getFieldError} size={field.size}  {...inputProps} />)
        }
        case "fieldSet": {
            return (
                <Fieldset legend={field.label}>
                    {field.fields.map((field: any, idx: number)  => (
                        <DynamicFormField parentField={fieldName} key={idx} field={field} data={data} onChange={onChange} getFieldError={getFieldError} />
                    ))}
                </Fieldset>
            )
        }
        default: {
            const err = "field(" + field.name + "):  No implementation for displayType " + field.displayType
            console.log(err)
            throw new Error(err)
        }
    }
};
