import './App.css'
import {useState} from 'react';
import {PrimeReactProvider} from 'primereact/api';
import {Button} from 'primereact/button';
import {Dialog} from 'primereact/dialog';
import {Tooltip} from 'primereact/tooltip';
import PgadminForm from "./components/PgadminForm.tsx";
import RedisForm from "./components/RedisForm";
import DynamicForm from "./components/DynamicForm.tsx";

function App() {
    const [showPgadmin, setShowPgadmin] = useState(false);
    const [showRedis, setShowRedis] = useState(false);
    const [showLdap, setShowLdap] = useState(false);

    const ldapCard = `
    fields:
        - { name: name, type: string, required: true, label: "Release name", tooltip: "This will be the Release name" }
        - { name: namespace, type: string, required: true, label: Namespace }
        - { name: createNamespace, type: boolean, default: true, displayType: switch, label: "Create namespace", tooltip: "Create namespace if it does not exists" }
        - { name: ldapDomain, type: string, required: true, displayType: text, label: "LDAP Domain" }
        - { name: replicaCount, type: integer, required: true, default: 2, label: Replicas }
        - { name: usage, type: string, label: Usage, displayType: textArea, tooltip: "Provide an HTML snippet, which will be displayed to the user once the Release will be created. May be a Template." }
        - name: admin
          required: true
          type: object
          label: Administrator
          fields:
            - { name: user, type: string, required: true, displayType: text, label: User, default: admin }
            - { name: password, type: string, required: true, displayType: password, label: Password }
        - name: config
          required: true
          type: object
          label: Configuration
          fields:
            - { name: user, type: string, required: true, displayType: text, label: User }
            - { name: password, type: string, required: true, displayType: password, label: Password }
  `

    const ldapCard2 = `
    fields:
        - { name: namespace, type: string, required: true, label: Namespace }
        - name: admin
          required: true
          type: object
          label: Administrator
          fields:
            - { name: user, type: string, required: true, displayType: text, label: User, default: admin }
  `


    return (
        <PrimeReactProvider>
            <Tooltip target="[data-pr-tooltip]"/>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 40}}>
                <Button label="New Pgadmin release" onClick={() => setShowPgadmin(true)} style={{width: 180}}/>
                <Button label="New Redis release" onClick={() => setShowRedis(true)} style={{width: 180}}/>
                <Button label="New Ldap release" onClick={() => setShowLdap(true)} style={{width: 180}}/>
            </div>
            <Dialog header="New Pgadmin release" visible={showPgadmin} style={{width: 'auto'}} onHide={() => setShowPgadmin(false)} draggable={false} resizable={false} modal>
                <PgadminForm onCancel={() => setShowPgadmin(false)}/>
            </Dialog>
            <Dialog header="New Redis release" visible={showRedis} style={{width: 'auto'}} onHide={() => setShowRedis(false)} draggable={false} resizable={false} modal>
                <RedisForm onCancel={() => setShowRedis(false)}/>
            </Dialog>

            <Dialog header="New LDAP release" visible={showLdap} style={{width: 'auto'}} onHide={() => setShowLdap(false)} draggable={false} resizable={false} modal>
                <DynamicForm onCancel={() => setShowLdap(false)} formLayout={ldapCard}/>
            </Dialog>

        </PrimeReactProvider>
    )
}

export default App
