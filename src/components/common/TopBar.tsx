import { Ionicons } from "@expo/vector-icons";
import type { ReactNode } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { COLORS } from "../../constants/colors";

interface TopBarProps {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
}

export default function TopBar({
  title,
  onBack,
  right,
}: TopBarProps) {
  return (
    <View style={styles.container}>
      {/* 왼쪽 영역 */}
      <View style={styles.sideArea}>
        {onBack && (
          <Pressable
            onPress={onBack}
            hitSlop={10}
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name="chevron-back"
              size={25}
              color={COLORS.black}
            />
          </Pressable>
        )}
      </View>

      {/* 가운데 제목 */}
      <Text
        numberOfLines={1}
        style={styles.title}
      >
        {title}
      </Text>

      {/* 오른쪽 버튼이나 배지 */}
      <View style={styles.sideArea}>
        {right}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    backgroundColor: COLORS.white,
  },

  sideArea: {
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },

  pressed: {
    opacity: 0.5,
  },

  title: {
    flex: 1,
    color: COLORS.black,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
});