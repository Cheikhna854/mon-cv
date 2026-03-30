import { useState } from "react";
import { NavLink } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import img from "../assets/logo2.jpg";


const Navbar = () => {
   const [openMenu, setOpenMenu] = useState(false);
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
            <button
               className="burger"
               type="button"
               aria-label="Ouvrir le menu"
               onClick={() => setOpenMenu(!openMenu)}
            >
               <IoMenu size={28} />
            </button>
         </nav>
         {openMenu && (
            <div className="nav-mobile">
               <ul>
                  <li><NavLink to="/" onClick={() => setOpenMenu(false)}>Accueil</NavLink></li>
                  <li><NavLink to="/apropos" onClick={() => setOpenMenu(false)}>A propos</NavLink></li>
                  <li><NavLink to="/projets" onClick={() => setOpenMenu(false)}>Mes projets</NavLink></li>
                  <li><NavLink to="/contact" onClick={() => setOpenMenu(false)}>Contact</NavLink></li>
               </ul>
            </div>
         )}
      </>

   )
}

export default Navbar;
