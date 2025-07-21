import { Card } from "primereact/card";
import { Button } from "primereact/button";
import type { RedisStackParams } from "../types/redisStack";
import { useState } from "react";
import FormTextField from "./FormTextField";
import FormBooleanField from "./FormBooleanField";
// import FormPasswordField from "./FormPasswordField";
import FormTextAreaField from "./FormTextAreaField";

// @ts-ignore
const initialRedisStackParams: RedisStackParams = {
    name: "redis-stack",
    createNamespace: false,
};

export default function RedisStack() {
    const [data, setData] = useState<RedisStackParams>(initialRedisStackParams);

    const handleChange = (field: keyof RedisStackParams) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setData(prev => ({ ...prev, [field]: e.target.value }));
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
        console.log("Cancel");
    };

    return (
        <Card title="Redis Stack" className="w-full max-w-2xl">
            <form className="space-y-4">
                <FormTextField id="name" label="Name" value={data.name} onChange={handleChange("name")} required />
                <FormTextField id="namespace" label="Namespace" value={data.namespace} onChange={handleChange("namespace")} required />
                <FormBooleanField id="createNamespace" label="Create namespace" checked={data.createNamespace} onChange={handleBooleanChange("createNamespace")} />
                {/*<FormTextField id="host" label="Host" value={data.host} onChange={handleChange("host")} required />*/}
                {/*<FormBooleanField id="tls" label="Enable TLS" checked={data.tls} onChange={handleBooleanChange("tls")} />*/}
                {/*<FormTextField id="user" label="Username" value={data.user} onChange={handleChange("user")} required />*/}
                {/*<FormPasswordField id="password" label="Password" value={data.password} onChange={handleChange("password")} required/>*/}
                <FormTextAreaField id="usage" label="Usage" value={data.usage ?? ""} onChange={handleChange("usage")} />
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
        </Card>
    );
}
