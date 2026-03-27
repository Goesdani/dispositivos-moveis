import { StyleSheet, Text, View } from 'react-native';

export function BoasVindas() {
  return (
    <View style={styles.boasvindas}>
      <Text>Aluno: Daniel Augusto Silva de Góes</Text>
      <Text>Curso: TSI</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  boasvindas: {
    alignItems: 'center',
    marginTop: 8,
  },
});