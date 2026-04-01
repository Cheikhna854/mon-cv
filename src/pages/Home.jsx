import img from "../assets/WhatsApp Image 2026-02-10 at 09.14.49.jpeg";
import { PhoneCall } from "lucide-react";
import Experience from "./Experience";
const Home=()=>{
    return ( 
        <>
        <section id="accueil" className="home">
        <div className="flex">
           
            <div className="text">
                 <h1>Bonjour, je suis <br />
                 Cheikhna Cheikh <br /><span> Abass Mbaye </span> </h1>

                 <p>Je suis un développeur fullstack <br /> 
                 avec 2ans d'éxpérience. <br /> 
                 Contactez-moi si vous avez besoin de mes services.
                 </p>

                 <button >Contacter-moi<PhoneCall /></button>
            </div>

            <div className="flex1">
                <img src={img} alt="" className="flex2" />
            </div>
        </div>
        </section>
        <Experience />
        </>
     );
}
 
export default Home
