import type { PropsWithChildren } from "react";
import {
    SafeAreaView,
    StatusBar,
    StyleSheet,
} from "react-native";

import { COLORS } from "../../constants/colors";

export default function ScreenContainer({
  children,
}: PropsWithChildren) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});