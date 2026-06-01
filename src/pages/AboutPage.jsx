import React from 'react';
import SkillBadge from '../components/SkillBadge';

const AboutPage = () => {
  const experiencia = [
    {
      id: 1,
      puesto: 'Soporte Técnico',
      detalle: 'Atención a usuarios, configuración de entornos y resolución de problemas con enfoque en calidad.',
    },
    {
      id: 2,
      puesto: 'Análisis de Incidentes',
      detalle: 'Investigación de fallas, gestión de tickets y documentación de soluciones para equipos técnicos.',
    },
    {
      id: 3,
      puesto: 'Atención de incidencias de billetera digital',
      detalle: 'Soporte en transacciones, validación de procesos y seguimiento de casos prioritarios.',
    },
    {
      id: 4,
      puesto: 'Seguimiento de APIs REST',
      detalle: 'Control de integraciones, pruebas de servicios y coordinación con desarrolladores backend.',
    },
  ];

  const educacion = [
    {
      id: 1,
      titulo: 'Analista en Sistemas de Computación',
      institucion: 'Instituto Cervantes',
      periodo: '2023 - en progreso',
    },
  ];

  const habilidades = ['HTML', 'CSS', 'JavaScript', 'React', 'SQL Server', 'C#', 'Testing Manual', 'Scrum', 'Git'];

  return (
    <div>
      <section className="mb-5 bg-white shadow-sm rounded-4 p-4">
        <h2 className="h4 mb-3">Sobre mí</h2>
        <p className="text-muted">
          Soy una Analista en Sistemas de Computación orientada a resultados, con experiencia en soporte técnico,
          análisis de incidentes y gestión de equipos. Mi perfil combina habilidades técnicas con responsabilidad,
          comunicación efectiva y compromiso con el aprendizaje continuo.
        </p>
      </section>

      <section className="mb-5">
        <h2 className="h4 mb-4">Experiencia</h2>
        <div className="row g-4">
          {experiencia.map((item) => (
            <div className="col-md-6" key={item.id}>
              <div className="card border-0 shadow-sm h-100 p-4">
                <h3 className="h6">{item.puesto}</h3>
                <p className="text-muted mb-0">{item.detalle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5 bg-white shadow-sm rounded-4 p-4">
        <h2 className="h4 mb-4">Educación</h2>
        {educacion.map((item) => (
          <div key={item.id} className="mb-3">
            <h3 className="h6 mb-1">{item.titulo}</h3>
            <p className="mb-1 text-muted">{item.institucion}</p>
            <small className="text-secondary">{item.periodo}</small>
          </div>
        ))}
      </section>

      <section className="mb-5 bg-white shadow-sm rounded-4 p-4">
        <h2 className="h4 mb-4">Habilidades</h2>
        <div>
          {habilidades.map((skill) => (
            <SkillBadge key={skill} nombre={skill} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;