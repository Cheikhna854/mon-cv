import { NavLink } from "react-router-dom";
import img from "../assets/Gemini_Generated_Image_j2rnfwj2rnfwj2rn.png";
import { LetterText, Server, Megaphone } from "lucide-react";

const About = () => {

  const data = [
    {
      id: 1,
      title: "Développeur Frontend",
      description: "Je suis un développeur frontend avec une bonne expérience.",
      icone: <LetterText size={40} />,
    },
    {
      id: 2,
      title: "Développeur Backend",
      description: "Je maitrise les bases du développement backend pour créer des APIS robustes.",
      icone: <Server size={40} />,
    },
    {
      id: 3,
      title: "Marketing",
      description: "Stratégie digitale et publicité",
      icone: <Megaphone size={40} />,
    },
  ];

  return (
    <section id="apropos" className="about">
      <div className="section-title">
        <p>Presentation generale</p>
        <h2>A propos</h2>
      </div>

      <div className="about-grid">
        <div className="about-media">
          <img src={img} alt="Portrait" />
        </div>

        <div className="about-text">
          <h3>Cheikhna Cheikh Abass Mbaye</h3>
          <p>
            Etudiant en deuxieme annee de Licence 2, developpeur fullstack avec
            2 ans d'experience dans la creation d'applications web modernes.
          </p>
          <NavLink className="about-cta" to="/detail/4">
            Voir un projet
          </NavLink>
          <div className="cards">
            {data.map((item) => (
              <div key={item.id} className="card">
                <div className="card-icon">{item.icone}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default About;


