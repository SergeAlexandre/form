//https://medium.com/@priom7197/introducing-the-dynamic-react-component-builder-ec50c4fc302e


import {useState} from "react";
import {getNestedValue, setNestedValue} from "../utils/misc.ts";
import DynamicFormField from "./formFields/DynamicFormField.tsx"
import { Button } from "@mantine/core";

interface DynamicFormProps {
    onCancel?: () => void;
    layout: any;
    initialValue: any;
}
export default function DynamicForm({ onCancel, layout, initialValue }: DynamicFormProps) {
    const [data, setData] = useState<object>(initialValue);
    const [ errors, setErrors] = useState<object>({})


    const isStrEmpty = (str: string | null) => {
        return (!str || str.trim().length === 0)
    }

    const buildRequiredError = (data: any, errs: any, fields: any[], path: string): object => {
        fields.forEach(field => {
            let myPath = field.name
            if (path !== "") {
                myPath = path + "." + field.name
            }
            //console.log("myPath", myPath)
            if (field.type === "object") {
                errs = buildRequiredError(data, errs, field.fields, myPath)
            } else {
                if (field.required) {
                    const val = getNestedValue(data, myPath)
                    switch (field.type) {
                        case "string":
                            if (isStrEmpty(val)) {
                                setNestedValue(errs, myPath, "This field is required")
                            }
                            break;
                        case "number":
                        case "integer":
                            if (val === undefined || val === null) {
                                setNestedValue(errs, myPath, "This field is required")
                            }
                            break;
                        case "boolean":
                            // Irrelevant
                            break;
                        default: {
                            const err = "field(" + myPath + "): Np handling of required for type " + field.type
                            console.log(err)
                            throw new Error(err)
                        }
                    }
                }
            }
        })
        return errs
    }

    const validate = (d: object) => {
        const errs = buildRequiredError(d, {}, layout.fields, "")
        console.log("ERRORS", errs)
        return errs
    }

    const getFieldError = (field: string): string | undefined => {
        const e: string = getNestedValue(errors, field);
        //console.log("getFieldError("+field+")", e)
        return e
    }

    const handleChange = (field: string, e: { value: number | boolean | string| null }) => {
        setErrors(new Map())
        setData((prev: any) => {
            const next = {...prev}
            setNestedValue(next, field, e.value);
            return next
        })
    };

    const handleApply = () => {
        const errs = validate(data)
        setErrors(errs)
        //console.log("errors.size=" + Object.keys(errs).length);
        //console.log("errors: ", errs)
    };

    const handleOk = () => {
        alert(JSON.stringify(data, null, 2));
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };


    return (
        <form className="space-y-4">
            {layout.fields.map((field: any, idx: number)  => (
                <DynamicFormField key={idx} parentField={""} field={field} data={data} onChange={handleChange} getFieldError={getFieldError} />
            ))}
            <div className="form-btn-row">
                <div>
                    <Button type="button" size="xs" variant="default" onClick={handleCancel} className="form-btn-wide">Cancel</Button>
                </div>
                <div className="form-btn-group">
                    <Button type="button" size="xs" onClick={handleApply} className="form-btn-wide">Apply</Button>
                    <Button type="button" size="xs" onClick={handleOk} className="form-btn-wide">OK</Button>
                </div>
            </div>
        </form>
    )
}

