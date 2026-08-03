import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import PrimaryButton from "../components/common/PrimaryButton";
import ScreenContainer from "../components/common/ScreenContainer";
import { COLORS } from "../constants/colors";

interface LoginScreenProps {
  onLogin: () => void;
  onSignup: () => void;
}

export default function LoginScreen({
  onLogin,
  onSignup,
}: LoginScreenProps) {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const submit = () => {
    const hasStudentId = studentId.trim().length > 0;
    const hasPassword = password.trim().length > 0;

    if (hasStudentId && hasPassword) {
      setError(false);
      onLogin();
      return;
    }

    setError(true);
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          {/* 로고와 앱 이름 */}
          <View style={styles.brandSection}>
            <View style={styles.logoBox}>
              <View style={styles.messageIcon}>
                <Ionicons
                  name="heart"
                  size={31}
                  color={COLORS.green}
                />
              </View>
            </View>

            <Text style={styles.title}>피팅</Text>

            <Text style={styles.subtitle}>
              평택대 과팅·미팅 매칭
            </Text>
          </View>

          {/* 로그인 입력 영역 */}
          <View style={styles.formSection}>
            <TextInput
              value={studentId}
              onChangeText={(value) => {
                setStudentId(value);
                setError(false);
              }}
              placeholder="학번"
              placeholderTextColor={COLORS.gray}
              keyboardType="number-pad"
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                styles.input,
                styles.studentIdInput,
                error && styles.errorInput,
              ]}
            />

            <TextInput
              value={password}
              onChangeText={(value) => {
                setPassword(value);
                setError(false);
              }}
              placeholder="비밀번호"
              placeholderTextColor={COLORS.gray}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={submit}
              style={[
                styles.input,
                error && styles.errorInput,
              ]}
            />

            {error && (
              <Text style={styles.errorText}>
                학번과 비밀번호를 다시 입력하세요
              </Text>
            )}

            <View style={styles.loginButton}>
              <PrimaryButton onPress={submit}>
                로그인
              </PrimaryButton>
            </View>

            <View style={styles.signupRow}>
              <Text style={styles.signupGuide}>
                아직 계정이 없나요?
              </Text>

              <Pressable
                onPress={onSignup}
                hitSlop={10}
              >
                <Text style={styles.signupButton}>
                  회원가입
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 28,
    backgroundColor: COLORS.background,
  },

  brandSection: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  logoBox: {
    width: 88,
    height: 88,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: COLORS.pink,

    shadowColor: COLORS.pink,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.4,
    shadowRadius: 12,

    elevation: 8,
  },

  messageIcon: {
    width: 58,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    backgroundColor: COLORS.white,
  },

  title: {
    marginTop: 18,
    color: COLORS.black,
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -1,
  },

  subtitle: {
    marginTop: 6,
    color: COLORS.gray,
    fontSize: 13,
  },

  formSection: {
    paddingBottom: 30,
  },

  input: {
    width: "100%",
    minHeight: 50,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    color: COLORS.black,
    fontSize: 15,
  },

  studentIdInput: {
    marginBottom: 10,
  },

  errorInput: {
    borderColor: COLORS.error,
  },

  errorText: {
    marginTop: 8,
    color: COLORS.error,
    fontSize: 12,
  },

  loginButton: {
    marginTop: 16,
  },

  signupRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    gap: 5,
  },

  signupGuide: {
    color: COLORS.gray,
    fontSize: 13,
  },

  signupButton: {
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "800",
  },
});