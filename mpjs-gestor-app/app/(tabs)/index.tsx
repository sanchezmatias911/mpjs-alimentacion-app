import { ModuloCard } from '@/components/ModuloCard';
import { useAlimentacion } from '@/context/AlimentacionContext';
import { styles } from '@/styles/home.style/home.style';
import { colors } from '@/theme/colors';
import {
  formatFechaLarga,
  formatHora,
  getLocalDateKeyFromISO,
  toLocalDateKey,
} from '@/utils/fecha';
import { calcularCaloriasRegistro, formatearKcal } from '@/utils/nutricion';
import { Href, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';

interface ModuloHome {
  id: string;
  icon: string;
  title: string;
  description: string;
  accentBg: string;
  route: Href;
}

/**
 * Agrega aquí nuevas secciones a futuro (ej. Agua, Rutinas, Gastos, Hábitos).
 */
const MODULOS_HOME: ModuloHome[] = [
  {
    id: 'comer',
    icon: '🍽️',
    title: 'Comer platos',
    description: 'Registra lo que comiste y suma calorías al día.',
    accentBg: colors.successSoft,
    route: '/(tabs)/comer',
  },
  {
    id: 'alimentacion',
    icon: '🥗',
    title: 'Alimentación',
    description: 'Administra alimentos, arma platos y revisa el historial.',
    accentBg: colors.primarySoft,
    route: '/(tabs)/alimentacion',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { platos, platosMap, alimentosMap, historial, cargando, error } = useAlimentacion();

  const [ahora, setAhora] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setAhora(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const fechaTexto = formatFechaLarga(ahora);
  const horaTexto = formatHora(ahora);
  const hoyKey = toLocalDateKey(ahora);

  const { comidasHoy, caloriasHoy } = useMemo(() => {
    const hoy = historial.filter(
      (reg) => (reg.fecha_local || getLocalDateKeyFromISO(reg.fecha_hora)) === hoyKey
    );
    const total = hoy.reduce(
      (sum, reg) => sum + calcularCaloriasRegistro(reg, platosMap, alimentosMap),
      0
    );
    return { comidasHoy: hoy, caloriasHoy: total };
  }, [historial, hoyKey, platosMap, alimentosMap]);

  if (cargando) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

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

      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Hero: Resumen total del día */}
      <View style={styles.heroCard}>
        <View style={styles.heroLabelRow}>
          <Text style={styles.heroLabel}>Has comido en total hoy</Text>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>🔥 Hoy</Text>
          </View>
        </View>

        <View style={styles.heroValueRow}>
          <Text style={styles.heroValue}>{formatearKcal(caloriasHoy)}</Text>
          <Text style={styles.heroUnit}>kcal</Text>
        </View>

        <View style={styles.heroDivider} />

        <View style={[styles.heroMetaRow, { gap: 10 }]}>
          <View style={styles.heroMetaItem}>
            <Text style={styles.heroMetaLabel}>Comidas hoy</Text>
            <Text style={styles.heroMetaValue}>{comidasHoy.length}</Text>
          </View>
          <View style={styles.heroMetaItem}>
            <Text style={styles.heroMetaLabel}>Platos guardados</Text>
            <Text style={styles.heroMetaValue}>{platos.length}</Text>
          </View>
        </View>
      </View>

      {/* Sección extensible de módulos */}
      <View style={styles.modulesSection}>
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionTitle}>Secciones</Text>
            <Text style={styles.sectionSubtitle}>
              Elige una acción para empezar
            </Text>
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
            <Text style={styles.futureModuleText}>
              + Más secciones próximamente
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
