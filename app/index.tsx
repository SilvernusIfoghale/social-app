import FlashMessage, { showMessage } from "react-native-flash-message";
import AppButton from "./components/buttons/AppButton";
import AppText from "./components/text/AppText";
import AppSafeView from "./components/view/AppSafeView";

export default function Index() {
  return (
    <>
      <FlashMessage position={"top"} />
      <AppSafeView>
        <AppText variant="bold">Bold Text</AppText>
        <AppText variant="medium">Medium Text</AppText>
        <AppButton
          title="Custom Button"
          onPress={() => {
            showMessage({
              message: "Flash Message!!!",
              type: "info",
              color: "#841584",
            });
          }}
        />
      </AppSafeView>
    </>
  );
}
