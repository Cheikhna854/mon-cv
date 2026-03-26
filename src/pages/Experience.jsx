import html from "../assets/techno/html.png";
import css from "../assets/techno/css.png";
import js from "../assets/techno/js.png";
import react from "../assets/techno/react.png";
import node from "../assets/techno/node-js.png";
import tailwind from "../assets/techno/tailwind.png";
import ts from "../assets/techno/typescript.svg";

import p1 from "../assets/projects/1.png";
import p2 from "../assets/projects/2.png";
import p3 from "../assets/projects/3.png";
import p4 from "../assets/projects/4.png";
import p5 from "../assets/projects/5.png";
import p6 from "../assets/projects/6.png";

const Experience = () => {
  const skills = [
    { name: "HTML", logo: html },
    { name: "CSS", logo: css },
    { name: "JavaScript", logo: js },
    { name: "React", logo: react },
    { name: "Node.js", logo: node },
    { name: "Tailwind", logo: tailwind },
    { name: "TypeScript", logo: ts },
    { name: "Figma", logo: null },
    { name: "Photoshop", logo: null },
    { name: "Illustrator", logo: null },
  ];

  const projects = [
    { id: 1, title: "Projet moderne", image: p1 },
    { id: 2, title: "Interface e-commerce", image: p2 },
    { id: 3, title: "Dashboard analytique", image: p3 },
    { id: 4, title: "Landing page", image: p4 },
    { id: 5, title: "Application mobile", image: p5 },
    { id: 6, title: "Plateforme SaaS", image: p6 },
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
              <article key={project.id} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-info">
                  <h4>{project.title}</h4>
                  <span>UI/UX • Frontend • Backend</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
