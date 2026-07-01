import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { crearProducto, actualizarProducto } from "../api/productosApi";

export default function FormularioProductoScreen({ navigation, route }) {
  const productoExistente = route.params?.producto;
  const [nombre, setNombre] = useState(productoExistente?.nombre || "");
  const [precio, setPrecio] = useState(
    productoExistente?.precio?.toString() || "",
  );
  const [descripcion, setDescripcion] = useState(
    productoExistente?.descripcion || "",
  );
  const [cantidad, setCantidad] = useState(
    productoExistente?.cantidad?.toString() || "",
  );
  const [categoria, setCategoria] = useState(
    productoExistente?.categoria || "",
  );

  const handleGuardar = async () => {
    if (!nombre || !precio || !cantidad) {
      Alert.alert("Error", "Nombre, precio y cantidad son obligatorios");
      return;
    }
    const datos = {
      nombre,descripcion,
      precio: parseFloat(precio),
      cantidad: parseInt(cantidad),
      categoria,
    };
    try {
      if (productoExistente) {
        await actualizarProducto(productoExistente._id, datos);
      } else {
        await crearProducto(datos);
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar el producto");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
        placeholder="Nombre del producto"
      />
      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={styles.input}
        value={descripcion}
        onChangeText={setDescripcion}
        placeholder="Descripción del producto"
      />
      <Text style={styles.label}>Precio</Text>
      <TextInput
        style={styles.input}
        value={precio}
        onChangeText={setPrecio}
        keyboardType="decimal-pad"
        placeholder="0.00"
      />
      <Text style={styles.label}>Cantidad</Text>
      <TextInput
        style={styles.input}
        value={cantidad}
        onChangeText={setCantidad}
        keyboardType="number-pad"
        placeholder="0"
      />
      <Text style={styles.label}>Categoría</Text>
      <TextInput
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
        placeholder="general"
      />
      <TouchableOpacity style={styles.btn} onPress={handleGuardar}>
        <Text style={styles.btnText}>
          {productoExistente ? "Actualizar" : "Crear producto"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontWeight: "bold", marginBottom: 4, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
  },
  btn: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
