import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';
import { useState, createContext, useContext} from 'react'
import {ProductItem} from "@/hooks/useFetch";

type Basket = ProductItem[]

interface IBasketContext {
    basket: Basket;
    addToBasket: (item: ProductItem) => void;
}

export const StoreContext = createContext<IBasketContext | null>(null)

export const useBasket = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useBasket must be used Within BasketProvider');
    }
    return context
}

export default function RootLayout() {
    const [basket, setBasket] = useState<Basket>([])

    const addToBasket = (product: ProductItem) => {
        setBasket(prevBasket => [...prevBasket, product])
    }

  return (
    <StoreContext.Provider value={{basket, addToBasket}}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </StoreContext.Provider>
  );
}
