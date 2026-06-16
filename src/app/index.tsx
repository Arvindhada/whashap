import { Redirect } from 'expo-router';

export default function AppIndex() {
  // App start hone par directly (auth) screen par redirect kar dega
  return <Redirect href="/(auth)" />;
}
