import React from "react";
import { useParams } from "react-router-dom";
import { projets_bd } from "../data/Projet_bd";

const Detail = () => {
  const { id } = useParams();

  const le_projet = projets_bd.find((projet) => projet.id == id);

  if (!le_projet) {
    return <p>Projet introuvable</p>;
  }

  const hasGithub = Boolean(le_projet.github);
  const hasSite = Boolean(le_projet.site);

  return (
    <div className="detail">
      <h1 className="title">Detail du projet</h1>

      <div className="box_detail">
        <div className="image_container">
          <img src={le_projet.image} alt={le_projet.nom} />
        </div>

        <div className="info_container">
          <h2>{le_projet.nom}</h2>

          <p className="desc">
            {le_projet.description ||
              "Projet moderne developpe avec les meilleures pratiques."}
          </p>

          <div className="links">
            <a
              href={hasGithub ? le_projet.github : "#"}
              target={hasGithub ? "_blank" : undefined}
              rel={hasGithub ? "noreferrer" : undefined}
              className={hasGithub ? "" : "is-disabled"}
              aria-disabled={!hasGithub}
              onClick={(e) => {
                if (!hasGithub) e.preventDefault();
              }}
            >
              GitHub
            </a>
            <a
              href={hasSite ? le_projet.site : "#"}
              target={hasSite ? "_blank" : undefined}
              rel={hasSite ? "noreferrer" : undefined}
              className={hasSite ? "" : "is-disabled"}
              aria-disabled={!hasSite}
              onClick={(e) => {
                if (!hasSite) e.preventDefault();
              }}
            >
              Voir le site
            </a>
          </div>

          <div className="techno">
            <strong>Technologies :</strong>
            <p>{le_projet.techno}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
