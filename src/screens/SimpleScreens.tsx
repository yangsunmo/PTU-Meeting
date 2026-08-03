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
import type { Friend, Profile, Room } from "../types";

export function CreateRoomScreen({
  onBack,
  onCreate,
}: {
  onBack: () => void;
  onCreate: () => void;
}) {
  const [roomName, setRoomName] = useState("");

  const [selectedFriends, setSelectedFriends] =
    useState<string[]>([]);

  const friends = ["민준", "서연", "도윤", "지우", "하은"];

  const toggleFriend = (name: string) => {
    setSelectedFriends((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name],
    );
  };

  return (
    <ScreenContainer>
      <TopBar title="단톡방 만들기" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>방 이름</Text>

        <TextInput
          value={roomName}
          onChangeText={setRoomName}
          placeholder="방 이름을 입력하세요"
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>
          초대할 친구
        </Text>

        {friends.map((friend) => {
          const selected =
            selectedFriends.includes(friend);

          return (
            <Pressable
              key={friend}
              onPress={() => toggleFriend(friend)}
              style={[
                styles.listRow,
                selected && styles.selectedRow,
              ]}
            >
              <View style={styles.avatar} />

              <Text style={styles.listName}>
                {friend}
              </Text>

              <Text style={styles.check}>
                {selected ? "✓" : ""}
              </Text>
            </Pressable>
          );
        })}

        <View style={styles.buttonGap}>
          <PrimaryButton
            disabled={selectedFriends.length < 1}
            onPress={onCreate}
          >
            단톡방 만들기
          </PrimaryButton>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

export function MatchRoomScreen({
  onBack,
  onCreate,
}: {
  onBack: () => void;
  onCreate: () => void;
}) {
  const [roomName, setRoomName] = useState("");
  const [introduction, setIntroduction] = useState("");

  return (
    <ScreenContainer>
      <TopBar title="매칭방 만들기" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>방 이름</Text>

        <TextInput
          value={roomName}
          onChangeText={setRoomName}
          placeholder="예: 금요일 저녁 3:3 과팅"
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>
          방 소개
        </Text>

        <TextInput
          value={introduction}
          onChangeText={setIntroduction}
          placeholder="상대에게 보여줄 소개를 입력하세요"
          multiline
          style={[styles.input, styles.textArea]}
        />

        <View style={styles.buttonGap}>
          <PrimaryButton
            disabled={roomName.trim().length < 2}
            onPress={onCreate}
          >
            매칭방 등록하기
          </PrimaryButton>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

export function AddFriendScreen({
  onBack,
}: {
  onBack: () => void;
}) {
  const [query, setQuery] = useState("");

  const results = [
    {
      name: "유진",
      major: "정보통신학과",
    },
    {
      name: "태현",
      major: "경영학과",
    },
    {
      name: "소민",
      major: "융합소프트웨어학과",
    },
  ];

  return (
    <ScreenContainer>
      <TopBar title="친구 추가" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="닉네임 또는 학번으로 검색"
          style={styles.input}
        />

        {results.map((person) => (
          <View key={person.name} style={styles.listRow}>
            <View style={styles.avatar} />

            <View style={styles.flex}>
              <Text style={styles.listName}>
                {person.name}
              </Text>

              <Text style={styles.description}>
                {person.major}
              </Text>
            </View>

            <Pressable style={styles.addButton}>
              <Text style={styles.addButtonText}>
                추가
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}

export function MatchWaitScreen({
  onCancel,
  onMatched,
}: {
  onCancel: () => void;
  onMatched: () => void;
}) {
  return (
    <ScreenContainer>
      <TopBar title="매칭 중" onBack={onCancel} />

      <View style={styles.center}>
        <Text style={styles.largeIcon}>♥</Text>

        <Text style={styles.largeTitle}>
          상대를 찾고 있어요
        </Text>

        <Text style={styles.description}>
          선택한 조건에 맞는 팀을 연결하는 중이에요.
        </Text>
      </View>

      <View style={styles.footer}>
        <PrimaryButton onPress={onMatched}>
          매칭 성공 화면 보기
        </PrimaryButton>
      </View>
    </ScreenContainer>
  );
}

export function MatchResultScreen({
  onEnter,
  onHome,
}: {
  onEnter: () => void;
  onHome: () => void;
}) {
  return (
    <ScreenContainer>
      <TopBar title="매칭 성공" onBack={onHome} />

      <View style={styles.center}>
        <Text style={styles.successIcon}>✓</Text>

        <Text style={styles.largeTitle}>
          매칭 성공!
        </Text>

        <Text style={styles.description}>
          3:3 과팅방이 만들어졌어요.
        </Text>
      </View>

      <View style={styles.footer}>
        <PrimaryButton onPress={onEnter}>
          채팅방 입장하기
        </PrimaryButton>
      </View>
    </ScreenContainer>
  );
}

export function ChatRoomScreen({
  room,
  onBack,
}: {
  room: Room | null;
  onBack: () => void;
}) {
  const [message, setMessage] = useState("");

  return (
    <ScreenContainer>
      <TopBar
        title={room?.name || "채팅방"}
        onBack={onBack}
      />

      <ScrollView style={styles.chatArea}>
        <MessageBubble text="다들 안녕하세요!" />
        <MessageBubble text="언제 만날까요?" />

        <MessageBubble
          text="금요일 저녁 좋아요!"
          mine
        />

        <View style={styles.voteCard}>
          <Text style={styles.voteTitle}>
            날짜 투표
          </Text>

          <Text style={styles.voteOption}>
            ○ 금요일 저녁
          </Text>

          <Text style={styles.voteOption}>
            ○ 토요일 오후
          </Text>
        </View>
      </ScrollView>

      <View style={styles.messageBar}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="메시지 입력"
          style={styles.messageInput}
        />

        <Pressable
          onPress={() => setMessage("")}
          style={styles.sendButton}
        >
          <Text style={styles.sendText}>전송</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

export function DirectChatScreen({
  target,
  onBack,
}: {
  target: Friend | null;
  onBack: () => void;
}) {
  return (
    <ScreenContainer>
      <TopBar
        title={target?.name || "친구"}
        onBack={onBack}
      />

      <View style={styles.center}>
        <Text style={styles.largeTitle}>
          {target?.name || "친구"}와의 채팅
        </Text>

        <Text style={styles.description}>
          1:1 채팅 화면입니다.
        </Text>
      </View>
    </ScreenContainer>
  );
}

export function ProfileEditScreen({
  nickname,
  profile,
  onBack,
}: {
  nickname: string;
  profile: Profile;
  onBack: () => void;
}) {
  const [nextNickname, setNextNickname] =
    useState(nickname);

  return (
    <ScreenContainer>
      <TopBar title="내 정보 수정" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>닉네임</Text>

        <TextInput
          value={nextNickname}
          onChangeText={setNextNickname}
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>학과</Text>

        <View style={styles.readOnlyBox}>
          <Text style={styles.description}>
            {profile.dept || "학과 미설정"}
          </Text>
        </View>

        <View style={styles.buttonGap}>
          <PrimaryButton onPress={onBack}>
            저장하기
          </PrimaryButton>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

export function SavedBarsScreen({
  onBack,
}: {
  onBack: () => void;
}) {
  const bars = [
    "행복한술집",
    "청춘포차",
    "물꼬방",
    "취한고래",
  ];

  return (
    <ScreenContainer>
      <TopBar title="찜한 술집" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        {bars.map((bar) => (
          <View key={bar} style={styles.listRow}>
            <View style={styles.barImage} />

            <View style={styles.flex}>
              <Text style={styles.listName}>
                {bar}
              </Text>

              <Text style={styles.description}>
                평택역 근처 · 과팅하기 좋은
              </Text>
            </View>

            <Text style={styles.savedHeart}>♥</Text>
          </View>
        ))}
      </ScrollView>
    </ScreenContainer>
  );
}

export function SettingsScreen({
  onBack,
  onLogout,
}: {
  onBack: () => void;
  onLogout: () => void;
}) {
  return (
    <ScreenContainer>
      <TopBar title="설정" onBack={onBack} />

      <ScrollView>
        <SettingRow label="알림 설정" />
        <SettingRow label="개인정보 처리방침" />
        <SettingRow label="서비스 이용약관" />

        <Pressable
          onPress={onLogout}
          style={styles.settingRow}
        >
          <Text style={styles.logoutText}>
            로그아웃
          </Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

function MessageBubble({
  text,
  mine = false,
}: {
  text: string;
  mine?: boolean;
}) {
  return (
    <View
      style={[
        styles.bubble,
        mine && styles.myBubble,
      ]}
    >
      <Text
        style={[
          styles.bubbleText,
          mine && styles.myBubbleText,
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

function SettingRow({
  label,
}: {
  label: string;
}) {
  return (
    <View style={styles.settingRow}>
      <Text style={styles.settingLabel}>
        {label}
      </Text>

      <Text style={styles.arrow}>›</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  content: {
    padding: 22,
  },

  label: {
    marginBottom: 7,
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "700",
  },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 7,
    color: COLORS.black,
    fontSize: 13,
    fontWeight: "700",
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

  textArea: {
    minHeight: 110,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  listRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  selectedRow: {
    borderColor: COLORS.green,
    backgroundColor: COLORS.greenSoft,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.greenSoft,
  },

  listName: {
    flex: 1,
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "700",
  },

  description: {
    marginTop: 5,
    color: COLORS.gray,
    fontSize: 13,
  },

  check: {
    color: COLORS.greenDark,
    fontSize: 18,
    fontWeight: "900",
  },

  addButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.pink,
  },

  addButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  buttonGap: {
    marginTop: 20,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  largeIcon: {
    color: COLORS.pink,
    fontSize: 72,
  },

  successIcon: {
    color: COLORS.greenDark,
    fontSize: 72,
    fontWeight: "900",
  },

  largeTitle: {
    marginTop: 18,
    color: COLORS.black,
    fontSize: 21,
    fontWeight: "800",
  },

  footer: {
    padding: 22,
  },

  chatArea: {
    flex: 1,
    padding: 14,
  },

  bubble: {
    alignSelf: "flex-start",
    maxWidth: "75%",
    marginBottom: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  myBubble: {
    alignSelf: "flex-end",
    backgroundColor: COLORS.black,
  },

  bubbleText: {
    color: COLORS.black,
    fontSize: 14,
  },

  myBubbleText: {
    color: COLORS.white,
  },

  voteCard: {
    marginVertical: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  voteTitle: {
    marginBottom: 10,
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "800",
  },

  voteOption: {
    marginTop: 7,
    color: COLORS.black,
    fontSize: 14,
  },

  messageBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.white,
  },

  messageInput: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: COLORS.background,
  },

  sendButton: {
    minWidth: 54,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: COLORS.green,
  },

  sendText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  readOnlyBox: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  barImage: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.pinkSoft,
  },

  savedHeart: {
    color: COLORS.pink,
    fontSize: 23,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 17,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    backgroundColor: COLORS.white,
  },

  settingLabel: {
    flex: 1,
    color: COLORS.black,
    fontSize: 15,
  },

  arrow: {
    color: COLORS.gray,
    fontSize: 24,
  },

  logoutText: {
    color: COLORS.pinkDark,
    fontSize: 15,
    fontWeight: "700",
  },
});