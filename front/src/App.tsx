import './App.css'
import {useState} from 'react';
import {type APIOptions, PrimeReactProvider} from 'primereact/api';
import {Button} from 'primereact/button';
import {Dialog} from 'primereact/dialog';
import PgadminForm from "./components/PgadminForm.tsx";
import RedisForm from "./components/RedisForm";

function App() {
    const value: Partial<APIOptions> = {
        inputStyle: "filled",   // filled or outlined
    };

    const [showPgadmin, setShowPgadmin] = useState(false);
    const [showOther, setShowOther] = useState(false);

    return (
        <PrimeReactProvider value={value}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 40}}>
                <Button label="Open PgadminForm" onClick={() => setShowPgadmin(true)} style={{width: 180}}/>
                <Button label="Open Redis" onClick={() => setShowOther(true)} style={{width: 180}}/>
            </div>
            <Dialog header="PgAdmin" visible={showPgadmin} style={{width: 'auto'}} onHide={() => setShowPgadmin(false)} draggable={false} resizable={false} modal>
                <PgadminForm onCancel={() => setShowPgadmin(false)}/>
            </Dialog>
            <Dialog header="Redis" visible={showOther} style={{width: 'auto'}} onHide={() => setShowOther(false)} draggable={false} resizable={false} modal>
                <RedisForm onCancel={() => setShowOther(false)}/>
            </Dialog>
        </PrimeReactProvider>
    )
}

export default App
