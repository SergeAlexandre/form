import { Card } from "primereact/card";
import { Button } from "primereact/button";
import type { Pgadmin as PgadminType } from "../types/pgadmin";
import { useState } from "react";
import FormTextField from "./FormTextField";
import FormBooleanField from "./FormBooleanField";
import FormPasswordField from "./FormPasswordField";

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

    const handleChange = (field: keyof PgadminType) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setPgadmin(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleBooleanChange = (field: keyof PgadminType) => (e: { value: boolean }) => {
        setPgadmin(prev => ({ ...prev, [field]: e.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Pgadmin form data:", pgadmin);
        // Add your form submission logic here
    };

    const handleReset = () => {
        setPgadmin(initialPgadmin);
    };

    return (
        <Card title="PgAdmin" className="w-full max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
                <FormTextField id="name" label="Name" value={pgadmin.name} onChange={handleChange("name")} required />
                <FormTextField id="namespace" label="Namespace" value={pgadmin.namespace} onChange={handleChange("namespace")} required />
                <FormBooleanField id="createNamespace" label="Create namespace" checked={pgadmin.createNamespace} onChange={handleBooleanChange("createNamespace")} />
                <FormTextField id="host" label="Host" value={pgadmin.host} onChange={handleChange("host")} required />
                <FormBooleanField id="tls" label="Enable TLS" checked={pgadmin.tls} onChange={handleBooleanChange("tls")} />
                <FormTextField id="user" label="Username" value={pgadmin.user} onChange={handleChange("user")} required />
                <FormPasswordField id="password" label="Password" value={pgadmin.password} onChange={handleChange("password")} required />
                <FormTextField id="usage" label="Usage" value={pgadmin.usage ?? ""} onChange={handleChange("usage")} />
                <div className="flex gap-2 justify-end">
                    <Button type="button" label="Reset" severity="secondary" onClick={handleReset} className="px-4" />
                    <Button type="submit" label="Submit" className="px-4" />
                </div>
            </form>
        </Card>
    );
}
