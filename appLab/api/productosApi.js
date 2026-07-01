import axios from 'axios';

const BASE_URL = 'http://192.168.137.1:3000/api/productos';

export const obtenerProductos = async () => {
  const respuesta = await axios.get(BASE_URL);
  return respuesta.data;
};

export const crearProducto = async (producto) => {
  const respuesta = await axios.post(BASE_URL, producto);
  return respuesta.data;
};

export const actualizarProducto = async (id, producto) => {
  const respuesta = await axios.put(`${BASE_URL}/${id}`, producto);
  return respuesta.data;
};

export const eliminarProducto = async (id) => {
  const respuesta = await axios.delete(`${BASE_URL}/${id}`);
  return respuesta.data;
};
