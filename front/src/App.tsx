import './App.css'
import {useState} from 'react';
import {PrimeReactProvider} from 'primereact/api';
import {Button} from 'primereact/button';
import {Dialog} from 'primereact/dialog';
import {Tooltip} from 'primereact/tooltip';
import DynamicForm from "./components/DynamicForm.tsx";
import {buildDefaultData} from "./utils/misc.ts";
import YAML from "yaml";

interface context {
    schema: any,
    initialValues: any,
    label: string
}

function App() {
    const [context, setContext] = useState<context | null>();

    const ldapCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: ldapDomain, type: string, required: true, displayType: text, label: "LDAP Domain" }
        - { name: replicaCount, type: integer, required: true, default: 2, label: Replicas }
        - { name: maxUsers, type: integer, label: maxUsers }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
        - name: admin
          required: true
          type: object
          label: Administrator
          fields:
            - { name: user, type: string, required: false, displayType: text, label: User }
            - { name: password, type: string, required: true, displayType: password, label: Password, condition: "has(admin.user) && admin.user != ''" }
        - name: config
          condition: has(admin.user) && admin.user == 'admin'
          type: object
          label: Configuration
          fields:
            - { name: user, type: string, required: true, displayType: text, label: User }
            - { name: password, type: string, required: true, displayType: password, label: Password, default: myPassword }
  `

    const pgAdminCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: host, type: string, required: true, displayType: text, label: Host }
        - { name: tls, type: boolean, label: "Enable TLS" }
        - { name: user, type: string, required: true, displayType: text, label: Username }
        - { name: password, type: string, required: true, displayType: password, label: Password }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
    `

    const redisCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, displayType: text, label: Namespace, default: "default" }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
        - name: redis
          type: "object"
          label: Redis
          fields:
              - { name: replicaCount, type: integer, required: true, label: Replicas }
              - { name: password, type: string, required: true, displayType: password, label: Password, tooltip="The Redis server password" }
        - { name: commanderEnabled, type: boolean, default: false, displayType: switch, label: "Commander enabled" } 
        - name: commander
          type: "object"
          label: Commander UI
          condition: "commanderEnabled"
          fields:
            - { name: host, type: string, required: true, label: "Host", default: "redis-ui" }
            - { name: tls, type: boolean, label: "Enable TLS" }
   `


    const openPgAdmin = () => {
        const schema = YAML.parse(pgAdminCard);
        const ctx: context = {
            schema: schema,
            initialValues:  buildDefaultData(schema.fields, ""),
            label:  "New Pgadmin release",
        }
        setContext(ctx);
    }

    const openRedis = () => {
        const schema = YAML.parse(redisCard);
        const ctx: context = {
            schema: schema,
            initialValues:  buildDefaultData(schema.fields, ""),
            label:  "New Redis release",
        }
        setContext(ctx);
    }

    const openLdap = () => {
        const schema = YAML.parse(ldapCard);
        const ctx: context = {
            schema: schema,
            initialValues:  buildDefaultData(schema.fields, ""),
            label:  "New Ldap release",
        }
        setContext(ctx);
    }

    console.log("context", context)

    return (
        <PrimeReactProvider>
            <Tooltip target="[data-pr-tooltip]"/>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 40}}>
                <Button label="New Pgadmin release" onClick={() => openPgAdmin()} style={{width: 180}}/>
                <Button label="New Redis release" onClick={() => openRedis()} style={{width: 180}}/>
                <Button label="New Ldap release" onClick={() => openLdap()} style={{width: 180}}/>
            </div>

            { context && <Dialog header={context?.label} visible={true} style={{width: 'auto'}} onHide={() => setContext(null)} draggable={false} resizable={false} modal>
                <DynamicForm onCancel={() =>  setContext(null)} layout={context?.schema} initialValue={context?.initialValues}/>
            </Dialog>}
        </PrimeReactProvider>
    )
}

export default App
