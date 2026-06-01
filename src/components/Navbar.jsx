import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';

const Navbar = ({ tema, toggleTema }) => {
  return (
    <nav className={`navbar navbar-expand-lg ${tema === 'dark' ? 'navbar-dark bg-dark' : 'navbar-light bg-white shadow-sm'}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Camila Galván
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                Sobre mí
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/projects">
                Proyectos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contacto
              </NavLink>
            </li>
          </ul>
          <button className={`btn btn-sm ${tema === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`} onClick={toggleTema}>
            {tema === 'light' ? 'Modo Oscuro' : 'Modo Claro'}
          </button>
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  tema: PropTypes.oneOf(['light', 'dark']).isRequired,
  toggleTema: PropTypes.func.isRequired,
};

export default Navbar;