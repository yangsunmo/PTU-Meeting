import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import PrimaryButton from "../components/common/PrimaryButton";
import ScreenContainer from "../components/common/ScreenContainer";
import TopBar from "../components/common/TopBar";
import BottomBar from "../components/navigation/BottomBar";

import { COLORS } from "../constants/colors";
import type {
    Friend,
    HomeTab,
    Profile,
    Room,
} from "../types";

interface HomeScreenProps {
  tab: HomeTab;
  setTab: (tab: HomeTab) => void;
  nickname: string;
  profile: Profile;

  onCreateRoom: () => void;
  onCreateMatchRoom: () => void;
  onAddFriend: () => void;
  onStartMatch: () => void;

  onOpenRoom: (room: Room) => void;
  onOpenDm: (friend: Friend) => void;

  onEditProfile: () => void;
  onSavedBars: () => void;
  onSettings: () => void;
  onLogout: () => void;
}

const ROOMS: Room[] = [
  {
    name: "3:3 과팅방",
    desc: "금요일 저녁 어때요?",
    time: "오후 2:14",
    n: 6,
    unread: 2,
  },
  {
    name: "술·친구 4명방",
    desc: "장소 투표 올렸어요!",
    time: "오후 1:03",
    n: 4,
    unread: 0,
  },
  {
    name: "2:2 미팅방",
    desc: "다들 몇 시 괜찮으세요",
    time: "오전 11:20",
    n: 4,
    unread: 5,
  },
];

const FRIENDS: Friend[] = [
  {
    name: "민준",
    major: "정보통신학과",
    on: true,
  },
  {
    name: "서연",
    major: "경영학과",
    on: true,
  },
  {
    name: "도윤",
    major: "융합소프트웨어학과",
    on: false,
  },
  {
    name: "지우",
    major: "커뮤니케이션디자인학과",
    on: false,
  },
];

export default function HomeScreen(props: HomeScreenProps) {
  return (
    <ScreenContainer>
      <View style={styles.container}>
        <View style={styles.content}>
          {props.tab === "chat" && <ChatTab {...props} />}

          {props.tab === "match" && (
            <>
              <TopBar title="매칭" />
              <MatchTab
                onStartMatch={props.onStartMatch}
                onCreateMatchRoom={props.onCreateMatchRoom}
              />
            </>
          )}

          {props.tab === "profile" && (
            <>
              <TopBar title="프로필" />
              <ProfileTab {...props} />
            </>
          )}
        </View>

        <BottomBar
          tab={props.tab}
          setTab={props.setTab}
        />
      </View>
    </ScreenContainer>
  );
}

