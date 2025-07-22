
import './App.css'
import { useState } from 'react';
import { PrimeReactProvider } from 'primereact/api';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import Pgadmin from "./components/Pgadmin";
import RedisStack from "./components/Redis";

function App() {
  const [showPgadmin, setShowPgadmin] = useState(false);
  const [showOther, setShowOther] = useState(false);

  return (
    <PrimeReactProvider>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 40 }}>
        <Button label="Open Pgadmin" onClick={() => setShowPgadmin(true)} style={{ width: 180 }} />
        <Button label="Open Redis" onClick={() => setShowOther(true)} style={{ width: 180 }} />
      </div>
      <Dialog header="PgAdmin" visible={showPgadmin} style={{ width: 'auto' }} onHide={() => setShowPgadmin(false)} draggable={false} resizable={false} modal>
        <Pgadmin />
      </Dialog>
      <Dialog header="Redis" visible={showOther} style={{ width: 'auto' }} onHide={() => setShowOther(false)} draggable={false} resizable={false} modal>
        <RedisStack />
      </Dialog>
    </PrimeReactProvider>
  )
}

export default App
