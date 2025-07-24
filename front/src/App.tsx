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