function ChatTab(props: HomeScreenProps) {
  const [subTab, setSubTab] =
    useState<"rooms" | "friends">("rooms");

  return (
    <>
      <View style={styles.chatHeader}>
        <Text style={styles.chatTitle}>채팅</Text>

        <View style={styles.tabRow}>
          <TabButton
            label="대화중인 채팅방"
            active={subTab === "rooms"}
            onPress={() => setSubTab("rooms")}
          />

          <TabButton
            label="친구 목록"
            active={subTab === "friends"}
            onPress={() => setSubTab("friends")}
          />
        </View>
      </View>

      <ScrollView
        style={styles.listArea}
        contentContainerStyle={styles.listContent}
      >
        {subTab === "rooms"
          ? ROOMS.map((room) => (
              <Pressable
                key={room.name}
                onPress={() => props.onOpenRoom(room)}
                style={styles.card}
              >
                <View style={styles.roomAvatar}>
                  <Text style={styles.roomCount}>
                    {room.n}명
                  </Text>
                </View>

                <View style={styles.cardContent}>
                  <View style={styles.cardTopRow}>
                    <Text style={styles.cardTitle}>
                      {room.name}
                    </Text>

                    <Text style={styles.time}>
                      {room.time}
                    </Text>
                  </View>

                  <View style={styles.cardTopRow}>
                    <Text style={styles.description}>
                      {room.desc}
                    </Text>

                    {!!room.unread && (
                      <View style={styles.unread}>
                        <Text style={styles.unreadText}>
                          {room.unread}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </Pressable>
            ))
          : FRIENDS.map((friend) => (
              <Pressable
                key={friend.name}
                onPress={() => props.onOpenDm(friend)}
                style={styles.card}
              >
                <View style={styles.friendAvatar}>
                  <View
                    style={[
                      styles.onlineDot,
                      !friend.on && styles.offlineDot,
                    ]}
                  />
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>
                    {friend.name}
                  </Text>

                  <Text style={styles.description}>
                    {friend.major}
                  </Text>
                </View>

                <Text style={styles.chatAction}>채팅</Text>
              </Pressable>
            ))}
      </ScrollView>

      <Pressable
        onPress={
          subTab === "rooms"
            ? props.onCreateRoom
            : props.onAddFriend
        }
        style={styles.fab}
      >
        <Text style={styles.fabText}>
          {subTab === "rooms" ? "＋" : "친구＋"}
        </Text>
      </Pressable>
    </>
  );
}

function MatchTab({
  onStartMatch,
  onCreateMatchRoom,
}: {
  onStartMatch: () => void;
  onCreateMatchRoom: () => void;
}) {
  const [purpose, setPurpose] =
    useState<"date" | "friend">("date");

  const [size, setSize] = useState("2:2");

  const sizes =
    purpose === "date"
      ? ["2:2", "3:3", "4:4"]
      : ["4명", "6명", "8명"];

  return (
    <ScrollView contentContainerStyle={styles.matchContent}>
      <View style={styles.purposeRow}>
        <PurposeButton
          label="과팅 / 미팅"
          active={purpose === "date"}
          onPress={() => {
            setPurpose("date");
            setSize("2:2");
          }}
        />

        <PurposeButton
          label="술 · 친구"
          active={purpose === "friend"}
          onPress={() => {
            setPurpose("friend");
            setSize("4명");
          }}
        />
      </View>

      <View style={styles.matchCard}>
        <Text style={styles.matchTitle}>
          몇 명이서 만날까요?
        </Text>

        <View style={styles.sizeRow}>
          {sizes.map((item) => (
            <Pressable
              key={item}
              onPress={() => setSize(item)}
              style={[
                styles.sizeButton,
                size === item && styles.sizeButtonActive,
              ]}
            >
              <Text style={styles.sizeText}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          선택한 조건의 상대를 순차적으로 매칭해요.
          매칭되면 자동으로 채팅방이 만들어집니다.
        </Text>
      </View>

      <PrimaryButton onPress={onStartMatch}>
        바로 매칭 시작하기
      </PrimaryButton>

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>또는</Text>
        <View style={styles.divider} />
      </View>

      <Pressable
        onPress={onCreateMatchRoom}
        style={styles.createMatchButton}
      >
        <Text style={styles.createMatchText}>
          매칭방 직접 만들기
        </Text>
      </Pressable>
    </ScrollView>
  );
}

function ProfileTab(props: HomeScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.profileContent}>
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileInitial}>
            {props.nickname.trim()[0] || "피"}
          </Text>
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.profileName}>
            {props.nickname || "닉네임"}
          </Text>

          <Text style={styles.description}>
            {props.profile.dept || "학과 미설정"}
          </Text>
        </View>

        <Pressable
          onPress={props.onEditProfile}
          style={styles.editButton}
        >
          <Text style={styles.editText}>편집</Text>
        </Pressable>
      </View>

      <MenuButton
        label="내 정보 수정"
        onPress={props.onEditProfile}
      />

      <MenuButton
        label="찜한 술집"
        onPress={props.onSavedBars}
      />

      <MenuButton
        label="설정"
        onPress={props.onSettings}
      />

      <MenuButton
        label="로그아웃"
        onPress={props.onLogout}
        danger
      />
    </ScrollView>
  );
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.subTab,
        active && styles.subTabActive,
      ]}
    >
      <Text
        style={[
          styles.subTabText,
          active && styles.subTabTextActive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function PurposeButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.purposeButton,
        active && styles.purposeButtonActive,
      ]}
    >
      <Text style={styles.purposeText}>{label}</Text>
    </Pressable>
  );
}

