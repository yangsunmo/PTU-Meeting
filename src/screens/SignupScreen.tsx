import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import PrimaryButton from "../components/common/PrimaryButton";
import ScreenContainer from "../components/common/ScreenContainer";
import TopBar from "../components/common/TopBar";
import { COLORS } from "../constants/colors";
import type { Profile } from "../types";

interface SignupScreenProps {
  onBack: () => void;
  onDone: (profile: Profile) => void;
}

const COLLEGES: Record<string, string[]> = {
  IT공과대학: [
    "스마트모빌리티학과",
    "지능형반도체학과",
    "융합소프트웨어학과",
    "정보통신학과",
    "데이터정보학과",
  ],

  반도체학부: [
    "반도체디스플레이장비운영학과",
    "반도체엔지니어링학과",
    "반도체공학융복합전공",
  ],

  국제물류대학: [
    "국제물류학과",
    "국제무역행정학과",
    "도시계획부동산학과",
    "경영학과",
  ],

  사회서비스대학: [
    "사회복지학과",
    "재활상담학과",
    "아동청소년교육상담학과",
    "광고홍보학과",
  ],

  문화예술대학: [
    "커뮤니케이션디자인학과",
    "패션디자인및브랜딩학과",
    "연극영화과",
    "실용음악학과",
  ],
};

export default function SignupScreen({
  onBack,
  onDone,
}: SignupScreenProps) {
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [college, setCollege] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [verificationCode, setVerificationCode] = useState("");

  const [codeSent, setCodeSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [touched, setTouched] = useState(false);

  const digits = (value: string) => value.replace(/\D/g, "");

  const idValid = /^\d{8,10}$/.test(digits(studentId));
  const nameValid = name.trim().length >= 2;
  const phoneValid = /^01\d{8,9}$/.test(digits(phone));
  const codeValid = /^\d{6}$/.test(verificationCode);

  const canSubmit =
    idValid &&
    nameValid &&
    Boolean(gender) &&
    Boolean(college) &&
    Boolean(department) &&
    phoneValid &&
    verified &&
    agreeTerms &&
    agreePrivacy;

  const sendCode = () => {
    setTouched(true);

    if (!phoneValid) {
      return;
    }

    setCodeSent(true);
    setVerified(false);
    setVerificationCode("");
  };

  const verifyCode = () => {
    if (codeValid) {
      setVerified(true);
    }
  };

  const submit = () => {
    setTouched(true);

    if (!canSubmit) {
      return;
    }

    onDone({
      college,
      dept: department,
      gender,
    });
  };

  return (
    <ScreenContainer>
      <TopBar title="회원가입" onBack={onBack} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.description}>
          평택대 재학생 인증이 필요해요
        </Text>

        <Field label="학번">
          <TextInput
            value={studentId}
            onChangeText={setStudentId}
            placeholder="예: 202512345"
            keyboardType="number-pad"
            style={[
              styles.input,
              touched && !idValid && styles.invalidInput,
            ]}
          />

          {touched && !idValid && (
            <Text style={styles.errorText}>
              숫자 8~10자리로 입력하세요
            </Text>
          )}
        </Field>

        <Field label="이름">
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="실명을 입력하세요"
            style={[
              styles.input,
              touched && !nameValid && styles.invalidInput,
            ]}
          />
        </Field>

        <Field label="성별">
          <View style={styles.row}>
            <ChoiceButton
              label="남"
              active={gender === "M"}
              onPress={() => setGender("M")}
              activeColor={COLORS.greenSoft}
            />

            <ChoiceButton
              label="여"
              active={gender === "F"}
              onPress={() => setGender("F")}
              activeColor={COLORS.pinkSoft}
            />
          </View>
        </Field>

        <Field label="단과대학">
          <View style={styles.choiceList}>
            {Object.keys(COLLEGES).map((item) => (
              <Pressable
                key={item}
                onPress={() => {
                  setCollege(item);
                  setDepartment("");
                }}
                style={[
                  styles.listChoice,
                  college === item && styles.listChoiceActive,
                ]}
              >
                <Text style={styles.listChoiceText}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </Field>

        {college && (
          <Field label="학과">
            <View style={styles.choiceList}>
              {COLLEGES[college].map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setDepartment(item)}
                  style={[
                    styles.listChoice,
                    department === item && styles.listChoiceActive,
                  ]}
                >
                  <Text style={styles.listChoiceText}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </Field>
        )}

        <Field label="전화번호">
          <View style={styles.row}>
            <TextInput
              value={phone}
              onChangeText={(value) => {
                setPhone(value);
                setVerified(false);
              }}
              placeholder="01012345678"
              keyboardType="phone-pad"
              editable={!verified}
              style={[
                styles.input,
                styles.flex,
                touched && !phoneValid && styles.invalidInput,
              ]}
            />

            <Pressable
              onPress={sendCode}
              disabled={verified}
              style={[
                styles.smallButton,
                verified && styles.disabledButton,
              ]}
            >
              <Text style={styles.smallButtonText}>
                {codeSent ? "재전송" : "인증요청"}
              </Text>
            </Pressable>
          </View>
        </Field>

        {codeSent && (
          <Field label="인증번호">
            <View style={styles.row}>
              <TextInput
                value={verificationCode}
                onChangeText={(value) =>
                  setVerificationCode(digits(value).slice(0, 6))
                }
                placeholder="문자로 받은 6자리"
                keyboardType="number-pad"
                editable={!verified}
                style={[styles.input, styles.flex]}
              />

              <Pressable
                onPress={verifyCode}
                disabled={!codeValid || verified}
                style={[
                  styles.smallButton,
                  (!codeValid || verified) && styles.disabledButton,
                ]}
              >
                <Text style={styles.smallButtonText}>
                  {verified ? "완료" : "확인"}
                </Text>
              </Pressable>
            </View>

            {verified && (
              <Text style={styles.successText}>
                전화번호 인증이 완료되었어요
              </Text>
            )}
          </Field>
        )}

        <View style={styles.agreementBox}>
          <AgreementRow
            label="(필수) 이용약관 동의"
            checked={agreeTerms}
            onPress={() => setAgreeTerms((previous) => !previous)}
          />

          <AgreementRow
            label="(필수) 개인정보 수집·이용 동의"
            checked={agreePrivacy}
            onPress={() => setAgreePrivacy((previous) => !previous)}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton disabled={!canSubmit} onPress={submit}>
          다음
        </PrimaryButton>
      </View>
    </ScreenContainer>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label} <Text style={styles.required}>*</Text>
      </Text>

      {children}
    </View>
  );
}

function ChoiceButton({
  label,
  active,
  onPress,
  activeColor,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  activeColor: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.choiceButton,
        active && { backgroundColor: activeColor },
      ]}
    >
      <Text style={styles.choiceButtonText}>{label}</Text>
    </Pressable>
  );
}

