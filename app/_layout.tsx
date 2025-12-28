import i18n from '@/language';
import { Stack } from 'expo-router';
import { I18nextProvider } from 'react-i18next';

const InitialLayout = () => {
  const isAuthentificated = true

  return (
    <Stack>
      <Stack.Protected guard={ isAuthentificated }>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={ !isAuthentificated }>
        <Stack.Screen name='index' options={{ headerShown: false }} />
        <Stack.Screen name='auth' options={{ headerShown: false }} />
        <Stack.Screen name='signup' options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  )
}

const RootLayout = () => (
  <I18nextProvider i18n={ i18n }>
      <InitialLayout />
  </I18nextProvider>
)

export default RootLayout
