import { NavLink } from "react-router-dom";

const Navbar = () => {
   return (
      <>
         <nav className="navbar">
            <h1>LOGO</h1>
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
