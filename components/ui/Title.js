import { View, Text, StyleSheet} from "react-native";
import Color from "../../Constants/Colors";


function Title({children}) {
    return (
        <View>
            <Text style={styles.title}>{children}</Text>
        </View>
    );
}

export default Title;

const styles = StyleSheet.create({
    title: {
        marginTop: 10,
        fontWeight: '900',
        fontFamily: 'open-sans-bold',
        fontSize: 22,
        color: "white",
        textAlign: 'center',
        borderColor: "white",
        borderWidth: 1.8,
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 999,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
});