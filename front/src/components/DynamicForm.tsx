//https://medium.com/@priom7197/introducing-the-dynamic-react-component-builder-ec50c4fc302e


import YAML from 'yaml'
import {useState} from "react";
import {getNestedValue, setNestedValue} from "../utils/object.ts";
import DynamicFormField from "./formFields/DynamicFormField.tsx"
import {Button} from "primereact/button";

interface DynamicFormProps {
    onCancel?: () => void;
    formLayout: string;
}
export default function DynamicForm({ onCancel, formLayout }: DynamicFormProps) {
    const layout = YAML.parse(formLayout)
    //console.log(layout)


    const isStrEmpty = (str: string | null) => {
        return (!str || str.trim().length === 0)
    }

    const buildRequiredError = (data: any, errs: any, fields: any[], path: string): object => {
        fields.forEach(field => {
            let myPath = field.name
            if (path !== "") {
                myPath = path + "." + field.name
            }
            console.log("myPath", myPath)
            if (field.type === "object") {
                errs = buildRequiredError(data[field.name], errs, field.fields, myPath)
            } else {
                if (field.required) {
                    const val = getNestedValue(data, myPath)
                    switch (field.type) {
                        case "string":
                            if (isStrEmpty(val)) {
                                errs = setNestedValue(errs, myPath, "This field is required")
                            }
                            break;
                        case "number":
                        case "integer":
                            if (val === undefined) {
                                errs = setNestedValue(errs, myPath, "This field is required")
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
        console.log(errs)
        return errs
    }

    const getFieldError = (field: string): string | undefined => {
        const e: string = getNestedValue(errors, field);
        //console.log("getFieldError("+field+")", e)
        return e
    }

    const handleChange = (field: string, e: { value: number | boolean | string| null }) => {
        setErrors(new Map())
        setData((prev: any) => setNestedValue(prev, field, e.value));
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

    const initialObj: object = {} // TODO: fullfil with default

    const [data, setData] = useState<object>(initialObj);
    const [ errors, setErrors] = useState<object>({})

    return (
        <form className="space-y-4">
            {layout.fields.map((field: any, idx: number)  => (
                <DynamicFormField key={idx} parentField={""} field={field} data={data} onChange={handleChange} getFieldError={getFieldError} />
            ))}
            <div className="form-btn-row">
                <div>
                    <Button type="button" label="Cancel" severity="secondary" onClick={handleCancel} className="px-4 form-btn-wide" />
                </div>
                <div className="form-btn-group">
                    <Button type="button" label="Apply" onClick={handleApply} className="px-4 form-btn-wide" />
                    <Button type="button" label="OK" onClick={handleOk} className="px-4 form-btn-wide" />
                </div>
            </div>
        </form>
    )
}

