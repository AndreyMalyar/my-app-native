import { Image } from 'expo-image';
import {StyleSheet, Text, Pressable, View} from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { link, useRouter} from "expo-router";
import useFetch from '@/hooks/useFetch';
import {useEffect} from "react";
import ProductItemDraw from "@/components/ProductItem";

import { ProductItem } from '@/hooks/useFetch'

export default function HomeScreen() {
    const router = useRouter();
    const{data, isLoading, error, getData} = useFetch()

    useEffect(() => {
        getData({query: 'limit=10'})
    }, []);

    const handleRetry = () => {
        getData({query: 'limit=10'})
    }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/mainBanner.png')}
          style={styles.reactLogo}
        />
      }>
      {isLoading && <Text>Загрузка...</Text>}
      {error && (
        <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Ошибка: проверите соединение с интернетом</Text>
            <Pressable onPress={handleRetry} style={styles.retryButton}>
                <Text style={styles.retryButtonText}>Повторить</Text>
            </Pressable>
        </View>
      )}
      {data && Array.isArray(data) && data.length > 0 && (
          <View style={styles.productContainer}>
              {data.map((product: ProductItem) => (
                  <ProductItemDraw data={product} key={product.id} />
              ))}
          </View>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: '100%',
    top: 0,
    left: 0,
    position: 'absolute',
  },
  errorContainer: {
      padding: 16,
      alignItems: 'center',
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  retryButton: {
      backgroundColor: '#1D3D47',
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 8,
  },
  retryButtonText: {
      color: 'white',
      fontWeight: '600',
  },
  productContainer: {

    gap: 10,
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
