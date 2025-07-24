import { Button } from "primereact/button";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormSwitchField from "./formFields/FormSwitchField.tsx";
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
    const [ errors, setErrors] = useState<object>({})

    const isStrEmpty = (str: string | null) => {
        return (!str || str.trim().length === 0)
    }

    const validate = (d: object) => {
        let errs = {}
        const name: string = getNestedValue(d, "name");
        if (isStrEmpty(name)) {
            errs = setNestedValue(errs, "name", "This field is required");
        } else {
            if (name.length > 20) {
                errs = setNestedValue(errs, "name", "This name is longer than 20 characters long");
            }
        }
        if (isStrEmpty(getNestedValue(d, "namespace"))) {
            errs = setNestedValue(errs, "namespace", "This field is required");
        }
        if (isStrEmpty(getNestedValue(d, "password"))) {
            errs = setNestedValue(errs, "password", "This field is required");
        }
        if (isStrEmpty(getNestedValue(d, "usage"))) {
            errs = setNestedValue(errs, "usage", "This field is required");
        }
        if (getNestedValue(d, "createNamespace")) {
            //console.log("***********************************************************************");
            if (getNestedValue(d, "namespace") !== "myns") {
                errs = setNestedValue(errs, "createNamespace", "Namespace must be 'myns'");
            }
        }
        return errs
    }
    const getFieldError = (field: string): string | undefined => {
        const e: string = getNestedValue(errors, field);
        console.log("getFieldError("+field+")", e)
        return e
    }

    const handleChange = (field: string, e: { value: number | boolean | string| null }) => {
        setErrors(new Map())
        setData((prev: any) => setNestedValue(prev, field, e.value));
    };

    //
    // const handleTextChange = (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    //     setErrors(new Map())
    //     setData((prev: any) => setNestedValue(prev, field, e.target.value));
    // };
    //
    // const handleBooleanChange = (field: string, e: { value: boolean }) => {
    //     setErrors(new Map())
    //     setData((prev: any) => setNestedValue(prev, field, e.value));
    // };

    const handleApply = () => {
        const errs = validate(data)
        setErrors(errs)

        console.log("errors.size=" + Object.keys(errs).length);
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
            <FormTextField id="name" label="Name" value={getNestedValue(data, "name") ?? ""} onChange={handleChange} required getFieldError={getFieldError} tooltip={"This will be the Release name"}/>
            <FormTextField id="namespace" label="Namespace" value={getNestedValue(data, "namespace") ?? ""} onChange={handleChange} required getFieldError={getFieldError} tooltip={"Target namespace"}/>
            <FormSwitchField id="createNamespace" label="Create namespace" checked={!!getNestedValue(data, "createNamespace")} onChange={handleChange} tooltip={"Create namespace if it does not exist"} getFieldError={getFieldError} />
            <FormTextField id="host" label="Host" value={getNestedValue(data, "host") ?? ""} onChange={handleChange} required getFieldError={getFieldError}/>
            <FormSwitchField id="tls" label="Enable TLS" checked={!!getNestedValue(data, "tls")} onChange={handleChange} getFieldError={getFieldError} />
            <FormTextField id="user" label="Username" value={getNestedValue(data, "user") ?? ""} onChange={handleChange} required getFieldError={getFieldError} />
            <FormPasswordField id="password" label="Password" value={getNestedValue(data, "password") ?? ""} onChange={handleChange} required getFieldError={getFieldError}/>
            <FormTextAreaField id="usage" label="Usage" value={getNestedValue(data, "usage") ?? ""} onChange={handleChange} getFieldError={getFieldError}
                               tooltip={"Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template."}/>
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
