import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface BottoncompProps {
    title?: string;
    onPress?: () => void;
}

const Bottoncomp = ({ title, onPress }: BottoncompProps) => {
    return (
        <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8} >
            <Text style={styles.text}>{title || "Agree and continue"}</Text>
        </TouchableOpacity>
    )
}

export default Bottoncomp

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#00A884", // WhatsApp Green
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        width: 320,
        marginTop: 20,
    },
    text: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    }
})