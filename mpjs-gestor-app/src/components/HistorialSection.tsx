import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/alimentacion.style/alimentacion.style';
import { Text, View } from 'react-native';

export const HistorialSection = () => {
  const { historial } = useAlimentacion();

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
  );
};

export default HistorialSection;