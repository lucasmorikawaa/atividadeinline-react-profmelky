import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉Bem vindo a aula!🎉</Text>
      <Text style={[styles.cardGeral, styles.card1]}>
        📝Vamos aprender react native
      </Text>
      <Text style={[styles.cardGeral, styles.card2]}>🚀Inline styles são faceis de aprender</Text>
      <Text style={[styles.cardGeral, styles.card3]}>
        🌈Alterar cores e tamanhos é divertido
      </Text>
      <Text style={[styles.cardGeral, styles.card4]}>
        ⭐Desafio: Tente recriar esse layout
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#147BD1",
    alignItems: "center",
    justifyContent: "center",
  },

  cardGeral: {
    fontSize: 18,
    marginBottom: 20,
    borderWidth: 3,
    borderRadius: 8,
    paddingVertical: 10,
  },

  title: {
    color: "#FA644C",
    fontSize: 22,
    marginBottom: 15,
    fontWeight: 600,
  },

  card1: {
    color: "#147BD1",
    backgroundColor: "#E6F2FF",
    borderColor: "#1374C5",
    padding: 15,
  },

  card2: {
    color: "#63AC83",
    backgroundColor: "#D4F5E1",
    borderColor: "#BEE0D5",
    fontSize: 14,
  },

  card3: {
    color: "#FFA23B",
    backgroundColor: "#FFF5E6",
    borderColor: "#F2E2CA",
  },

  card4: {
    color: "#981D99",
    backgroundColor: "#F3E6FF",
    borderColor: "#DFCEEF",
    fontSize: 10,
    padding: 8
  },
});
