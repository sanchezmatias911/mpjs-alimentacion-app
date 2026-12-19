import { ErrorBanner, LoadingView, ModuloCard, ResumenDiarioCard } from '@/components';
import { MODULOS_HOME } from '@/config/homeModulos';
import { useHomeResumen } from '@/hooks';
import { styles } from '@/styles/home.style/home.style';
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
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>¡Hola, Matias!</Text>
        <Text style={styles.subtitle}>
          {fechaTexto} • {horaTexto}
        </Text>
      </View>

      {error && <ErrorBanner message={error} />}

      <ResumenDiarioCard
        caloriasHoy={caloriasHoy}
        comidasHoyCount={comidasHoyCount}
        platosGuardadosCount={platosGuardadosCount}
      />

      <View style={styles.modulesSection}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionTitle}>Secciones</Text>
            <Text style={styles.sectionSubtitle}>Elige una acción para empezar</Text>
          </View>
        </View>

        <View style={styles.modulesGrid}>
          {MODULOS_HOME.map((modulo) => (
            <ModuloCard
              key={modulo.id}
              icon={modulo.icon}
              title={modulo.title}
              description={modulo.description}
              accentBg={modulo.accentBg}
              onPress={() => router.push(modulo.route)}
            />
          ))}

          <View style={styles.futureModuleSlot}>
            <Text style={styles.futureModuleText}>+ Más secciones próximamente</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
