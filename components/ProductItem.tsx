import { Text, View, Image, Pressable, StyleSheet} from "react-native";
import { useRouter } from "expo-router";
import { ProductItem } from '@/hooks/useFetch'


type ProductProps = {
    data: ProductItem
}

const ProductItemDraw = ({data}: ProductProps) => {
    const router = useRouter();
    const navigateToProduct = () => {
        router.navigate(`/(tabs)/product-page/${data.id}`)
    }

    return (
        <Pressable style={styles.box} onPress={navigateToProduct}>
            <Image source={{uri: data.images[0]}} style={styles.image} />
            <View style={styles.textBox}>
                <Text>{data.title}</Text>
                <Text>{data.brand}</Text>
                <Text>${data.price}</Text>
            </View>

        </Pressable>
    )
}

export default ProductItemDraw;

const styles = StyleSheet.create({
    box: {
        borderRadius: 10,
        borderWidth: 1,
        paddingVertical: 10,
        width: '48%',
        borderColor: '#DDDCDB',
        gap: 7
    },
    textBox: {
        paddingHorizontal: 20,
    },
    image: {
        width: '100%',
        aspectRatio: 172/105,
        bottom: 0,
        right: 0,
        borderBottomWidth: 2,
        borderColor: '#DDDCDB',
    }
})
