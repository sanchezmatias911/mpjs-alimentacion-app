import { ComerPlatoCard, ErrorBanner, LoadingView } from '@/components';
import { useComerPlato } from '@/hooks';
import { homeStyles } from '@/styles';
import { calcularCaloriasPlato } from '@/utils/nutricion';
import { ScrollView, Text, View } from 'react-native';

export default function ComerScreen() {
  const { platos, alimentosMap, registrandoId, cargando, error, comerPlato } =
    useComerPlato();

  if (cargando) return <LoadingView />;

  return (
    <ScrollView
      style={homeStyles.screen}
      contentContainerStyle={homeStyles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={homeStyles.header}>
        <Text style={homeStyles.greeting}>Comer plato</Text>
        <Text style={homeStyles.subtitlePlain}>
          Selecciona un plato para registrarlo en tu historial de hoy.
        </Text>
      </View>

      {error && <ErrorBanner message={error} />}

      {platos.length === 0 ? (
        <View style={homeStyles.emptyCard}>
          <Text style={homeStyles.emptyText}>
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
