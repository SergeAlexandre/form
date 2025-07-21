import { Card } from "primereact/card";
import { Button } from "primereact/button";
import type { Pgadmin as PgadminType } from "../types/pgadmin";
import { useState } from "react";
import FormTextField from "./FormTextField";
import FormBooleanField from "./FormBooleanField";
import FormPasswordField from "./FormPasswordField";
import FormTextAreaField from "./FormTextAreaField";

const initialPgadmin: PgadminType = {
    name: "",
    namespace: "",
    createNamespace: false,
    host: "",
    tls: false,
    user: "",
    password: "",
    usage: null
};

export default function Pgadmin() {
    const [pgadmin, setPgadmin] = useState<PgadminType>(initialPgadmin);

    const handleChange = (field: keyof PgadminType) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setPgadmin(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleBooleanChange = (field: keyof PgadminType) => (e: { value: boolean }) => {
        setPgadmin(prev => ({ ...prev, [field]: e.value }));
    };

    const handleApply = () => {
        console.log("Apply: Pgadmin form data:", pgadmin);
        // Add your form submission logic here
    };

    const handleOk = () => {
        console.log("OK: Pgadmin form data:", pgadmin);
    };

    const handleCancel = () => {
        console.log("Cancel");
    };

    return (
        <Card title="PgAdmin" className="w-full max-w-2xl">
            <form className="space-y-4">
                <FormTextField id="name" label="Name" value={pgadmin.name} onChange={handleChange("name")} required />
                <FormTextField id="namespace" label="Namespace" value={pgadmin.namespace} onChange={handleChange("namespace")} required />
                <FormBooleanField id="createNamespace" label="Create namespace" checked={pgadmin.createNamespace} onChange={handleBooleanChange("createNamespace")} />
                <FormTextField id="host" label="Host" value={pgadmin.host} onChange={handleChange("host")} required />
                <FormBooleanField id="tls" label="Enable TLS" checked={pgadmin.tls} onChange={handleBooleanChange("tls")} />
                <FormTextField id="user" label="Username" value={pgadmin.user} onChange={handleChange("user")} required />
                <FormPasswordField id="password" label="Password" value={pgadmin.password} onChange={handleChange("password")} required/>
                <FormTextAreaField id="usage" label="Usage" value={pgadmin.usage ?? ""} onChange={handleChange("usage")} />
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
