import { ErrorBanner, LoadingView, ModuloCard, ResumenDiarioCard } from '@/components';
import { MODULOS_HOME } from '@/config/homeModulos';
import { useHomeResumen } from '@/hooks';
import { homeStyles } from '@/styles';
import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const {
    fechaTexto,
    horaTexto,
    caloriasHoy,
    comidasHoyCount,
    platosGuardadosCount,
    cargando,
    error,
  } = useHomeResumen();

  if (cargando) return <LoadingView />;

  return (
    <ScrollView
      style={homeStyles.screen}
      contentContainerStyle={homeStyles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={homeStyles.header}>
        <Text style={homeStyles.greeting}>¡Hola, Matias!</Text>
        <Text style={homeStyles.subtitle}>
          {fechaTexto} • {horaTexto}
        </Text>
      </View>

      {error && <ErrorBanner message={error} />}

      <ResumenDiarioCard
        caloriasHoy={caloriasHoy}
        comidasHoyCount={comidasHoyCount}
        platosGuardadosCount={platosGuardadosCount}
      />

      <View style={homeStyles.modulesSection}>
        <View style={homeStyles.sectionHeaderRow}>
          <View>
            <Text style={homeStyles.sectionTitle}>Secciones</Text>
            <Text style={homeStyles.sectionSubtitle}>Elige una acción para empezar</Text>
          </View>
        </View>

        <View style={homeStyles.modulesGrid}>
          {MODULOS_HOME.map((modulo) => (
            <ModuloCard
              key={modulo.id}
              icon={modulo.icon}
              title={modulo.title}
              description={modulo.description}
              accentTone={modulo.accentTone}
              onPress={() => router.push(modulo.route)}
            />
          ))}

          <View style={homeStyles.futureModuleSlot}>
            <Text style={homeStyles.futureModuleText}>+ Más secciones próximamente</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
