import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { obtenerProductos, eliminarProducto } from '../api/productosApi';
import ProductoItem from '../components/ProductoItem';

export default function ListaProductosScreen({ navigation }) {
  const [productos, setProductos] = useState([]);

  const cargarProductos = async () => {
    try {
      const data = await obtenerProductos();
      setProductos(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar los productos');
    }
  };

  useFocusEffect(useCallback(() => { cargarProductos(); }, []));

  const handleEliminar = (id) => {
    Alert.alert('Confirmar', '¿Eliminar este producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: async () => {
        await eliminarProducto(id);
        cargarProductos();
      }}
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ProductoItem
            producto={item}
            onEditar={(p) => navigation.navigate('Formulario', { producto: p })}
            onEliminar={handleEliminar}
          />
        )}
        ListEmptyComponent={<Text style={styles.vacio}>No hay productos aún</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Formulario', {})}>
        <Text style={styles.fabText}>+ Agregar producto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  vacio: { textAlign: 'center', marginTop: 40, color: '#999' },
  fab: { backgroundColor: '#2196F3', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  fabText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});