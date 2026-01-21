// frontend/src/components/Navbar.tsx

import React from 'react';
import { Link } from 'react-router-dom'; // Importante para navegação sem recarregar a página

// Estilos simples para a barra de navegação
const navStyle: React.CSSProperties = {
  backgroundColor: '#333',
  padding: '1rem',
  display: 'flex',
  gap: '1rem',
};

const linkStyle: React.CSSProperties = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1.1rem',
};

const Navbar = () => {
  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>
        Home
      </Link>
      <Link to="/projetos" style={linkStyle}>
        Projetos
      </Link>
      <Link to="/admin/criar-projeto" style={linkStyle}>
        + Novo Projeto (Admin)
      </Link>
    </nav>
  );
};

export default Navbar;