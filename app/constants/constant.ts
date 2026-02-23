import { Platform } from "react-native";

export const IsAndroid = Platform.OS === "android";
export const IsIos = Platform.OS === "ios";

export default { IsAndroid, IsIos };
