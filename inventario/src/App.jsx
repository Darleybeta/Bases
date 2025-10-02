import { BrowserRouter,Route,Routes } from "react-router-dom";
import Inicio from "./paginas/inicio";
import Inventario from "./componentes/inventario";
import Reportes from "./componentes/reportes";
import Pedidos from "./componentes/Pedido";
const App =()=>(
    <BrowserRouter>
        <Routes>
            <Route exact path="/" element={<Inicio/>}/>
            <Route exact path="/Inventario" element={<Inventario/>}/>
            <Route exact path="/Reportes" element={<Reportes/>}/>
            <Route exact path="/Pedidos" element={<Pedidos/>}/>
        </Routes>
    </BrowserRouter>
)
export default App
