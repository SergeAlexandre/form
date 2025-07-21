import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useInput } from "../hooks/input";
import type { Pgadmin } from "../types/pgadmin";
import { useState } from "react";
import FormTextField from "./FormTextField";
import FormBooleanField from "./FormBooleanField";
import FormPasswordField from "./FormPasswordField";

export default function Pgadmin() {
    const [nameInput, resetName, setName] = useInput("");
    const [namespaceInput, resetNamespace, setNamespace] = useInput("");
    const [hostInput, resetHost, setHost] = useInput("");
    const [userInput, resetUser, setUser] = useInput("");
    const [passwordInput, resetPassword, setPassword] = useInput("");
    const [usageInput, resetUsage, setUsage] = useInput("");
    
    const [createNamespace, setCreateNamespace] = useState(false);
    const [tls, setTls] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const pgadminData: Pgadmin = {
            name: nameInput.value,
            namespace: namespaceInput.value,
            createNamespace: createNamespace,
            host: hostInput.value,
            tls: tls,
            user: userInput.value,
            password: passwordInput.value,
            usage: usageInput.value || null
        };
        
        console.log("Pgadmin form data:", pgadminData);
        // Here you can add your form submission logic
    };

    const handleReset = () => {
        resetName();
        resetNamespace();
        resetHost();
        resetUser();
        resetPassword();
        resetUsage();
        setCreateNamespace(false);
        setTls(false);
    };

    return (
        <Card title="PgAdmin" className="w-full max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
                <FormTextField id="name" label="Name" {...nameInput} required />
                <FormTextField id="namespace" label="Namespace" {...namespaceInput} required />
                <FormBooleanField id="createNamespace" label="Create namespace" checked={createNamespace} onChange={(e) => setCreateNamespace(e.value)} />
                <FormTextField id="host" label="Host" {...hostInput} required />
                <FormBooleanField id="tls" label="Enable TLS" checked={tls} onChange={(e) => setTls(e.value)} />
                <FormTextField id="user" label="Username" {...userInput} required />
                <FormPasswordField id="password" label="Password" value={passwordInput.value} onChange={passwordInput.onChange} required />
                <FormTextField id="usage" label="Usage" {...usageInput} />

                <div className="flex gap-2 justify-end">
                    <Button
                        type="button"
                        label="Reset"
                        severity="secondary"
                        onClick={handleReset}
                        className="px-4"
                    />
                    <Button
                        type="submit"
                        label="Submit"
                        className="px-4"
                    />
                </div>
            </form>
        </Card>
    );
}
