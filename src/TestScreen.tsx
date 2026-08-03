import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function TestScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>피팅 앱 테스트</Text>

      <Text style={styles.description}>
        Expo 프로젝트가 정상적으로 실행되고 있습니다.
      </Text>

      <Text style={styles.count}>버튼 클릭 횟수: {count}</Text>

      <Pressable
        onPress={() => setCount((previous) => previous + 1)}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>버튼 누르기</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#FBF7F8",
  },

  title: {
    color: "#1C1B1A",
    fontSize: 28,
    fontWeight: "800",
  },

  description: {
    marginTop: 10,
    color: "#9A9296",
    fontSize: 14,
    textAlign: "center",
  },

  count: {
    marginTop: 32,
    color: "#1C1B1A",
    fontSize: 17,
    fontWeight: "700",
  },

  button: {
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 16,
    backgroundColor: "#A7D96C",
  },

  buttonPressed: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});