import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Feather";

import DashboardScreen from "../screens/DashboardScreen";
import EEGScreen from "../screens/EEGScreen";
import SleepScreen from "../screens/SleepScreen";
import SleepPhasesScreen from "../screens/SleepPhasesScreen";
import SensorsScreen from "../screens/SensorsScreen";
import AlertsScreen from "../screens/AlertsScreen";
import DrivingModeScreen from "../screens/DrivingModeScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#4A90E2",
          tabBarInactiveTintColor: "#9AA4B2",
          tabBarStyle: { backgroundColor: "#FFFFFF" },
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Dashboard: "activity",
              EEG: "trending-up",
              Sleep: "moon",
              Phases: "bar-chart-2",
              Sensors: "cpu",
              Alerts: "alert-triangle",
              Driving: "navigation",
              Settings: "settings",
            };
            return <Icon name={icons[route.name]} size={20} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="EEG" component={EEGScreen} />
        <Tab.Screen name="Sleep" component={SleepScreen} />
        <Tab.Screen name="Phases" component={SleepPhasesScreen} />
        <Tab.Screen name="Sensors" component={SensorsScreen} />
        <Tab.Screen name="Alerts" component={AlertsScreen} />
        <Tab.Screen name="Driving" component={DrivingModeScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
