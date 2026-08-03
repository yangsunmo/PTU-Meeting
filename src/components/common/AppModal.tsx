import type { PropsWithChildren } from "react";
import {
    Modal,
    Pressable,
    StyleSheet
} from "react-native";

interface AppModalProps extends PropsWithChildren {
  visible: boolean;
  onClose: () => void;
}

export default function AppModal({
  visible,
  onClose,
  children,
}: AppModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={styles.content}
          onPress={(event) => event.stopPropagation()}
        >
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    padding: 28,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  content: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
});