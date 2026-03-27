import { StyleSheet, Text, View } from 'react-native';

export function CardPendencia() {
  return (
    <View style={styles.pendencia}>
      <Text>Pendências:</Text>
      <Text>Exercício da aula 2</Text>
      <Text>Exercício da aula 3</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pendencia: {
    alignItems: 'center',
    marginTop: 8,
  },
});