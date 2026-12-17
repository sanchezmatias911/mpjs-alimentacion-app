import { View, Text} from 'react-native';
import { styles } from '../../src/styles/alimentacion.style/alimentacion.style';

export default function AlimentacionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Soy la pagina de alimentacion</Text>
    </View>
  );
}

