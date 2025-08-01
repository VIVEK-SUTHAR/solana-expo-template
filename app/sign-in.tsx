import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLoginWithOAuth, usePrivy } from "@privy-io/expo";
import { router } from "expo-router";

const SignIn = () => {
  const { isReady } = usePrivy();
  const { login, state } = useLoginWithOAuth()

  const handleTwitterLogin = async () => {
    try {
      await login({ provider: "twitter" }).then((user) => {
        if (user) {
          router.replace("/")
        }
      })
    } catch (err) {
      console.error("Twitter login failed:", err);
    }
  };

  if (!isReady) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (state.status === "done") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>✅ Signed in with Twitter</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TouchableOpacity style={styles.twitterButton} onPress={handleTwitterLogin}>
        <Text style={styles.twitterText}>Sign in with Twitter</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
  },
  twitterButton: {
    backgroundColor: "#1DA1F2",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  twitterText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
