
import { Link, useLocalSearchParams } from "expo-router";
import {Pressable, StyleSheet, Text, View} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useEffect } from "react";
import useFetch, {ProductItem} from "@/hooks/useFetch";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import {Image} from "expo-image";
import {useBasket} from "@/app/_layout";

export  default  function RegisterScreen(){
    const{data, isLoading, error, getData} = useFetch()
    const { id } = useLocalSearchParams<{ id: string }>();
    const { basket, addToBasket } = useBasket();

    useEffect(() => {
        if(id){
            getData({id})
        }
    }, [id]);

    const handleRetry = () => {
        getData({id})
    }

    const onToBag = () => {
        console.log("нажали добавить в корзину")
        if(data && !Array.isArray(data)) {
            addToBasket(data)
        }
    }

    useEffect(() => {
        console.log(basket)
    }, [basket]);

    return (
        <>
            <SafeAreaView edges={['top']} style={styles.header}>
                <Pressable>
                    <Text>←</Text>
                </Pressable>
                <Text style={styles.headerTitle}>I'm the heading</Text>
                <Pressable>
                    <Text>Share</Text>
                </Pressable>
            </SafeAreaView>
            {isLoading && <Text>Загрузка...</Text>}
            {error && (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>Ошибка: проверите соединение с интернетом</Text>
                    <Pressable onPress={handleRetry} style={styles.retryButton}>
                        <Text style={styles.retryButtonText}>Повторить</Text>
                    </Pressable>
                </View>
            )}
            {data && !Array.isArray(data) && (
                <ParallaxScrollView
                    headerBackgroundColor={ {light: '#A1CEDC', dark: '#1D3D47'} }
                    headerImage={
                    <Image
                        source={{uri: data.images[0]}}
                        style={styles.images}
                    />
                    }>
                    <ThemedView style={styles.container}>
                        <ThemedText type="title" style={styles.title}>{data.title}</ThemedText>
                        <ThemedText type="subtitle" style={styles.price}>${data.price}</ThemedText>
                        <View style={styles.infoBox}>
                            <Text style={styles.rating}>⭐ {data.rating} / 5</Text>
                            <Text style={styles.delivery}>⛟   Free Delivery</Text>
                        </View>
                        <ThemedText type="default" style={styles.description} >{data.description}</ThemedText>
                    </ThemedView>
                </ParallaxScrollView>
            )}

            <Pressable style={styles.link} onPress={onToBag}>
                <Text style={styles.linkText}>Add to bag</Text>
            </Pressable>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
    },
    images: {
        width: "100%",
        height: 173,
    },
    title: {
        fontWeight: 700,
        fontSize: 24,
        lineHeight: 28,
        letterSpacing: 0.2,
        color: '#171717',
    },
    price: {
        marginTop: 8,
        fontWeight: 700,
        fontSize: 24,
        lineHeight: 28,
        letterSpacing: 0.2,
        color: '#348352',
    },
    infoBox: {
        marginTop: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 13,
        paddingBottom: 29,
        borderBottomWidth: 2,
        borderBottomColor: "#DDDCDB",

    },
    rating: {
        fontSize: 18,
    },
    delivery: {
      fontSize: 16,
    },
    description: {
        marginTop: 16,
        fontWeight: 400,
        fontSize: 14,
        lineHeight: 21,
        color: '#404040',
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
        width: '90%',
        backgroundColor: '#333333',
        borderRadius: 8,
        alignSelf: "center",
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    linkText: {
      fontSize: 18,
      color: '#fff',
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#DDDCDB',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
    }
})



