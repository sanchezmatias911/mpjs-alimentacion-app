import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { PlatoAlimentoInput } from '@/types/databaseTypes/alimentacion.types';
import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export const PlatosSection = () => {
  const { alimentos, platos, agregarPlato, editarPlato, eliminarPlato } = useAlimentacion();

  const [nombrePlato, setNombrePlato] = useState('');
  const [alimentosSeleccionados, setAlimentosSeleccionados] = useState<PlatoAlimentoInput[]>([]);
  const [editandoPlatoId, setEditandoPlatoId] = useState<number | null>(null);

  const toggleAlimentoEnPlato = (alimentoId: number) => {
    setAlimentosSeleccionados((prev) => {
      const existe = prev.some((item) => item.alimentoId === alimentoId);
      if (existe) {
        return prev.filter((item) => item.alimentoId !== alimentoId);
      }
      return [...prev, { alimentoId, cantidad: 1 }];
    });
  };

  const cambiarCantidad = (alimentoId: number, texto: string) => {
    const valor = Number(texto);
    setAlimentosSeleccionados((prev) =>
      prev.map((item) =>
        item.alimentoId === alimentoId
          ? { ...item, cantidad: isNaN(valor) ? 0 : valor }
          : item
      )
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

  return (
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
            const selected = alimentosSeleccionados.some((item) => item.alimentoId === a.id);
            return (
              <TouchableOpacity
                key={a.id}
                style={[styles.chip, selected && styles.chipSelected]}
                onPress={() => toggleAlimentoEnPlato(a.id)}
              >
                <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                  {a.nombre} ({a.calorias} kcal)
                </Text>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      {/* Inputs de cantidad para cada alimento seleccionado */}
      {alimentosSeleccionados.length > 0 && (
        <View style={{ gap: 8, marginBottom: 16 }}>
          {alimentosSeleccionados.map((item) => {
            const info = alimentos.find((a) => a.id === item.alimentoId);
            if (!info) return null;
            return (
              <View
                key={item.alimentoId}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <Text style={[styles.cardSubtitle, { flex: 1 }]}>
                  {info.nombre} ({info.calorias * item.cantidad} kcal)
                </Text>
                <TextInput
                  style={[styles.input, { width: 80, textAlign: 'center' }]}
                  keyboardType="numeric"
                  placeholder="Cant."
                  value={item.cantidad.toString()}
                  onChangeText={(texto) => cambiarCantidad(item.alimentoId, texto)}
                />
              </View>
            );
          })}
        </View>
      )}

      {platos.length === 0 ? (
        <Text style={styles.emptyText}>Aún no creaste platos.</Text>
      ) : (
        platos.map((plato) => {
          const detalleAlimentos = plato.alimentos
            .map((item) => {
              const alimento = alimentos.find((a) => a.id === item.alimentoId);
              return alimento ? { alimento, cantidad: item.cantidad } : null;
            })
            .filter((x) => x !== null);

          const textoAlimentos = detalleAlimentos
            .map((x) => `${x.cantidad}x ${x.alimento.nombre}`)
            .join(', ');

          const totalCalorias = detalleAlimentos.reduce(
            (sum, x) => sum + (x.alimento.calorias ?? 0) * x.cantidad,
            0
          );

          // Sumar macro y micronutrientes multiplicando por la cantidad
          const resumen = new Map<
            number,
            { nombre: string; tipo: 'macro' | 'micro'; total: number }
          >();

          for (const { alimento, cantidad } of detalleAlimentos) {
            for (const n of alimento.nutrientes ?? []) {
              const aporte = n.gramos * cantidad;
              const actual = resumen.get(n.nutrienteId);
              if (actual) {
                actual.total += aporte;
              } else {
                resumen.set(n.nutrienteId, {
                  nombre: n.nombre,
                  tipo: n.tipo,
                  total: aporte,
                });
              }
            }
          }

          const listaNutrientes = Array.from(resumen.values());
          const macrosPlato = listaNutrientes.filter((n) => n.tipo === 'macro');
          const microsPlato = listaNutrientes.filter((n) => n.tipo === 'micro');

          return (
            <View key={plato.id} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{plato.nombre}</Text>
                <Text style={styles.cardSubtitle}>
                  {textoAlimentos || 'Sin alimentos asignados'}
                </Text>
                <Text style={styles.cardSubtitle}>🔥 Total: {totalCalorias} kcal</Text>
                {macrosPlato.length > 0 && (
                  <Text style={styles.cardSubtitle}>
                    Macros: {macrosPlato.map((n) => `${n.nombre} ${n.total.toFixed(1)}g`).join(', ')}
                  </Text>
                )}
                {microsPlato.length > 0 && (
                  <Text style={styles.cardSubtitle}>
                    Micros: {microsPlato.map((n) => `${n.nombre} ${n.total.toFixed(2)}g`).join(', ')}
                  </Text>
                )}
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity
                  onPress={() => {
                    setEditandoPlatoId(plato.id);
                    setNombrePlato(plato.nombre);
                    setAlimentosSeleccionados(plato.alimentos);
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
  );
};

export default PlatosSection;