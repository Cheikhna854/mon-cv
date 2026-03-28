import { NavLink } from "react-router-dom";
import img from "../assets/logo2.jpg";

const Navbar = () => {
   return (
      <>
         <nav className="navbar">
            <img src={img} alt="Logo" width={40} height={40} style={{ borderRadius: "50%" }} />
            <div className="Navlink">
               <ul>
                  <li><NavLink to="/">Accueil</NavLink></li>
                  <li><NavLink to="/apropos">A propos</NavLink></li>
                  <li><NavLink to="/projets">Mes projets</NavLink></li>
                  <li><NavLink to="/contact">Contact</NavLink></li>
               </ul>
            </div>
         </nav>
      </>

   )
}

export default Navbar;
