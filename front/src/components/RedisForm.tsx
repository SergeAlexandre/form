import {Button} from "primereact/button";
import {useState} from "react";
import FormTextField from "./formFields/FormTextField";
import FormSwitchField from "./formFields/FormSwitchField.tsx";
import FormTextAreaField from "./formFields/FormTextAreaField";
import {getNestedValue, setNestedValue} from "../utils/misc.ts";
import {Fieldset} from 'primereact/fieldset';
import FormPasswordField from "./formFields/FormPasswordField.tsx";
import FormNumberField from "./formFields/FormNumberField";
import { evaluate } from '@marcbachmann/cel-js'



interface RedisFormProps {
    onCancel?: () => void;
}

const initialObj = {
    name: "redis-stack",
    createNamespace: false,
    namespace: "",
    usage: null,
    redis: {
        replicaCount: null,
        password: ""
    },
    commanderEnabled: false,
    commander: {
        host: "commander",
        tls: true
    }
};

export default function RedisForm({onCancel}: RedisFormProps) {
    const [data, setData] = useState<any>(initialObj);
    const [errors, setErrors] = useState<object>({})

    const isStrEmpty = (str: string | null) => {
        return (!str || str.trim().length === 0)
    }


    const validate = (d: object) => {
        const errs = {}
        const name: string = getNestedValue(d, "name");
        if (isStrEmpty(name)) {
            setNestedValue(errs, "name", "This field is required");
        } else {
            if (name.length > 20) {
                setNestedValue(errs, "name", "This name is longer than 20 characters long");
            }
        }
        if (isStrEmpty(getNestedValue(d, "namespace"))) {
            setNestedValue(errs, "namespace", "This field is required");
        }
        // if (isStrEmpty(d["password"] as string)) {
        //     errs.set("password", "This field is required")
        // }
        if (isStrEmpty(getNestedValue(d, "commander.host"))) {
            //console.log("****** commander.host is empty");
            setNestedValue(errs, "commander.host", "This field is required");
        }
        const replicas = getNestedValue(d, "redis.replicaCount");
        if (replicas != 1 && replicas != 4) {
            setNestedValue(errs, "redis.replicaCount", "This value must be 1 or 4");
        }
        return errs
    }

    const getFieldError = (field: string): string | undefined => {
        const e: string = getNestedValue(errors, field);
        //console.log("getFieldError(" + field + ")", e)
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

        // console.log("errors.size=" + Object.keys(errs).length);
        // console.log("errors: ", errs)
        // console.log("Apply: Redis form data:", data);
        // Add your form submission logic here
    };

    const handleOk = () => {
        alert(JSON.stringify(data, null, 2));
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    const evaluateCondition = (condition: string | null, data: object): boolean => {
        if (isStrEmpty(condition)) {
            return true
        }
        return evaluate(condition, data);
    }

    return (
        <form className="space-y-4">
            {evaluateCondition("", data) && (<FormTextField id="name" field="name" label="Name" value={getNestedValue(data, "name") ?? ""} onChange={handleChange} required getFieldError={getFieldError}/>)}
            {evaluateCondition(null, data) && (<FormTextField id="namespace" field="namespace" label="Namespace" value={getNestedValue(data, "namespace") ?? ""} onChange={handleChange} required getFieldError={getFieldError}/>)}
            <FormSwitchField id="createNamespace" field="createNamespace" label="Create namespace" checked={!!getNestedValue(data, "createNamespace")} onChange={handleChange}/>
            <FormTextAreaField id="usage" field="usage" label="Usage" value={getNestedValue(data, "usage") ?? ""} onChange={handleChange}/>
            <Fieldset legend={"Redis"}>
                <FormNumberField id="redis-replica-count" field="redis.replicaCount" label="Replicas" value={getNestedValue(data, "redis.replicaCount") ?? 0} onChange={handleChange} getFieldError={getFieldError} required/>
                <FormPasswordField id="redis-password" field="redis.password" label="Password" value={getNestedValue(data, "redis.password") ?? ""} onChange={handleChange} required
                                   tooltip={"The Redis server password"} getFieldError={getFieldError}/>
            </Fieldset>
            <FormSwitchField id="commander-enabled" field="commanderEnabled" label="Commander enabled" checked={!!getNestedValue(data, "commanderEnabled")} onChange={handleChange}/>
            {evaluateCondition('commanderEnabled', data) && (<Fieldset legend={"Commander"}>
                <FormTextField id="commander-host" field="commander.host" label="Host" value={getNestedValue(data, "commander.host") ?? ""} onChange={handleChange} required getFieldError={getFieldError}/>
                <FormSwitchField id="commander-tls" field="commander.tls" label="Enable TLS" checked={!!getNestedValue(data, "commander.tls")} onChange={handleChange}/>
            </Fieldset>)}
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
