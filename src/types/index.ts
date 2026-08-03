export type ScreenName =
  | "login"
  | "signup"
  | "nickname"
  | "home"
  | "createRoom"
  | "matchRoom"
  | "addFriend"
  | "matchWait"
  | "matchResult"
  | "chatRoom"
  | "dm"
  | "profileEdit"
  | "savedBars"
  | "settings";

export type HomeTab = "chat" | "match" | "profile";

export interface Profile {
  college: string;
  dept: string;
  gender: string;
}

export interface Room {
  name: string;
  n: number;
  desc?: string;
  time?: string;
  unread?: number;
}

export interface Friend {
  name: string;
  major: string;
  on: boolean;
}