
import Navbar from './../composant/Navbar';
import Footer from './../composant/Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return ( 
        <>
        
        <div>
            <Navbar/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </div>
        
        </>
     );
}
 
export default Layout;