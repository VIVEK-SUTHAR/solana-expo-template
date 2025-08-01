import { Stack } from "expo-router";
import { PrivyProvider } from "@privy-io/expo";
import { PrivyElements } from "@privy-io/expo/ui";
import { APP_ID, CLIENT_ID } from "@/constants/Privy";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <PrivyProvider
        appId={APP_ID}
        clientId={CLIENT_ID}
        config={{
          embedded: {
            solana: {
              createOnLogin: "users-without-wallets"
            }
          }
        }}
      >
        <Stack>
          <Stack.Screen name="index" />
        </Stack>
        <PrivyElements />
      </PrivyProvider>
    </SafeAreaProvider>

  );
}
