import AppColors from "@/app/styles/colors";
import React, { FC, ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface AppSafeViewProps {
  children: ReactNode;
  style?: ViewStyle | ViewStyle[];
}

const AppSafeView: FC<AppSafeViewProps> = ({ children, style }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, style]}>{children}</View>
    </SafeAreaView>
  );
};

export default AppSafeView;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.backgroundPrimary,
    // paddingTop: IsAndroid ? StatusBar.currentHeight || 0 : 0, //Already handled byt safeAreaView
  },
  container: {
    flex: 1,
  },
});
