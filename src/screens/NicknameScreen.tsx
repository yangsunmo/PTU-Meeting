import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import PrimaryButton from "../components/common/PrimaryButton";
import ScreenContainer from "../components/common/ScreenContainer";
import TopBar from "../components/common/TopBar";
import { COLORS } from "../constants/colors";

interface NicknameScreenProps {
  nickname: string;
  setNickname: (nickname: string) => void;
  onDone: () => void;
}

export default function NicknameScreen({
  nickname,
  setNickname,
  onDone,
}: NicknameScreenProps) {
  const [checked, setChecked] = useState(false);
  const [introduction, setIntroduction] = useState("");

  const nicknameLength = nickname.trim().length;
  const nicknameValid =
    nicknameLength >= 2 && nicknameLength <= 10;

  return (
    <ScreenContainer>
      <TopBar title="닉네임 설정" />

      <View style={styles.content}>
        <Text style={styles.heading}>
          피팅에서 사용할{"\n"}닉네임을 정해주세요
        </Text>

        <Text style={styles.description}>
          상대에게 보여지는 이름이에요. 나중에 바꿀 수 있어요.
        </Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {nicknameLength ? nickname.trim()[0] : "?"}
          </Text>
        </View>

        <Text style={styles.label}>
          닉네임 <Text style={styles.required}>*</Text>
        </Text>

        <View style={styles.nicknameRow}>
          <View style={styles.nicknameInputBox}>
            <TextInput
              value={nickname}
              onChangeText={(value) => {
                setNickname(value.slice(0, 10));
                setChecked(false);
              }}
              placeholder="2~10자"
              style={styles.input}
            />

            <Text style={styles.counter}>
              {nicknameLength}/10
            </Text>
          </View>
        </View>

        <View style={styles.checkButton}>
          <PrimaryButton
            disabled={!nicknameValid}
            onPress={() => setChecked(true)}
          >
            중복 확인
          </PrimaryButton>
        </View>

        {checked && (
          <Text style={styles.success}>
            ✓ 사용할 수 있는 닉네임이에요
          </Text>
        )}

        <Text style={styles.introLabel}>
          한 줄 소개{" "}
          <Text style={styles.optional}>(선택)</Text>
        </Text>

        <TextInput
          value={introduction}
          onChangeText={(value) =>
            setIntroduction(value.slice(0, 30))
          }
          placeholder="예: 술은 약하지만 분위기는 책임져요"
          style={styles.input}
        />
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          disabled={!(nicknameValid && checked)}
          onPress={onDone}
        >
          시작하기
        </PrimaryButton>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 26,
  },

  heading: {
    color: COLORS.black,
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 30,
  },

  description: {
    marginTop: 8,
    color: COLORS.gray,
    fontSize: 13,
  },

  avatar: {
    width: 96,
    height: 96,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 28,
    borderRadius: 48,
    backgroundColor: COLORS.pinkSoft,
  },

  avatarText: {
    color: COLORS.black,
    fontSize: 34,
    fontWeight: "800",
  },

  label: {
    marginBottom: 7,
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "700",
  },

  required: {
    color: COLORS.pink,
  },

  nicknameRow: {
    flexDirection: "row",
  },

  nicknameInputBox: {
    flex: 1,
    position: "relative",
  },

  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingRight: 48,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    color: COLORS.black,
    fontSize: 15,
  },

  counter: {
    position: "absolute",
    right: 13,
    top: 16,
    color: COLORS.gray,
    fontSize: 12,
  },

  checkButton: {
    marginTop: 10,
  },

  success: {
    marginTop: 7,
    color: COLORS.greenDark,
    fontSize: 12,
    fontWeight: "600",
  },

  introLabel: {
    marginTop: 20,
    marginBottom: 7,
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "700",
  },

  optional: {
    color: COLORS.gray,
    fontWeight: "500",
  },

  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 22,
  },
});