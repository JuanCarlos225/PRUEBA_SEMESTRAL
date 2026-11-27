import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { buscarCodigoPostal } from '../services/api';

export default function Index() {
  const [cep, setCep] = useState('');
  const [datos, setDatos] = useState<any>(null);
  const [error, setError] = useState('');

  const buscar = async () => {
    setError('');
    setDatos(null);

    if (cep.length !== 8) {
      setError('Código postal no encontrado');
      return;
    }

    try {
      const res = await buscarCodigoPostal(cep);
      if (res.erro) {
        setError('Código postal no encontrado');
      } else {
        setDatos(res);
      }
    } catch {
      setError('Código postal no encontrado');
    }
  };

  return (
    <View style={styles.box}>
      <Text style={styles.titulo}>Buscar Código Postal</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={8}
        value={cep}
        onChangeText={(texto) => setCep(texto.replace(/\D/g, ''))}
      />

      <TouchableOpacity style={styles.boton} onPress={buscar}>
        <Text style={styles.texto}>Buscar código postal</Text>
      </TouchableOpacity>

      {error !== '' && <Text style={styles.texto}>{error}</Text>}

      {datos && (
        <View style={styles.datos}>
          <Text style={styles.texto}>Dirección: {datos.logradouro}</Text>
          <Text style={styles.texto}>Barrio: {datos.bairro}</Text>
          <Text style={styles.texto}>Ciudad: {datos.localidade}</Text>
          <Text style={styles.texto}>Estado (UF): {datos.uf}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 16, marginBottom: 15 },
  input: { borderWidth: 1, padding: 8, marginBottom: 15, fontSize: 14 },
  boton: { borderWidth: 1, padding: 8, alignItems: 'center' },
  texto: { fontSize: 14 },
  datos: { marginTop: 15 },
});