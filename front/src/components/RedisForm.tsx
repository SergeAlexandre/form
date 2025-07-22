import { Button } from "primereact/button";
import type { RedisStackParams } from "../types/redisStack";
import { useState } from "react";
import FormTextField from "./formFields/FormTextField";
import FormBooleanField from "./formFields/FormBooleanField";
// import FormPasswordField from "./formFields/FormPasswordField";
import FormTextAreaField from "./formFields/FormTextAreaField";

interface RedisFormProps {
    onCancel?: () => void;
}

// @ts-ignore
const initialRedisStackParams: RedisStackParams = {
    name: "redis-stack",
    createNamespace: false,
};

export default function RedisForm({ onCancel }: RedisFormProps) {
    const [data, setData] = useState<RedisStackParams>(initialRedisStackParams);

    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setData(prev => ({ ...prev, [id]: value }));
    };

    const handleBooleanChange = (field: keyof RedisStackParams) => (e: { value: boolean }) => {
        setData(prev => ({ ...prev, [field]: e.value }));
    };

    const handleApply = () => {
        console.log("Apply: Redis form data:", data);
        // Add your form submission logic here
    };

    const handleOk = () => {
        console.log("OK: Redis form data:", data);
    };

    const handleCancel = () => {
        if (onCancel) onCancel();
    };

    return (
        <form className="space-y-4">
            <FormTextField id="name" label="Name" value={data.name} onChange={handleTextChange} required />
            <FormTextField id="namespace" label="Namespace" value={data.namespace} onChange={handleTextChange} required />
            <FormBooleanField id="createNamespace" label="Create namespace" checked={data.createNamespace} onChange={handleBooleanChange("createNamespace")} />
            {/*<FormTextField id="host" label="Host" value={data.host} onChange={handleTextChange} required />*/}
            {/*<FormBooleanField id="tls" label="Enable TLS" checked={data.tls} onChange={handleBooleanChange("tls")} />*/}
            {/*<FormTextField id="user" label="Username" value={data.user} onChange={handleTextChange} required />*/}
            {/*<FormPasswordField id="password" label="Password" value={data.password} onChange={handleTextChange} required/>*/}
            <FormTextAreaField id="usage" label="Usage" value={data.usage ?? ""} onChange={handleTextChange} />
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