function MenuButton({
  label,
  onPress,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.menuButton}
    >
      <Text
        style={[
          styles.menuText,
          danger && styles.dangerText,
        ]}
      >
        {label}
      </Text>

      {!danger && (
        <Text style={styles.arrow}>›</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
  },

  chatHeader: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    backgroundColor: COLORS.white,
  },

  chatTitle: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 4,
    color: COLORS.black,
    fontSize: 20,
    fontWeight: "800",
  },

  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 14,
  },

  subTab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 2.5,
    borderBottomColor: "transparent",
  },

  subTabActive: {
    borderBottomColor: COLORS.green,
  },

  subTabText: {
    color: COLORS.gray,
    fontSize: 14,
  },

  subTabTextActive: {
    color: COLORS.black,
    fontWeight: "800",
  },

  listArea: {
    flex: 1,
  },

  listContent: {
    padding: 16,
    paddingBottom: 90,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  cardContent: {
    flex: 1,
  },

  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  roomAvatar: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: COLORS.pinkSoft,
  },

  roomCount: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: "800",
  },

  friendAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.greenSoft,
  },

  onlineDot: {
    width: 10,
    height: 10,
    marginTop: 32,
    marginLeft: 32,
    borderRadius: 5,
    backgroundColor: COLORS.greenDark,
  },

  offlineDot: {
    backgroundColor: COLORS.gray,
  },

  cardTitle: {
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "700",
  },

  description: {
    marginTop: 4,
    color: COLORS.gray,
    fontSize: 12,
  },

  time: {
    color: COLORS.gray,
    fontSize: 11,
  },

  unread: {
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: COLORS.pink,
  },

  unreadText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },

  chatAction: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: "700",
  },

  fab: {
    position: "absolute",
    right: 18,
    bottom: 82,
    minWidth: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 28,
    backgroundColor: COLORS.green,
  },

  fabText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "900",
  },

  matchContent: {
    padding: 16,
  },

  purposeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  purposeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: COLORS.pinkSoft,
  },

  purposeButtonActive: {
    backgroundColor: COLORS.pink,
  },

  purposeText: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: "700",
  },

  matchCard: {
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  matchTitle: {
    marginBottom: 14,
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "700",
  },

  sizeRow: {
    flexDirection: "row",
    gap: 10,
  },

  sizeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 15,
    borderRadius: 14,
    backgroundColor: COLORS.pinkSoft,
  },

  sizeButtonActive: {
    backgroundColor: COLORS.pink,
  },

  sizeText: {
    color: COLORS.black,
    fontWeight: "800",
  },

  infoBox: {
    marginBottom: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },

  infoText: {
    color: COLORS.gray,
    fontSize: 13,
    lineHeight: 20,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 18,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.line,
  },

  dividerText: {
    marginHorizontal: 10,
    color: COLORS.gray,
    fontSize: 12,
  },

  createMatchButton: {
    alignItems: "center",
    paddingVertical: 15,
    borderWidth: 1.5,
    borderColor: COLORS.pink,
    borderRadius: 16,
    backgroundColor: COLORS.pinkSoft,
  },

  createMatchText: {
    color: COLORS.pinkDark,
    fontSize: 15,
    fontWeight: "800",
  },

  profileContent: {
    padding: 16,
  },

  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 14,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },

  profileAvatar: {
    width: 64,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 32,
    backgroundColor: COLORS.pinkSoft,
  },

  profileInitial: {
    color: COLORS.black,
    fontSize: 24,
    fontWeight: "800",
  },

  profileName: {
    color: COLORS.black,
    fontSize: 17,
    fontWeight: "800",
  },

  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
  },

  editText: {
    color: COLORS.black,
    fontSize: 12,
    fontWeight: "700",
  },

  menuButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 14,
    backgroundColor: COLORS.white,
  },

  menuText: {
    flex: 1,
    color: COLORS.black,
    fontSize: 15,
    fontWeight: "600",
  },

  dangerText: {
    color: COLORS.pinkDark,
  },

  arrow: {
    color: COLORS.gray,
    fontSize: 24,
  },
});