import { View, Text } from 'react-native';
import { styles } from '../../src/styles/tareas.style/tareas.style';

export default function TareasScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Soy la Lista de Tareas</Text>
    </View>
  );
}

