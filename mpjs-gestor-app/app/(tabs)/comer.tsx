import { ComerPlatoCard, ErrorBanner, LoadingView } from '@/components';
import { useComerPlato } from '@/hooks';
import { styles } from '@/styles/home.style/home.style';
import { calcularCaloriasPlato } from '@/utils/nutricion';
import { ScrollView, Text, View } from 'react-native';

export default function ComerScreen() {
  const { platos, alimentosMap, registrandoId, cargando, error, comerPlato } =
    useComerPlato();

  if (cargando) return <LoadingView />;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Comer plato</Text>
        <Text style={[styles.subtitle, { textTransform: 'none' }]}>
          Selecciona un plato para registrarlo en tu historial de hoy.
        </Text>
      </View>

      {error && <ErrorBanner message={error} />}

      {platos.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Todavía no hay platos creados. Ve a Alimentación para armar uno.
          </Text>
        </View>
      ) : (
        platos.map((plato) => (
          <ComerPlatoCard
            key={plato.id}
            plato={plato}
            calorias={calcularCaloriasPlato(plato, alimentosMap)}
            ocupado={registrandoId === plato.id}
            deshabilitado={registrandoId !== null}
            onComer={comerPlato}
          />
        ))
      )}
    </ScrollView>
  );
}
