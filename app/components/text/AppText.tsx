import { AppColors } from "@/app/styles/colors";
import React, { FC, ReactNode } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
} from "react-native";
import { s } from "react-native-size-matters";

interface AppTextProps extends TextProps {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
  variant?: "bold" | "medium";
}

const AppText: FC<AppTextProps> = ({
  children,
  style,
  variant = "medium",
  ...rest
}) => {
  return (
    <Text {...rest} style={[styles[variant], style]}>
      {children}
    </Text>
  );
};

export default AppText;

const styles = StyleSheet.create({
  bold: {
    fontWeight: "bold",
    fontSize: s(18),
    color: AppColors.black,
  },
  medium: {
    fontWeight: "medium",
    fontSize: s(16),
    color: AppColors.error,
  },
});
