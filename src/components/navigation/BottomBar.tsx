import { Ionicons } from "@expo/vector-icons";
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { COLORS } from "../../constants/colors";
import type { HomeTab } from "../../types";

interface BottomBarProps {
  tab: HomeTab;
  setTab: (tab: HomeTab) => void;
}

interface TabItem {
  key: HomeTab;
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const TAB_ITEMS: TabItem[] = [
  {
    key: "chat",
    label: "채팅",
    activeIcon: "chatbubble",
    inactiveIcon: "chatbubble-outline",
    color: COLORS.greenDark,
  },
  {
    key: "match",
    label: "매칭",
    activeIcon: "heart",
    inactiveIcon: "heart-outline",
    color: COLORS.pinkDark,
  },
  {
    key: "profile",
    label: "프로필",
    activeIcon: "person",
    inactiveIcon: "person-outline",
    color: COLORS.black,
  },
];

export default function BottomBar({
  tab,
  setTab,
}: BottomBarProps) {
  return (
    <View style={styles.container}>
      {TAB_ITEMS.map((item) => {
        const active = tab === item.key;

        return (
          <Pressable
            key={item.key}
            onPress={() => setTab(item.key)}
            style={({ pressed }) => [
              styles.tabButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={
                active
                  ? item.activeIcon
                  : item.inactiveIcon
              }
              size={24}
              color={
                active
                  ? item.color
                  : COLORS.gray
              }
            />

            <Text
              style={[
                styles.label,
                active && styles.activeLabel,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingTop: 4,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.white,
  },

  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    gap: 5,
  },

  pressed: {
    opacity: 0.6,
  },

  label: {
    color: COLORS.gray,
    fontSize: 11,
    fontWeight: "500",
  },

  activeLabel: {
    color: COLORS.black,
    fontWeight: "800",
  },
});