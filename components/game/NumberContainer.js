import { View, Text, StyleSheet } from "react-native";
import Color from "../../Constants/Colors";



function NumberContainer({ children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>{children}</Text>
    </View>
  );
}

export default NumberContainer;

const styles = StyleSheet.create({
  container: {
    borderWidth: 2.2,
    borderColor: Color.Accent500,
    paddingVertical: 18,
    paddingHorizontal: 32,
    marginVertical: 20,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: 'rgba(255,255,255,0.06)',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    shadowOpacity: 0.2,
  },
  numberText: {
    color: Color.Accent500,
    fontSize: 38,
    fontFamily: 'open-sans-bold',
    fontWeight: "900",
    letterSpacing: 1.2,
  },
});