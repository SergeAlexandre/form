import {Button} from "primereact/button";
import {useState} from "react";
import FormTextField from "./formFields/FormTextField";
import FormSwitchField from "./formFields/FormSwitchField.tsx";
import FormTextAreaField from "./formFields/FormTextAreaField";
import {getNestedValue, setNestedValue} from "../utils/object";
import {Fieldset} from 'primereact/fieldset';
import FormPasswordField from "./formFields/FormPasswordField.tsx";
import FormNumberField from "./formFields/FormNumberField";

interface RedisFormProps {
    onCancel?: () => void;
}

const initialObj = {
    name: "redis-stack",
    createNamespace: false,
    namespace: "",
    usage: null,
    redis: {
        replicaCount: 1,
        password: ""
    },
    commander: {
        enabled: true,
        host: "",
        tls: true
    }
};

export default function RedisForm({onCancel}: RedisFormProps) {
    const [data, setData] = useState<any>(initialObj);
    const [errors, setErrors] = useState<object>({})

    const isStrEmpty = (str: string) => {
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
        // if (isStrEmpty(d["password"] as string)) {
        //     errs.set("password", "This field is required")
        // }
        if (isStrEmpty(getNestedValue(d, "commander.host"))) {
            console.log("****** commander.host is empty");
            errs = setNestedValue(errs, "commander.host", "This field is required");
        }
        const replicas = getNestedValue(d, "redis.replicaCount");
        if (replicas != 1 && replicas != 4) {
            errs = setNestedValue(errs, "redis.replicaCount", "This value must be 1 or 4");
        }
        return errs
    }

    const getFieldError = (field: string): string | undefined => {
        const e: string = getNestedValue(errors, field);
        console.log("getFieldError(" + field + ")", e)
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

    const handleNumberChange = (field: string, e: { value: number | null }) => {
        setErrors(new Map())
        setData((prev: any) => setNestedValue(prev, field, e.value));
    };

    const handleApply = () => {
        const errs = validate(data)
        setErrors(errs)

        console.log("errors.size=" + Object.keys(errs).length);
        console.log("errors: ", errs)
        console.log("Apply: Redis form data:", data);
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
            <FormTextField id="name" label="Name" value={getNestedValue(data, "name") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError}/>
            <FormTextField id="namespace" label="Namespace" value={getNestedValue(data, "namespace") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError}/>
            <FormSwitchField id="createNamespace" label="Create namespace" checked={!!getNestedValue(data, "createNamespace")} onChange={handleBooleanChange}/>
            <FormTextAreaField id="usage" label="Usage" value={getNestedValue(data, "usage") ?? ""} onChange={handleTextChange}/>
            <Fieldset legend={"Redis"}>
                <FormNumberField id="redis-replica-count" field="redis.replicaCount" label="Replicas" value={getNestedValue(data, "redis.replicaCount") ?? 0} onChange={handleNumberChange} getFieldError={getFieldError} required/>
                <FormPasswordField id="redis-password" field="redis.password" label="Password" value={getNestedValue(data, "redis.password") ?? ""} onChange={handleTextChange} required
                                   tooltip={"The Redis server password"} getFieldError={getFieldError}/>
            </Fieldset>
            <Fieldset legend={"Commander"}>
                <FormSwitchField id="commander-enabled" field="commander.enabled" label="Enabled" checked={!!getNestedValue(data, "commander.enabled")} onChange={handleBooleanChange}/>
                <FormTextField id="commander-host" field="commander.host" label="Host" value={getNestedValue(data, "commander.host") ?? ""} onChange={handleTextChange} required getFieldError={getFieldError}/>
                <FormSwitchField id="commander-tls" field="commander.tls" label="Enable TLS" checked={!!getNestedValue(data, "commander.tls")} onChange={handleBooleanChange}/>
            </Fieldset>
            <div className="form-btn-row">
                <div>
                    <Button type="button" label="Cancel" severity="secondary" onClick={handleCancel} className="px-4 form-btn-wide"/>
                </div>
                <div className="form-btn-group">
                    <Button type="button" label="Apply" onClick={handleApply} className="px-4 form-btn-wide"/>
                    <Button type="button" label="OK" onClick={handleOk} className="px-4 form-btn-wide"/>
                </div>
            </div>
        </form>
    );
}
