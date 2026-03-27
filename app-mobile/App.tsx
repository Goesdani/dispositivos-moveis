import { StyleSheet, View } from 'react-native';
import { BoasVindas } from './src/components/BoasVindas';
import { Rodape } from './src/components/Rodape';
import { CardProximaAula } from './src/components/CardProximaAula';
import { CardPendencia } from './src/components/CardPendencia';

export default function App() {
  return (
   <View style={styles.container}>
  
  <View style={styles.cardBox}>
    <CardProximaAula/>
  </View>

  <BoasVindas/>

  <View style={styles.cardBox}>
    <CardPendencia/>
  </View>

  <Rodape/>

</View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBox: {
    backgroundColor: '#d47f0eff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  }
});
