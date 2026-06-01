import React from 'react';
import PropTypes from 'prop-types';

const SkillBadge = ({ nombre }) => {
  const colores = {
    HTML: 'bg-danger',
    CSS: 'bg-info',
    JavaScript: 'bg-warning text-dark',
    React: 'bg-primary',
    'SQL Server': 'bg-success',
    'C#': 'bg-secondary',
    'Testing Manual': 'bg-dark',
    Scrum: 'bg-secondary',
    Git: 'bg-info',
  };

  return (
    <span className={`badge ${colores[nombre] || 'bg-primary'} me-1 mb-1`}>{nombre}</span>
  );
};

SkillBadge.propTypes = {
  nombre: PropTypes.string.isRequired,
};

export default SkillBadge;