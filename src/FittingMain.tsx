import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import NicknameScreen from "./screens/NicknameScreen";
import SignupScreen from "./screens/SignupScreen";

import AppModal from "./components/common/AppModal";
import PrimaryButton from "./components/common/PrimaryButton";

import { COLORS } from "./constants/colors";

import type {
  Friend,
  HomeTab,
  Profile,
  Room,
  ScreenName,
} from "./types";

import {
  AddFriendScreen,
  ChatRoomScreen,
  CreateRoomScreen,
  DirectChatScreen,
  MatchResultScreen,
  MatchRoomScreen,
  MatchWaitScreen,
  ProfileEditScreen,
  SavedBarsScreen,
  SettingsScreen,
} from "./screens/SimpleScreens";

export default function FittingApp() {
  const [screen, setScreen] = useState<ScreenName>("login");
  const [tab, setTab] = useState<HomeTab>("chat");
  const [nickname, setNickname] = useState("");

  const [profile, setProfile] = useState<Profile>({
    college: "",
    dept: "",
    gender: "",
  });

  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [dmTarget, setDmTarget] = useState<Friend | null>(null);
  const [logoutVisible, setLogoutVisible] = useState(false);

  const go = (nextScreen: ScreenName) => {
    setScreen(nextScreen);
  };

  const logout = () => {
    setLogoutVisible(false);
    setNickname("");
    setProfile({
      college: "",
      dept: "",
      gender: "",
    });
    setTab("chat");
    go("login");
  };

  return (
    <View style={styles.app}>
      {screen === "login" && (
        <LoginScreen
          onLogin={() => go("home")}
          onSignup={() => go("signup")}
        />
      )}

      {screen === "signup" && (
        <SignupScreen
          onBack={() => go("login")}
          onDone={(nextProfile: Profile) => {
            setProfile(nextProfile);
            go("nickname");
          }}
        />
      )}

      {screen === "nickname" && (
        <NicknameScreen
          nickname={nickname}
          setNickname={setNickname}
          onDone={() => go("home")}
        />
      )}

      {screen === "home" && (
        <HomeScreen
          tab={tab}
          setTab={setTab}
          nickname={nickname}
          profile={profile}
          onCreateRoom={() => go("createRoom")}
          onCreateMatchRoom={() => go("matchRoom")}
          onAddFriend={() => go("addFriend")}
          onStartMatch={() => go("matchWait")}
          onOpenRoom={(room: Room) => {
            setActiveRoom(room);
            go("chatRoom");
          }}
          onOpenDm={(friend: Friend) => {
            setDmTarget(friend);
            go("dm");
          }}
          onEditProfile={() => go("profileEdit")}
          onSavedBars={() => go("savedBars")}
          onSettings={() => go("settings")}
          onLogout={() => setLogoutVisible(true)}
        />
      )}

      {screen === "createRoom" && (
        <CreateRoomScreen
          onBack={() => go("home")}
          onCreate={() => go("home")}
        />
      )}

      {screen === "matchRoom" && (
        <MatchRoomScreen
          onBack={() => go("home")}
          onCreate={() => go("home")}
        />
      )}

      {screen === "addFriend" && (
        <AddFriendScreen onBack={() => go("home")} />
      )}

      {screen === "matchWait" && (
        <MatchWaitScreen
          onCancel={() => go("home")}
          onMatched={() => go("matchResult")}
        />
      )}

      {screen === "matchResult" && (
        <MatchResultScreen
          onHome={() => go("home")}
          onEnter={() => {
            setActiveRoom({
              name: "3:3 과팅방",
              n: 6,
            });
            go("chatRoom");
          }}
        />
      )}

      {screen === "chatRoom" && (
        <ChatRoomScreen
          room={activeRoom}
          onBack={() => go("home")}
        />
      )}

      {screen === "dm" && (
        <DirectChatScreen
          target={dmTarget}
          onBack={() => go("home")}
        />
      )}

      {screen === "profileEdit" && (
        <ProfileEditScreen
          nickname={nickname}
          profile={profile}
          onBack={() => go("home")}
        />
      )}

      {screen === "savedBars" && (
        <SavedBarsScreen onBack={() => go("home")} />
      )}

      {screen === "settings" && (
        <SettingsScreen
          onBack={() => go("home")}
          onLogout={() => setLogoutVisible(true)}
        />
      )}

      <AppModal
        visible={logoutVisible}
        onClose={() => setLogoutVisible(false)}
      >
        <Text style={styles.modalTitle}>로그아웃 할까요?</Text>

        <Text style={styles.modalDescription}>
          다시 로그인하려면 학번과 비밀번호가 필요해요.
        </Text>

        <View style={styles.modalButtons}>
          <View style={styles.modalButton}>
            <PrimaryButton onPress={() => setLogoutVisible(false)}>
              취소
            </PrimaryButton>
          </View>

          <View style={styles.modalButton}>
            <PrimaryButton onPress={logout}>
              로그아웃
            </PrimaryButton>
          </View>
        </View>
      </AppModal>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  modalTitle: {
    color: COLORS.black,
    fontSize: 17,
    fontWeight: "800",
  },
  modalDescription: {
    marginTop: 8,
    marginBottom: 20,
    color: COLORS.gray,
    fontSize: 13,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 10,
  },
  modalButton: {
    flex: 1,
  },
});