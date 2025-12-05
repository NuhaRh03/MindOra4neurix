import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Feather";

import DashboardScreen from "../screens/DashboardScreen";
import EEGScreen from "../screens/EEGScreen";
import SleepScreen from "../screens/SleepScreen";
import SleepPhasesScreen from "../screens/SleepPhasesScreen";
import SensorsScreen from "../screens/SensorsScreen";
import AlertsScreen from "../screens/AlertsScreen";
import DrivingModeScreen from "../screens/DrivingModeScreen";
import FocusLevelScreen from "../screens/FocusLevelScreen";
import SettingsScreen from "../screens/SettingsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "#9AA4B2",
        tabBarIcon: ({ color }) => {
          const icons = {
            Dashboard: "activity",
            EEG: "trending-up",
            Sleep: "moon",
            Phases: "bar-chart-2",
            Sensors: "cpu",
            Alerts: "alert-triangle",
            Driving: "navigation",
            Focus: "target",
            Profile: "user",
            Settings: "settings",
          };
          return <Icon name={icons[route.name]} size={20} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="EEG" component={EEGScreen} />
      <Tab.Screen name="Sleep" component={SleepScreen} />
      <Tab.Screen name="Phases" component={SleepPhasesScreen} />
      <Tab.Screen name="Sensors" component={SensorsScreen} />
      <Tab.Screen name="Alerts" component={AlertsScreen} />
      <Tab.Screen name="Driving" component={DrivingModeScreen} />
      <Tab.Screen name="Focus" component={FocusLevelScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
