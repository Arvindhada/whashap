import { Redirect, SplashScreen, Stack } from 'expo-router';
import { useEffect, useState } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // Hide the splash screen after the app is ready
    SplashScreen.hideAsync();
  }, [])

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      {loggedIn ? <Redirect href="/(main)" /> : <Redirect href="/(auth)" />}
    </>
  );
}
