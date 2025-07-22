import { Button } from "primereact/button";
import type { Pgadmin as PgadminType } from "../types/pgadmin";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
import FormPasswordField from "./formFields/FormPasswordField";
import FormTextAreaField from "./formFields/FormTextAreaField";
import { handleTextChange as makeHandleTextChange, handleBooleanChange as makeHandleBooleanChange } from "../utils/object";

interface PgadminFormProps {
    onCancel?: () => void;
}

const initialPgadmin: PgadminType = {
    name: "pgadmin",
    namespace: "",
    createNamespace: false,
    host: "pgadmin",
    tls: true,
    user: "admin",
    password: "",
    usage: "",
};

export default function PgadminForm({ onCancel }: PgadminFormProps) {
    const [data, setData] = useState<PgadminType>(initialPgadmin);

    const handleTextChange = makeHandleTextChange(setData);
    const handleBooleanChange = makeHandleBooleanChange(setData);

    const handleApply = () => {
        console.log("Apply: Pgadmin form data:", data);
        // Add your form submission logic here
    };

    const handleOk = () => {
        console.log("OK: Pgadmin form data:", data);
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    return (
        <form className="space-y-4">
            <FormTextField id="name" label="Name" value={data.name} onChange={handleTextChange} required tooltip={"This will be the Release name"}/>
            <FormTextField id="namespace" label="Namespace" value={data.namespace} onChange={handleTextChange} required />
            <FormBooleanField id="createNamespace" label="Create namespace" checked={data.createNamespace} onChange={handleBooleanChange} tooltip={"Create namespace if it does not exist"} />
            <FormTextField id="host" label="Host" value={data.host} onChange={handleTextChange} required />
            <FormBooleanField id="tls" label="Enable TLS" checked={data.tls} onChange={handleBooleanChange} />
            <FormTextField id="user" label="Username" value={data.user} onChange={handleTextChange} required />
            <FormPasswordField id="password" label="Password" value={data.password} onChange={handleTextChange} required/>
            <FormTextAreaField id="usage" label="Usage" value={data.usage ?? ""} onChange={handleTextChange} tooltip={"Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template."}/>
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
