import { useState } from "react";
import * as React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Card } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [piada, setPiada] = useState();
  const [setup, setSetup] = useState();
  const API_URL =
    "https://official-joke-api.appspot.com/jokes/programming/random";

  const request = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        console.log;
        const data = await response.json();
        setPiada(data[0].punchline);
        setSetup(data[0].setup);
        console.log(piada);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Button onPress={request} mode="contained">
        Clique aqui para gerar uma piada
      </Button>

      {setup ? (
        <View>
          <Card style={{ marginTop: 20, marginHorizontal: 30 }}>
            <Card.Content>
              <Text style={{ marginBottom: 30 }}>{setup}</Text>
              <Text>{piada}</Text>
            </Card.Content>
          </Card>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
