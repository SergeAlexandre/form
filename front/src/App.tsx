
import './App.css'
import { InputText } from 'primereact/inputtext';
import { InputSwitch } from 'primereact/inputswitch';
import { PrimeReactProvider } from 'primereact/api';
import {Card} from "primereact/card";

import "primereact/resources/themes/lara-light-cyan/theme.css";

function App() {

  return (
      <PrimeReactProvider>
          <Pgadmin/>
      </PrimeReactProvider>
  )
}


function Pgadmin() {
    return (
        <Card>
            <h1>Pgadmin</h1>
            <div>
                <span>Namespace:</span>
                <InputText/>
            </div>
            <div>
                <span>Create namespace:</span>
                <InputSwitch checked={false}/>
            </div>
        </Card>

    )
}

export default App
