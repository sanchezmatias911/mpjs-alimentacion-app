import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {styles} from '../../src/styles/home.style/home.style';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>¡Hola Matias!</Text>
      <Text style={styles.subtitle}>Hoy es Lunes, quiero que tengas un hermoso día.</Text>

      <TouchableOpacity
        style={styles.button}
       // onPress={() => router.push('/(tabs)/nueva')}
      >
        <Text style={styles.buttonText}>+ Agregar nueva tarea</Text>
      </TouchableOpacity>
    </View>
  );
}

