import { StyleSheet, Text, View } from 'react-native';

export function Rodape() {
  return (
    <View style={styles.rodape}>
      <Text>Curso TSI • 5 Periodo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  rodape: {
    alignItems: 'center',
    marginTop: 8,
  },
});