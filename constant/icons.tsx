import activity from "@/assets/icons/activity.png";
import add from "@/assets/icons/add.png";
import back from "@/assets/icons/back.png";
import home from "@/assets/icons/home.png";
import medium from "@/assets/icons/medium.png";
import menu from "@/assets/icons/menu.png";
import plus from "@/assets/icons/plus.png";
import setting from "@/assets/icons/setting.png";
import wallet from "@/assets/icons/wallet.png";
import talk from "@/assets/icons/talk.svg"
import you from "@/assets/icons/you.svg"
import chat from "@/assets/icons/chats.svg";
import play from "@/assets/icons/play.svg";
import logowithtext from "@/assets/logo-lockup-dark-bg.png"
import logogame from "@/assets/logo-mark-transparent.png"

export const icons = {
    home,
    wallet,
    setting,
    activity,
    add,
    back,
    menu,
    plus,
    medium,
    talk,
    you,
    play,
    chat,
    logowithtext,
    logogame
} as const;

export type IconKey = keyof typeof icons;