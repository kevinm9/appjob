import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ENDPOINT = "https://api.browse.ai/v2/robots/0198f229-9c18-70bb-ae9c-c804bde3d6fe/tasks?page=1&pageSize=1&sort=-createdAt,finishedAt";
const AUTH = "Bearer 98f56171-3c9f-438d-b7b3-d3034a97ede6:ed1f16e7-a0ef-43ff-9fea-9e0bc4fbc74e";
const POSTULAR_URL = "https://encuentraempleo.trabajo.gob.ec/socioEmpleo-war/paginas/procesos/busquedaOfertaPublica.jsf";

const VacantesScreen = () => {
  const [vacantes, setVacantes] = useState([]); // 👈 sin tipado
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVacantes = async () => {
      try {
        const res = await fetch(ENDPOINT, {
          method: 'GET',
          headers: {
            'authorization': AUTH,
            'Accept': 'application/json',
          },
        });
        const data = await res.json();
        const items = data?.result?.robotTasks?.items?.[0]?.capturedLists?.['Job Listings'] || [];
        setVacantes(items);
      } catch {
        setError('Error al cargar las vacantes');
      } finally {
        setLoading(false);
      }
    };
    fetchVacantes();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="work" size={32} color="#e53935" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{item['Organization Name']}</Text>
        <Text style={styles.vacantes}>
          Vacantes: <Text style={{ fontWeight: 'bold' }}>{item['Vacancies Info']?.replace(/\D/g, '') || '0'}</Text>
        </Text>
        <Text style={styles.email}>Email: {item['Contact Email']}</Text>
        <Text style={styles.phone}>Teléfono: {item['Contact Phone']}</Text>
        <TouchableOpacity style={styles.button} onPress={() => Linking.openURL(POSTULAR_URL)}>
          <Text style={styles.buttonText}>Postular</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#e53935" /><Text>Cargando vacantes...</Text></View>;
  }
  if (error) {
    return <View style={styles.center}><Text>{error}</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Vacantes Sector Público</Text>
      <FlatList
        data={vacantes}
        keyExtractor={(item, idx) => item.Position + '-' + idx}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    paddingTop: 40,
    paddingHorizontal: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#e53935',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  vacantes: {
    fontSize: 16,
    color: '#e53935',
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    color: '#555',
    marginBottom: 2,
  },
  phone: {
    fontSize: 15,
    color: '#555',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#e53935',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default VacantesScreen;
