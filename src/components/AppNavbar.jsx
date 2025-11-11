import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const AppNavbar = ({ products,carts}) => {
    return ( 
        <div className="d-flex justify-content-center gap-2">
           <Link to = {"home"}>
           <Button variant="outline-primary">Home</Button>
           </Link>
           <Link to = {"calculator"}>
           <Button variant="outline-primary">Calculator</Button>
           </Link>
           <Link to = {"animation"}>
           <Button variant="outline-primary">Animation</Button>
           </Link>
           <Link to = {"components"}>
           <Button variant="outline-primary">Components</Button>
           </Link>
           <Link to = {"todos"}>
           <Button variant="outline-primary">Todos</Button>
           </Link>
           <Link to = {"products"}>
           <Button variant="outline-primary">Products ({products.length})</Button>
           </Link>
           <Link to = {"carts"}>
           <Button variant="outline-primary">Carts({carts.length})</Button>
           </Link>
           
        </div>
     );
}
 
export default AppNavbar;