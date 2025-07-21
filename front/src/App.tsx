
import './App.css'
import { PrimeReactProvider } from 'primereact/api';
import Pgadmin from "./components/Pgadmin.tsx"

function App() {

  return (
      <PrimeReactProvider>
          <Pgadmin/>
      </PrimeReactProvider>
  )
}


export default App
