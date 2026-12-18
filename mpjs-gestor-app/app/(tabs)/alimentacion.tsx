import { styles } from '../../src/styles/alimentacion.style/alimentacion.style';

import { useAlimentacion } from '@/context/AlimentacionContext';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Seccion = 'alimentos' | 'platos' | 'historial';

export default function AlimentacionScreen() {
  const [seccion, setSeccion] = useState<Seccion>('alimentos');
  const {
    alimentos,
    platos,
    historial,
    agregarAlimento,
    editarAlimento,
    eliminarAlimento,
    agregarPlato,
    editarPlato,
    eliminarPlato,
  } = useAlimentacion();

  // Estado local para Alimentos
  const [nombreAlimento, setNombreAlimento] = useState('');
  const [editandoAlimentoId, setEditandoAlimentoId] = useState<number | null>(null);

  // Estado local para Platos
  const [nombrePlato, setNombrePlato] = useState('');
  const [alimentosSeleccionados, setAlimentosSeleccionados] = useState<number[]>([]);
  const [editandoPlatoId, setEditandoPlatoId] = useState<number | null>(null);

  const guardarAlimento = () => {
    if (!nombreAlimento.trim()) return;
    if (editandoAlimentoId !== null) {
      editarAlimento(editandoAlimentoId, nombreAlimento.trim());
      setEditandoAlimentoId(null);
    } else {
      agregarAlimento(nombreAlimento.trim());
    }
    setNombreAlimento('');
  };

  const toggleAlimentoEnPlato = (id: number) => {
    setAlimentosSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const guardarPlato = () => {
    if (!nombrePlato.trim()) return;
    if (editandoPlatoId !== null) {
      editarPlato(editandoPlatoId, nombrePlato.trim(), alimentosSeleccionados);
      setEditandoPlatoId(null);
    } else {
      agregarPlato(nombrePlato.trim(), alimentosSeleccionados);
    }
    setNombrePlato('');
    setAlimentosSeleccionados([]);
  };

  const formatearFecha = (iso: string) => {
    return new Date(iso).toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.container}>
      {/* Selector de 3 secciones */}
      <View style={styles.segmentContainer}>
        {(['alimentos', 'platos', 'historial'] as Seccion[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.segmentButton, seccion === tab && styles.segmentActive]}
            onPress={() => setSeccion(tab)}
          >
            <Text style={[styles.segmentText, seccion === tab && styles.segmentTextActive]}>
              {tab === 'alimentos' ? 'Alimentos' : tab === 'platos' ? 'Platos' : 'Historial'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* SECCIÓN 1: ALIMENTOS */}
        {seccion === 'alimentos' && (
          <View>
            <View style={styles.row}>
              <TextInput
                style={styles.input}
                placeholder="Nuevo alimento..."
                value={nombreAlimento}
                onChangeText={setNombreAlimento}
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={guardarAlimento}>
                <Text style={styles.primaryBtnText}>
                  {editandoAlimentoId !== null ? 'Guardar' : 'Agregar'}
                </Text>
              </TouchableOpacity>
            </View>

            {alimentos.length === 0 ? (
              <Text style={styles.emptyText}>No hay cajas de alimentos cargadas todavía.</Text>
            ) : (
              alimentos.map((item) => (
                <View key={item.id} style={styles.card}>
                  <Text style={styles.cardTitle}>{item.nombre}</Text>
                  <View style={styles.cardActions}>
                    <TouchableOpacity
                      onPress={() => {
                        setEditandoAlimentoId(item.id);
                        setNombreAlimento(item.nombre);
                      }}
                    >
                      <Text style={styles.editText}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        Alert.alert('Eliminar', `¿Eliminar "${item.nombre}"?`, [
                          { text: 'Cancelar', style: 'cancel' },
                          { text: 'Eliminar', style: 'destructive', onPress: () => eliminarAlimento(item.id) },
                        ])
                      }
                    >
                      <Text style={styles.deleteText}>Eliminar</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
        )}

        {/* SECCIÓN 2: PLATOS */}
        {seccion === 'platos' && (
          <View>
            <View style={styles.row}>
              <TextInput
                style={styles.input}
                placeholder="Nombre del plato..."
                value={nombrePlato}
                onChangeText={setNombrePlato}
              />
              <TouchableOpacity style={styles.primaryBtn} onPress={guardarPlato}>
                <Text style={styles.primaryBtnText}>
                  {editandoPlatoId !== null ? 'Guardar' : 'Crear'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.subLabel}>Selecciona los alimentos del plato:</Text>
            <View style={styles.chipsContainer}>
              {alimentos.length === 0 ? (
                <Text style={styles.emptyText}>Primero agrega alimentos en la sección 1.</Text>
              ) : (
                alimentos.map((a) => {
                  const selected = alimentosSeleccionados.includes(a.id);
                  return (
                    <TouchableOpacity
                      key={a.id}
                      style={[styles.chip, selected && styles.chipSelected]}
                      onPress={() => toggleAlimentoEnPlato(a.id)}
                    >
                      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                        {a.nombre}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>

            {platos.length === 0 ? (
              <Text style={styles.emptyText}>Aún no creaste platos.</Text>
            ) : (
              platos.map((plato) => {
                const nombresAlimentos = plato.alimentosIds
                  .map((id) => alimentos.find((a) => a.id === id)?.nombre)
                  .filter(Boolean)
                  .join(', ');

                return (
                  <View key={plato.id} style={styles.card}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.cardTitle}>{plato.nombre}</Text>
                      <Text style={styles.cardSubtitle}>
                        {nombresAlimentos || 'Sin alimentos asignados'}
                      </Text>
                    </View>
                    <View style={styles.cardActions}>
                      <TouchableOpacity
                        onPress={() => {
                          setEditandoPlatoId(plato.id);
                          setNombrePlato(plato.nombre);
                          setAlimentosSeleccionados(plato.alimentosIds);
                        }}
                      >
                        <Text style={styles.editText}>Editar</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => eliminarPlato(plato.id)}>
                        <Text style={styles.deleteText}>Eliminar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })
            )}
          </View>
        )}

        {/* SECCIÓN 3: HISTORIAL */}
        {seccion === 'historial' && (
          <View>
            {historial.length === 0 ? (
              <Text style={styles.emptyText}>
                Todavía no registraste comidas. Hazlo desde la tab de Usuario.
              </Text>
            ) : (
              historial.map((reg) => (
                <View key={reg.id} style={styles.card}>
                  <View>
                    <Text style={styles.cardTitle}>{reg.plato_nombre}</Text>
                    <Text style={styles.cardSubtitle}>{formatearFecha(reg.fecha_hora)}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

