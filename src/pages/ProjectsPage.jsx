import React, { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import proyectosData from '../data/proyectos';

const ProjectsPage = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarProyectos = async () => {
      setCargando(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 600));
        setProyectos(proyectosData);
        setError(null);
      } catch (err) {
        setError('No se pudieron cargar los proyectos.');
      } finally {
        setCargando(false);
      }
    };

    cargarProyectos();
  }, []);

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Cargando proyectos...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      <h2 className="mb-4">Mis Proyectos</h2>

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 mb-5">
        {proyectos.map((proyecto) => (
          <div className="col" key={proyecto.id}>
            <ProjectCard proyecto={proyecto} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;