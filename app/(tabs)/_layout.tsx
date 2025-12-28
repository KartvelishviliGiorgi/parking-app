import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Header } from '@/components/Header';
import { useThemeColors } from '@/hooks/useThemeColors';

import HomeIcon from '@/assets/images/navigation/home-icon.svg';
import InfoIcon from '@/assets/images/navigation/info-icon.svg';
import OffersIcon from '@/assets/images/navigation/offers-icon.svg';
import SearchIcon from '@/assets/images/navigation/search-icon.svg';

export default function TabLayout() {
  const { t } = useTranslation()
  const themeColors = useThemeColors();

  return (
    <>
      <Header />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: themeColors.primaryColor,
          headerShown: false
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t('navigation.tabs.home'),
            tabBarIcon: ({ color, size }) => <HomeIcon fill={color} width={ size } height={ size } />
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: t('navigation.tabs.search'),
            tabBarIcon: ({ color, size }) => <SearchIcon fill={color} width={ size } height={ size } />
          }}
        />
        <Tabs.Screen
          name="offers"
          options={{
            title: t('navigation.tabs.offers'),
            tabBarIcon: ({ color, size }) => <OffersIcon fill={color} width={ size } height={ size } />
          }}
        />
        <Tabs.Screen
          name="info"
          options={{
            title: t('navigation.tabs.info'),
            tabBarIcon: ({ color, size }) => <InfoIcon fill={color} width={ size } height={ size } />
          }}
        />
      </Tabs>
    </>
  );
}
