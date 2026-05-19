import { View, Text, SafeAreaView, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 24 }}>
        <Text style={{ fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 16 }}>
          🚀 Добро пожаловать!
        </Text>
        <Text style={{ fontSize: 16, color: "gray", textAlign: "center", marginBottom: 48 }}>
          Быстрые и безопасные поездки
        </Text>
        
        <Link href="/(auth)/sign-in" asChild>
          <TouchableOpacity style={{ backgroundColor: "#0286FF", padding: 16, borderRadius: 12, width: "100%", alignItems: "center", marginBottom: 12 }}>
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>Войти</Text>
          </TouchableOpacity>
        </Link>
        
        <Link href="/(auth)/sign-up" asChild>
          <TouchableOpacity style={{ backgroundColor: "transparent", padding: 16, borderRadius: 12, borderWidth: 2, borderColor: "#0286FF", width: "100%", alignItems: "center" }}>
            <Text style={{ color: "#0286FF", fontSize: 18, fontWeight: "bold" }}>Регистрация</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