function AgreementRow({
  label,
  checked,
  onPress,
}: {
  label: string;
  checked: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.agreementRow}>
      <View
        style={[
          styles.checkCircle,
          checked && styles.checkCircleActive,
        ]}
      >
        {checked && <Text style={styles.checkText}>✓</Text>}
      </View>

      <Text style={styles.agreementText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 28,
  },

  description: {
    marginBottom: 16,
    color: COLORS.gray,
    fontSize: 13,
  },

  field: {
    marginBottom: 16,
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

  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    color: COLORS.black,
    fontSize: 15,
  },

  invalidInput: {
    borderColor: COLORS.error,
  },

  errorText: {
    marginTop: 6,
    color: COLORS.error,
    fontSize: 12,
  },

  successText: {
    marginTop: 6,
    color: COLORS.greenDark,
    fontSize: 12,
    fontWeight: "600",
  },

  row: {
    flexDirection: "row",
    gap: 8,
  },

  flex: {
    flex: 1,
  },

  choiceButton: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  choiceButtonText: {
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "700",
  },

  choiceList: {
    gap: 8,
  },

  listChoice: {
    padding: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  listChoiceActive: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.greenSoft,
  },

  listChoiceText: {
    color: COLORS.black,
    fontSize: 14,
  },

  smallButton: {
    minWidth: 86,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: COLORS.black,
  },

  disabledButton: {
    backgroundColor: COLORS.line,
  },

  smallButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
  },

  agreementBox: {
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    backgroundColor: COLORS.white,
  },

  agreementRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
  },

  checkCircle: {
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: COLORS.line,
    borderRadius: 11,
  },

  checkCircleActive: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.green,
  },

  checkText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "900",
  },

  agreementText: {
    color: COLORS.black,
    fontSize: 14,
  },

  footer: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 22,
  },
});