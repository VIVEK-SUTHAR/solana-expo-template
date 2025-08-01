import { useEffect } from "react";
import { usePrivy } from "@privy-io/expo";
import { Text, View, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import FullScreenLoader from "@/lib/components/loaders/FullScreenLoader";
import SignIn from "./sign-in";
import SignMessage from "@/lib/components/SignMessage";
import LogOut from "@/lib/components/LogOut";

export default function Index() {
  const { isReady, user } = usePrivy();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;

    if (!user) {
      router.replace("/sign-in");
    }
  }, [isReady, user]);

  if (!isReady) return <FullScreenLoader />

  if (user) {
    return (
      <View style={styles.centered}>
        <SignMessage />
        <LogOut />
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  }
})
