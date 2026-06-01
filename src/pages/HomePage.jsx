import React from 'react';
import { Link } from 'react-router-dom';
import SkillBadge from '../components/SkillBadge';
import profileImage from '../assets/Cami.jpeg';

const HomePage = () => {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'SQL Server', 'Git'];

  return (
    <div>
      <section className="row align-items-center gy-5 mb-5">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm bg-white p-4 h-100">
            <div className="d-flex align-items-center mb-4">
              <div className="avatar rounded-circle overflow-hidden shadow" style={{ width: '110px', height: '110px' }}>
                <img src={profileImage} alt="Foto de perfil de Camila" className="img-fluid" />
              </div>
              <div className="ms-4">
                <h1 className="h3 mb-1">Camila Galván</h1>
                <p className="text-muted mb-0">Analista en Sistemas de Computación</p>
              </div>
            </div>
            <p className="lead">
              Soy una profesional enfocada en soluciones técnicas y en acompañar a equipos a través de procesos
              de mejora con atención al detalle y comunicación efectiva.
            </p>
            <p>
              Trabajo con tecnologías modernas para construir experiencias digitales confiables, manteniendo siempre
              un perfil profesional orientado al usuario y al negocio.
            </p>
            <div className="mt-4">
              <Link className="btn btn-primary me-2" to="/contact">
                Contactar
              </Link>
              <Link className="btn btn-outline-primary" to="/projects">
                Ver proyectos
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm bg-white p-4 h-100">
            <h2 className="h5 mb-3">Skills destacadas</h2>
            <p className="text-muted">Herramientas y habilidades clave que utilizo para entregar soluciones eficientes.</p>
            <div>
              {skills.map((skill) => (
                <SkillBadge key={skill} nombre={skill} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white shadow-sm rounded-4 p-4">
        <h2 className="h4 mb-3">Perfil profesional</h2>
        <p>
          Mi objetivo es brindar soporte técnico de calidad, colaborar en equipos ágiles y desarrollar sistemas que mejoren
          los procesos de negocios en entornos digitales. Tengo experiencia en atención de incidencias, análisis de
          APIs y gestión de soluciones integrales.
        </p>
        <div className="row text-center mt-4">
          <div className="col-sm-6 mb-3">
            <h3 className="h5">Experiencia</h3>
            <p className="text-muted mb-0">Soporte Técnico y análisis de incidentes</p>
          </div>
          <div className="col-sm-6 mb-3">
            <h3 className="h5">Educación</h3>
            <p className="text-muted mb-0">Analista en Sistemas de Computación</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;