import { Button } from "primereact/button";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
import FormTextAreaField from "./formFields/FormTextAreaField";
import { getMapValue, mapToObject, handleTextChange as makeHandleTextChange, handleBooleanChange as makeHandleBooleanChange, handleNumberChange as makeHandleNumberChange } from "../utils/object";
import { Fieldset } from 'primereact/fieldset';
import FormPasswordField from "./formFields/FormPasswordField.tsx";
import FormNumberField from "./formFields/FormNumberField";

interface RedisFormProps {
    onCancel?: () => void;
}

const initialMap = new Map<string, any>();
initialMap.set("name", "redis-stack");
initialMap.set("createNamespace", false);
initialMap.set("namespace", "");
initialMap.set("usage", null);
const redisMap = new Map<string, any>();
redisMap.set("replicaCount", 1);
redisMap.set("password", "");
initialMap.set("redis", redisMap);
const commanderMap = new Map<string, any>();
commanderMap.set("enabled", true);
commanderMap.set("host", "");
commanderMap.set("tls", true);
initialMap.set("commander", commanderMap);

export default function RedisForm({ onCancel }: RedisFormProps) {
    const [data, setData] = useState<Map<string, any>>(initialMap);

    const handleTextChange = makeHandleTextChange(setData);
    const handleBooleanChange = makeHandleBooleanChange(setData);
    const handleNumberChange = makeHandleNumberChange(setData);

    const handleApply = () => {
        console.log("Apply: Redis form data:", data);
        // Add your form submission logic here
    };

    const handleOk = () => {
        alert(JSON.stringify(mapToObject(data), null, 2));
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    return (
        <form className="space-y-4">
            <FormTextField id="name" label="Name" value={getMapValue(data, "name") ?? ""} onChange={handleTextChange} required />
            <FormTextField id="namespace" label="Namespace" value={getMapValue(data, "namespace") ?? ""} onChange={handleTextChange} required />
            <FormBooleanField id="createNamespace" label="Create namespace" checked={!!getMapValue(data, "createNamespace")} onChange={handleBooleanChange} />
            <FormTextAreaField id="usage" label="Usage" value={getMapValue(data, "usage") ?? ""} onChange={handleTextChange} />
            <Fieldset legend={"Redis"}>
                <FormNumberField id="redis-replica-count" field="redis.replicaCount" label="Replicas" value={getMapValue(data, "redis.replicaCount") ?? 0} onChange={handleNumberChange} required/>
                <FormPasswordField id="redis-password" field="redis.password" label="Password" value={getMapValue(data, "redis.password") ?? ""} onChange={handleTextChange} required tooltip={"The Redis server password"}/>
            </Fieldset>
            <Fieldset legend={"Commander"}>
                <FormBooleanField id="commander-enabled" field="commander.enabled" label="Enabled" checked={!!getMapValue(data, "commander.enabled")} onChange={handleBooleanChange} />
                <FormTextField id="host" field="commander.host" label="Host" value={getMapValue(data, "commander.host") ?? ""} onChange={handleTextChange} required />
                <FormBooleanField id="tls" field="commander.tls" label="Enable TLS" checked={!!getMapValue(data, "commander.tls")} onChange={handleBooleanChange} />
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
