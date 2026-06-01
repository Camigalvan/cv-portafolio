import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="text-center py-5">
      <h2 className="display-6 mb-3">Página no encontrada</h2>
      <p className="text-muted mb-4">
        La ruta que buscas no existe. Regresa al inicio para continuar explorando el portafolio.
      </p>
      <Link className="btn btn-primary" to="/">
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFound;
