import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import imagePath from "../../constants/theme";
const AuthIndex = () => {
    const [isLoding, setIsLoding] = useState(false)

    let navigatio_welcome = () => {
        router.push("/(auth)/Tearm_condition")
    }
    let Loding_timeout = () => {
        setIsLoding(true)
        setTimeout(navigatio_welcome, 3000);
    }
    useEffect(() => {
        // 2 second ke baad loading ko false kar dega
        setTimeout(Loding_timeout, 2000);
    }, []);


    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>

            </View>
            <View style={styles.body}>
                <Image source={imagePath.logo} style={styles.logo} />
                <Text style={styles.whatshap}>WhatShap</Text>
            </View>
            <View style={styles.footer}>

                {isLoding ? (
                    <>
                        <ActivityIndicator size="large" color="#208AEF" />
                        <Text style={styles.lodingtext}>Loding...</Text>

                    </>
                )
                    : (
                        <>
                            <Text style={styles.formtext}>From</Text>
                            <Text style={styles.fbtext}>Facebook</Text>

                        </>
                    )
                }

            </View>
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 70,

    },
    header: {


    },
    body: {
        alignItems: "center",
        gap: 10,
        justifyContent: "center",

    },
    footer: {

        alignItems: "center",

    },
    formtext: {
        fontSize: 12,
        fontWeight: "bold",
    },
    fbtext: {
        fontSize: 15,
        fontWeight: "bold",
    },
    logo: {
        width: 70,
        height: 70,
        resizeMode: "contain",
        borderRadius: 10,


    },
    whatshap: {
        fontSize: 35,
        fontWeight: "bold",
        color: "black",
    },
    lodingtext: {
        fontSize: 15,
        fontWeight: "bold",
        color: "black",
    },

})

export default AuthIndex;
