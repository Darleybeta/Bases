import React from "react";
import FilaProducto from "./FilaProducto";

const TablaInventario = ({ productos, actualizarStock, eliminarProducto }) => {
  return (
    <table border="1" cellPadding="8" cellSpacing="0">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Cantidad</th>
          <th>Mínimo requerido</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {productos.length > 0 ? (
          productos.map((p) => (
            <FilaProducto
              key={p.id}
              producto={p}
              actualizarStock={actualizarStock}
              eliminarProducto={eliminarProducto}
            />
          ))
        ) : (
          <tr>
            <td colSpan="5">No hay productos en el inventario</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default TablaInventario;
