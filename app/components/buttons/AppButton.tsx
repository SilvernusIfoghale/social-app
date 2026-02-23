import { AppColors } from "@/app/styles/colors";
import React, { FC } from "react";
import { Pressable, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { s, vs } from "react-native-size-matters";
import AppText from "../text/AppText";

interface AppButtonProps {
  title: string;
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
  style?: ViewStyle;
  styleTitle?: TextStyle | TextStyle[];
  disabled?: boolean;
}

const AppButton: FC<AppButtonProps> = ({
  title,
  onPress,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
  style,
  styleTitle,
  disabled = true,
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.buttons,
        {
          opacity: pressed ? 0.5 : 1,
          backgroundColor: disabled ? AppColors.gray3 : backgroundColor,
        },
        style,
      ]}
      disabled={disabled}
    >
      <AppText
        variant="bold"
        style={[styles.textTitle, { color: textColor }, styleTitle]}
      >
        {title}
      </AppText>
    </Pressable>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  buttons: {
    width: "100%",
    height: vs(40),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: s(25),
    alignSelf: "center",
  },
  textTitle: {
    fontSize: s(16),
  },
});
