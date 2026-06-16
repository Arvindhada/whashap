import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Bottoncomp from "../../component/Bottoncomp";
import imagePath from "../../constants/theme";

const Term_condition = () => {
    const router = useRouter();
    const loginpage = () => {
        router.push("/(auth)/Login")
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headertext}>WelCome To WhatShap</Text>
                <Image
                    source={imagePath.welcome}
                    style={styles.image}
                    resizeMode="contain"
                />
                <Text style={styles.policytext}>
                    Read our  <Text style={styles.policy}>Privacy Policy</Text>.
                    Tap “Agree and continue” to accept the <Text style={styles.policy}>Terms of Service</Text>.
                </Text>

                <Bottoncomp title="Agree and continue" onPress={loginpage} />

            </View>
            <View style={styles.bottom}>
                <Text style={styles.formtext}>From</Text>
                <Text style={styles.fbtext}>Facebook</Text>
            </View>

        </SafeAreaView>
    );
};

export default Term_condition;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 70,

    },

    header: {
        justifyContent: "center",
        alignItems: "center",
    },
    bottom: {
        justifyContent: "center",
        alignItems: "center",
    },
    formtext: {
        fontSize: 15,

        color: "gray",

    },
    fbtext: {
        fontSize: 18,
        fontWeight: "bold",

    },
    headertext: {
        fontSize: 35,
        fontWeight: "bold",
        color: "black",

    },
    image: {
        width: 380,
        height: 380,
        marginVertical: 30,
    },
    policytext: {
        color: "gray",
        fontWeight: "bold",
        textAlign: "center",
        alignItems: "center",
        paddingHorizontal: 40,

    },
    policy: {
        color: "#208AEF",
        fontWeight: "bold",
    },
})
