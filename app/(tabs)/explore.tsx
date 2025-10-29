import { Image } from 'expo-image';
import { StyleSheet, Text, View} from 'react-native';


import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import {useBasket} from "@/app/_layout";

export default function TabTwoScreen() {
    const { basket, addToBasket } = useBasket();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
        <Text>Basket</Text>
      {basket.length === 0 && <Text>Basket is empty</Text>}
      {basket && Array.isArray(basket) && (
          basket.map(product => (
              <View key={product.id}>
                  <Text>{product.title}</Text>
                  <Image source={{uri: product.images[0]}} style={{width: 100, height: 100}} />
              </View>
          ))
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
