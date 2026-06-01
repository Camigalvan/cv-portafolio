import imagen1 from '../assets/imagen1.jpeg';
import imagen2 from '../assets/imagen2.jpeg';
import imagen3 from '../assets/imagen3.jpeg';

const proyectos = [
  {
    id: 1,
    nombre: 'Sistema de Gestión de Personas',
    descripcion: 'Sistema web para la gestión de personas que permite administrar información, realizar altas, bajas y modificaciones de registros de manera eficiente.',
    imagen: imagen1,
    tecnologias: ['React', 'JavaScript', 'Bootstrap', 'SQL Server'],
  },
  {
    id: 2,
    nombre: 'Sistema de Reservas Deportivas',
    descripcion: 'Sitio web de reservas para canchas deportivas que permite gestionar horarios, clientes y disponibilidad en tiempo real.',
    imagen: imagen2,
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 3,
    nombre: 'Residencia Argüello',
    descripcion: 'Portal de gestión administrativa que permite registrar, realizar el seguimiento, generar alertas y gestionar la información de niños, niñas y adolescentes (NNyA) alojados en un centro residencial.',
    imagen: imagen3,
    tecnologias: ['React', 'C#', 'SQL Server'],
  },
  {
    id: 4,
    nombre: 'Adobe Hotel Fiambalá',
    descripcion: 'Sitio web para un hotel que permite visualizar habitaciones, consultar servicios, recorrer una galería de imágenes y acceder a información sobre ubicación y contacto.',
    imagen: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
];

export default proyectos;
