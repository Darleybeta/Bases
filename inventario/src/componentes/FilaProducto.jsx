import React from "react";

const FilaProducto = ({ producto, actualizarStock, eliminarProducto }) => {
  const estado =
    producto.stock <= producto.umbral
      ? "Stock bajo"
      : producto.stock <= producto.umbral + 5
      ? "En riesgo"
      : "OK";

  return (
    <tr>
      <td>{producto.nombre}</td>
      <td>{producto.stock}</td>
      <td>{producto.umbral}</td>
      <td>{estado}</td>
      <td>
        <button onClick={() => actualizarStock(producto.id, 1)}>+ Entrada</button>
        <button onClick={() => actualizarStock(producto.id, -1)}>- Salida</button>
        <button onClick={() => eliminarProducto(producto.id)}>🗑 Eliminar</button>
      </td>
    </tr>
  );
};

export default FilaProducto;
