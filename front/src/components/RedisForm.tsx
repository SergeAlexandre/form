import { Button } from "primereact/button";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
import FormTextAreaField from "./formFields/FormTextAreaField";
import { getNestedValue, setNestedValue } from "../utils/object";
import { Fieldset } from 'primereact/fieldset';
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

export default function RedisForm({ onCancel }: RedisFormProps) {
    const [data, setData] = useState<any>(initialObj);

    const handleTextChange = (field: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setData((prev: any) => setNestedValue(prev, field, e.target.value));
    };

    const handleBooleanChange = (field: string, e: { value: boolean }) => {
        setData((prev: any) => setNestedValue(prev, field, e.value));
    };

    const handleNumberChange = (field: string, e: { value: number | null }) => {
        setData((prev: any) => setNestedValue(prev, field, e.value));
    };

    const handleApply = () => {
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
            <FormTextField id="name" label="Name" value={getNestedValue(data, "name") ?? ""} onChange={handleTextChange} required />
            <FormTextField id="namespace" label="Namespace" value={getNestedValue(data, "namespace") ?? ""} onChange={handleTextChange} required />
            <FormBooleanField id="createNamespace" label="Create namespace" checked={!!getNestedValue(data, "createNamespace")} onChange={handleBooleanChange} />
            <FormTextAreaField id="usage" label="Usage" value={getNestedValue(data, "usage") ?? ""} onChange={handleTextChange} />
            <Fieldset legend={"Redis"}>
                <FormNumberField id="redis-replica-count" field="redis.replicaCount" label="Replicas" value={getNestedValue(data, "redis.replicaCount") ?? 0} onChange={handleNumberChange} required/>
                <FormPasswordField id="redis-password" field="redis.password" label="Password" value={getNestedValue(data, "redis.password") ?? ""} onChange={handleTextChange} required tooltip={"The Redis server password"}/>
            </Fieldset>
            <Fieldset legend={"Commander"}>
                <FormBooleanField id="commander-enabled" field="commander.enabled" label="Enabled" checked={!!getNestedValue(data, "commander.enabled")} onChange={handleBooleanChange} />
                <FormTextField id="host" field="commander.host" label="Host" value={getNestedValue(data, "commander.host") ?? ""} onChange={handleTextChange} required />
                <FormBooleanField id="tls" field="commander.tls" label="Enable TLS" checked={!!getNestedValue(data, "commander.tls")} onChange={handleBooleanChange} />
            </Fieldset>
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
