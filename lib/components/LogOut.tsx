import { Button, View } from 'react-native'
import React from 'react'
import { usePrivy } from '@privy-io/expo'
import { useRouter } from 'expo-router'

const LogOut = () => {
  const { logout } = usePrivy()
  const router = useRouter();
  const onLogOutPress = async () => {
    await logout()
    router.replace("/sign-in")
  }
  return (
    <View>
      <Button title="Logout" onPress={onLogOutPress} />
    </View>
  )
}

export default LogOut
