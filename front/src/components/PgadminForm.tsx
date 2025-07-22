import { Button } from "primereact/button";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
import FormPasswordField from "./formFields/FormPasswordField";
import FormTextAreaField from "./formFields/FormTextAreaField";
import { getMapValue, mapToObject, handleTextChange as makeHandleTextChange, handleBooleanChange as makeHandleBooleanChange } from "../utils/object";

interface PgadminFormProps {
    onCancel?: () => void;
}

const initialMap = new Map<string, any>([
    ["name", "pgadmin"],
    ["namespace", ""],
    ["createNamespace", false],
    ["host", "pgadmin"],
    ["tls", true],
    ["user", "admin"],
    ["password", ""],
    ["usage", ""],
    // Example for nested: ["commander", new Map([ ["host", ""], ["tls", false], ["enabled", false] ])]
]);

export default function PgadminForm({ onCancel }: PgadminFormProps) {
    const [data, setData] = useState<Map<string, any>>(initialMap);

    const handleTextChange = makeHandleTextChange(setData);
    const handleBooleanChange = makeHandleBooleanChange(setData);

    const handleApply = () => {
        console.log("Apply: Pgadmin form data:", data);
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
            <FormTextField id="name" label="Name" value={getMapValue(data, "name") ?? ""} onChange={handleTextChange} required tooltip={"This will be the Release name"}/>
            <FormTextField id="namespace" label="Namespace" value={getMapValue(data, "namespace") ?? ""} onChange={handleTextChange} required />
            <FormBooleanField id="createNamespace" label="Create namespace" checked={!!getMapValue(data, "createNamespace")} onChange={handleBooleanChange} tooltip={"Create namespace if it does not exist"} />
            <FormTextField id="host" label="Host" value={getMapValue(data, "host") ?? ""} onChange={handleTextChange} required />
            <FormBooleanField id="tls" label="Enable TLS" checked={!!getMapValue(data, "tls")} onChange={handleBooleanChange} />
            <FormTextField id="user" label="Username" value={getMapValue(data, "user") ?? ""} onChange={handleTextChange} required />
            <FormPasswordField id="password" label="Password" value={getMapValue(data, "password") ?? ""} onChange={handleTextChange} required/>
            <FormTextAreaField id="usage" label="Usage" value={getMapValue(data, "usage") ?? ""} onChange={handleTextChange} tooltip={"Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template."}/>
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
