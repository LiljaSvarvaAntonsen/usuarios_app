import React from 'react';

function LoadButton({ onClick }) {
  return (
    <button className="load-button" onClick={onClick}>
      mostrar usuarios
    </button>
  );
}

export default LoadButton;