import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductoItem({ producto, onEditar, onEliminar }) {
  return (
    <View style={styles.card}>
      <Text style={styles.nombre}>{producto.nombre}</Text>
      <Text>Precio: ${producto.precio}</Text>
      <Text>Cantidad: {producto.cantidad}</Text>
      <Text>Descripción: {producto.descripcion}</Text>
      <Text>Categoría: {producto.categoria}</Text>
      <View style={styles.botones}>
        <TouchableOpacity style={styles.btnEditar} onPress={() => onEditar(producto)}>
          <Text style={styles.btnText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnEliminar} onPress={() => onEliminar(producto._id)}>
          <Text style={styles.btnText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 15, marginVertical: 8, borderRadius: 8, elevation: 2 },
  nombre: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  botones: { flexDirection: 'row', marginTop: 10, gap: 10 },
  btnEditar: { backgroundColor: '#4CAF50', padding: 8, borderRadius: 6, flex: 1, alignItems: 'center' },
  btnEliminar: { backgroundColor: '#f44336', padding: 8, borderRadius: 6, flex: 1, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' }
});