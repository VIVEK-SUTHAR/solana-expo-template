import { ActivityIndicator, StyleSheet, View } from 'react-native'
import React from 'react'

const FullScreenLoader = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator />
    </View>
  )
}

export default FullScreenLoader

const styles = StyleSheet.create({
  container: { flex: 1 }
})
