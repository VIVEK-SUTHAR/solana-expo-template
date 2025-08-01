import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Button } from "react-native";
import { useEmbeddedSolanaWallet, usePrivy } from "@privy-io/expo";

const SignMessage = () => {
  const { isReady, user } = usePrivy();
  const { wallets } = useEmbeddedSolanaWallet();

  const [signedMessage, setSignedMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignMessage = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const provider = await wallets?.at(0)?.getProvider();

      const message = "Hello from Privy React Native 🚀";

      const signature = await provider?.request({
        method: "signMessage",
        params: {
          message: message
        }
      })
      if (signature?.signature) {
        setSignedMessage(signature?.signature)
      }

    } catch (err) {
      console.error("Failed to sign message:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isReady) {
    return (
      <View style={styles.container}>
        <Text>Loading Privy...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text>You must be signed in to sign a message.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign a Message with Privy</Text>

      <TouchableOpacity style={styles.button} onPress={handleSignMessage} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? "Signing..." : "Sign Message"}</Text>
      </TouchableOpacity>

      {signedMessage && (
        <View>
          <Text style={styles.signature}>Signature: {signedMessage}</Text>
          <Button title="Clear" onPress={() => setSignedMessage(null)} />
        </View>
      )}
    </View>
  );
};

export default SignMessage;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  signature: {
    marginTop: 12,
    fontSize: 14,
    textAlign: "center",
  },
});
