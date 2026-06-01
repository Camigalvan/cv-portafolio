import React, { useReducer, useState, useRef, useEffect } from 'react';

const initialState = {
  nombre: '',
  email: '',
  mensaje: '',
};

const erroresIniciales = {
  nombre: '',
  email: '',
  mensaje: '',
};

const contactFormReducer = (state, action) => {
  switch (action.type) {
    case 'ACTUALIZAR_CAMPO':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

const validarCampo = (campo, valor) => {
  if (campo === 'nombre') {
    return valor.trim() ? '' : 'El nombre es obligatorio';
  }
  if (campo === 'email') {
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    return emailValido ? '' : 'El email no es válido';
  }
  if (campo === 'mensaje') {
    return valor.trim().length >= 10 ? '' : 'El mensaje debe tener al menos 10 caracteres';
  }
  return '';
};

const ContactPage = () => {
  const [formulario, dispatch] = useReducer(contactFormReducer, initialState);
  const [errores, setErrores] = useState(erroresIniciales);
  const [enviado, setEnviado] = useState(false);
  const nombreRef = useRef(null);

  useEffect(() => {
    nombreRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch({ type: 'ACTUALIZAR_CAMPO', field: name, value });

    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: validarCampo(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrores((prev) => ({ ...prev, [name]: validarCampo(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuevosErrores = {
      nombre: validarCampo('nombre', formulario.nombre),
      email: validarCampo('email', formulario.email),
      mensaje: validarCampo('mensaje', formulario.mensaje),
    };

    setErrores(nuevosErrores);

    if (Object.values(nuevosErrores).every((error) => !error)) {
      setEnviado(true);
      dispatch({ type: 'RESET' });
      setTimeout(() => setEnviado(false), 4000);
    }
  };

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    setErrores(erroresIniciales);
    setEnviado(false);
    nombreRef.current?.focus();
  };

  const claseInput = (campo) => {
    const error = errores[campo];
    const valor = formulario[campo];
    return `form-control ${error ? 'is-invalid' : valor ? 'is-valid' : ''}`;
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="bg-white shadow-sm rounded-4 p-4 mb-4">
          <h2 className="mb-3">Contacto</h2>
          <p className="text-muted">
            Completa el formulario y te responderé a la brevedad. Estoy disponible para nuevos proyectos,
            colaboraciones y entrevistas laborales.
          </p>
        </div>

        {enviado && <div className="alert alert-success">¡Mensaje enviado con éxito! Pronto me comunicaré contigo.</div>}

        <form onSubmit={handleSubmit} noValidate className="bg-white shadow-sm rounded-4 p-4">
          <div className="mb-3">
            <label className="form-label" htmlFor="nombre">
              Nombre
            </label>
            <input
              type="text"
              className={claseInput('nombre')}
              id="nombre"
              name="nombre"
              ref={nombreRef}
              value={formulario.nombre}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              className={claseInput('email')}
              id="email"
              name="email"
              value={formulario.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errores.email && <div className="invalid-feedback">{errores.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="mensaje">
              Mensaje
            </label>
            <textarea
              className={claseInput('mensaje')}
              id="mensaje"
              name="mensaje"
              rows="5"
              value={formulario.mensaje}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errores.mensaje && <div className="invalid-feedback">{errores.mensaje}</div>}
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button type="submit" className="btn btn-primary">
              Enviar mensaje
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
              Reiniciar formulario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;