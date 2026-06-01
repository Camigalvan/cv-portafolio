import React from 'react';
import { useParams, Link } from 'react-router-dom';
import proyectosData from '../data/proyectos';
import SkillBadge from '../components/SkillBadge';

const ProjectDetail = () => {
  const { id } = useParams();
  const proyecto = proyectosData.find((item) => String(item.id) === id);

  if (!proyecto) {
    return (
      <div className="text-center py-5">
        <h2 className="display-6 mb-3">Proyecto no encontrado</h2>
        <p className="text-muted">Verifica el enlace o regresa a la lista de proyectos.</p>
        <Link className="btn btn-primary" to="/projects">
          Volver a proyectos
        </Link>
      </div>
    );
  }

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card border-0 shadow-sm overflow-hidden">
          <img src={proyecto.imagen} className="card-img-top" alt={proyecto.nombre} />
          <div className="card-body">
            <h2 className="h4">{proyecto.nombre}</h2>
            <p className="text-muted">{proyecto.descripcion}</p>
            <div className="mb-3">
              {proyecto.tecnologias.map((tech) => (
                <SkillBadge key={tech} nombre={tech} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-5">
        <div className="card border-0 shadow-sm p-4 h-100">
          <h3 className="h5 mb-3">Detalle del proyecto</h3>
          <ul className="list-group list-group-flush mb-4">
            <li className="list-group-item bg-transparent border-top-0 px-0 py-2">
              <strong>Nombre:</strong> {proyecto.nombre}
            </li>
            <li className="list-group-item bg-transparent px-0 py-2">
              <strong>Tecnologías:</strong> {proyecto.tecnologias.join(', ')}
            </li>
            <li className="list-group-item bg-transparent px-0 py-2">
              <strong>Tipo de proyecto:</strong> Portfolio profesional
            </li>
          </ul>
          <Link className="btn btn-outline-secondary" to="/projects">
            Volver a proyectos
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
