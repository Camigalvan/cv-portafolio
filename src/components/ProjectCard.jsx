import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import SkillBadge from './SkillBadge';

const ProjectCard = ({ proyecto }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img src={proyecto.imagen} className="card-img-top" alt={proyecto.nombre} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{proyecto.nombre}</h5>
        <p className="card-text flex-grow-1">{proyecto.descripcion}</p>
        <div className="mb-3">
          {proyecto.tecnologias.map((tech) => (
            <SkillBadge key={tech} nombre={tech} />
          ))}
        </div>
      </div>
      <div className="card-footer bg-transparent border-top-0">
        <Link className="btn btn-sm btn-outline-primary" to={`/projects/${proyecto.id}`}>
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  proyecto: PropTypes.shape({
    id: PropTypes.number.isRequired,
    nombre: PropTypes.string.isRequired,
    descripcion: PropTypes.string.isRequired,
    imagen: PropTypes.string,
    tecnologias: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default ProjectCard;