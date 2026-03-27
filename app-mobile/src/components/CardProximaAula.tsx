import { StyleSheet, Text, View } from 'react-native';

export function CardProximaAula() {
  return (
    <View style={styles.aula}>
        <Text>Próximas Aulas:Desenvolvimento Mobile</Text>
        <Text>Descrição:Sexta-Feira </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  aula: {
    alignItems: 'center',
    marginTop: 8,
  },
});