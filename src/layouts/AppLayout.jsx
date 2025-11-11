
import { Outlet } from "react-router-dom";
import AppHeader from "../components/AppHeader"
import AppFooter from "../components/AppFooter";
import AppNavbar from "../components/AppNavbar";
const AppLayout = ( {products, carts}) => {
    return ( 
        <>
            <AppHeader/>
            <AppNavbar products ={products} carts = {carts}/>
            <Outlet/>
            <AppFooter/>
        </>
    );
}
 
export default AppLayout;