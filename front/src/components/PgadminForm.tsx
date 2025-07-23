import { Button } from "primereact/button";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
import FormPasswordField from "./formFields/FormPasswordField";
import FormTextAreaField from "./formFields/FormTextAreaField";
import { getNestedValue, setNestedValue} from "../utils/object";

interface PgadminFormProps {
    onCancel?: () => void;
}

const initialObj = {
    name: "",
    namespace: "",
    createNamespace: false,
    host: "pgadmin",
    tls: true,
    user: "admin",
    password: "",
    usage: "",
};

export default function PgadminForm({ onCancel }: PgadminFormProps) {
    const [data, setData] = useState<object>(initialObj);
    const [ errors, setErrors] = useState(new Map())

    const isStrEmpty = (str: string) => {
        return (!str || str.trim().length === 0)
    }

    const validate = (d: object) => {
        const errs = new Map()
        const name: string = d["name"] as string;
        if (isStrEmpty(name)) {
            errs.set("name", "This field is required")
        } else {
            if (name.length > 10) {
                errs.set("name", "Name is too long")
            }
        }
        if (isStrEmpty(d["namespace"] as string)) {
            errs.set("namespace", "This field is required")
        }
        if (isStrEmpty(d["namespace"] as string)) {
            errs.set("namespace", "This field is required")
        }
        // if (isStrEmpty(d["password"] as string)) {
        //     errs.set("password", "This field is required")
        // }
        return errs
    }

    const getFieldError = (field: string): string => {
        const e: string = errors.get(field)
        console.log("getFieldError("+field+")", e)
        return e
    }

    const handleTextChange = (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setErrors(new Map())
        setData((prev: any) => setNestedValue(prev, field, e.target.value));
    };

    const handleBooleanChange = (field: string, e: { value: boolean }) => {
        setErrors(new Map())
        setData((prev: any) => setNestedValue(prev, field, e.value));
    };

    const handleApply = () => {
        const errs = validate(data)
        setErrors(errs)

        console.log("errors.size=" + errs.size)
        console.log("errors: ", errs)
        console.log("Apply: Pgadmin form data:", data);
        // Add your form submission logic here
    };

    const handleOk = () => {
        alert(JSON.stringify(data, null, 2));
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    return (
        <form className="space-y-4">
            <FormTextField id="name" label="Name" value={getNestedValue(data, "name") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError} tooltip={"This will be the Release name"}/>
            <FormTextField id="namespace" label="Namespace" value={getNestedValue(data, "namespace") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError} tooltip={"Target namespace"}/>
            <FormBooleanField id="createNamespace" label="Create namespace" checked={!!getNestedValue(data, "createNamespace")} onChange={handleBooleanChange} tooltip={"Create namespace if it does not exist"} />
            <FormTextField id="host" label="Host" value={getNestedValue(data, "host") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError}/>
            <FormBooleanField id="tls" label="Enable TLS" checked={!!getNestedValue(data, "tls")} onChange={handleBooleanChange} />
            <FormTextField id="user" label="Username" value={getNestedValue(data, "user") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError} />
            <FormPasswordField id="password" label="Password" value={getNestedValue(data, "password") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError}/>
            <FormTextAreaField id="usage" label="Usage" value={getNestedValue(data, "usage") ?? ""} onChange={handleTextChange} tooltip={"Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template."}/>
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
    );
}
