import html from "../assets/techno/html.png";
import css from "../assets/techno/css.png";
import js from "../assets/techno/js.png";
import react from "../assets/techno/react.png";
import figma from "../assets/techno/figma.png";
import ps from "../assets/techno/photoshop.png";
import ai from "../assets/techno/illustrator.png";
import php from "../assets/techno/php.png";
import laravel from "../assets/techno/laravel.png";

import p4 from "../assets/projects/4.png";
import p5 from "../assets/projects/5.png";
import p6 from "../assets/projects/6.png";
import p7 from "../assets/projects/7.png";
import p8 from "../assets/projects/8.png";
import p9 from "../assets/projects/9.png";
import { NavLink } from "react-router-dom";

const Experience = () => {
  const skills = [
    { name: "HTML", logo: html },
    { name: "CSS", logo: css },
    { name: "JavaScript", logo: js },
    { name: "React", logo: react },
    { name: "Figma", logo: figma },
    { name: "Photoshop", logo: ps },
    { name: "Illustrator", logo: ai },
    { name: "PHP", logo: php },
    { name: "Laravel", logo: laravel },
  ];

  const projects = [
    { id: 4, title: "Landing page", image: p4 },
    { id: 5, title: "Application mobile", image: p5 },
    { id: 6, title: "Plateforme SaaS", image: p6 },
    { id: 7, title: "Portfolio personnel", image: p7 },
    { id: 8, title: "Site vitrine", image: p8 },
    { id: 9, title: "Blog moderne", image: p9 },
  ];

  return (
    <section id="projets" className="experience">
      <div className="section-title">
        <p>Mes Experience / competences</p>
        <h2>Projets</h2>
      </div>

      <div className="experience-grid">
        <div className="skills-panel">
          <h3>Technologies maitrisees</h3>
          <p>
            Voici les outils et les languages que je maitrise  pour creer des 
            application web et moderne.
          </p>
          <div className="skills">
            {skills.map((skill) => (
              <div key={skill.name} className="skill">
                {skill.logo ? (
                  <img src={skill.logo} alt={skill.name} />
                ) : (
                  <div className="skill-placeholder">
                    {skill.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="projects-panel">
          <h3>Mes projets</h3>
          <p>Presentation de mes relations et projets personnels.</p>
          <div className="projects">
            {projects.map((project) => (
              <NavLink to={`/projets/${project.id}`} key={project.id} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-info">
                  <h4>{project.title}</h4>
                  <span>UI/UX • Frontend • Backend</span>
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
};

export default Experience;
