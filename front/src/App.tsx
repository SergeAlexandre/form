
import './App.css'
import { PrimeReactProvider } from 'primereact/api';
import Pgadmin from "./components/Pgadmin.tsx"
import RedisStack from "./components/Redis.tsx"
//import "primereact/resources/themes/lara-light-cyan/theme.css";

function App() {

  return (
      <PrimeReactProvider>
          <Pgadmin/>
          <RedisStack/>
      </PrimeReactProvider>
  )
}


export default App
