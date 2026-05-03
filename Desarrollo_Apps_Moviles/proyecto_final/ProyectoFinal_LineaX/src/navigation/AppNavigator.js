import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import TeamScreen from "../screens/TeamScreen";
import DescriptionScreen from "../screens/DescriptionScreen";
import ComponentsScreen from "../screens/ComponentsScreen";
import FunctionScreen from "../screens/FunctionScreen";
import GalleryScreen from "../screens/GalleryScreen";
import ConclusionsScreen from "../screens/ConclusionsScreen";
import CreditsScreen from "../screens/CreditsScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerStyle: { backgroundColor: "#081120" },
          headerTintColor: "#00ff9f",
          tabBarStyle: {
            backgroundColor: "#081120",
            borderTopColor: "#132033",
            height: 64,
            paddingBottom: 6,
            paddingTop: 6,
          },
          tabBarActiveTintColor: "#00ff9f",
          tabBarInactiveTintColor: "#7f8ea3",
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
          },
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Inicio: "home",
              Equipo: "people",
              Descripción: "document-text",
              Componentes: "construct",
              Función: "git-branch",
              Galería: "images",
              Conclusión: "checkmark-circle",
              Créditos: "information-circle",
            };

            return (
              <Ionicons
                name={icons[route.name] || "ellipse"}
                size={size}
                color={color}
              />
            );
          },
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Equipo" component={TeamScreen} />
        <Tab.Screen name="Descripción" component={DescriptionScreen} />
        <Tab.Screen name="Componentes" component={ComponentsScreen} />
        <Tab.Screen name="Función" component={FunctionScreen} />
        <Tab.Screen name="Galería" component={GalleryScreen} />
        <Tab.Screen name="Conclusión" component={ConclusionsScreen} />
        <Tab.Screen name="Créditos" component={CreditsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}