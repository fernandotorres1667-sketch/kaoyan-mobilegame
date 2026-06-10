import "react-native-gesture-handler";

import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { BookOpenCheck, ClipboardList, Crosshair, Home, ScrollText, ShoppingBag, Timer, UserRound } from "lucide-react-native";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import { BossScreen } from "./src/screens/BossScreen";
import { DailyTasksScreen } from "./src/screens/DailyTasksScreen";
import { FocusScreen } from "./src/screens/FocusScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { MainQuestsScreen } from "./src/screens/MainQuestsScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { ShopScreen } from "./src/screens/ShopScreen";
import { StudyReportScreen } from "./src/screens/StudyReportScreen";
import { EventModal } from "./src/components/EventModal";
import { useGameStore } from "./src/store/useGameStore";
import { colors } from "./src/utils/theme";

export type RootTabParamList = {
  Home: undefined;
  DailyTasks: undefined;
  MainQuests: undefined;
  Boss: undefined;
  Focus: undefined;
  Shop: undefined;
  Reports: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  const { isReady, loadGame, events, dismissEvent } = useGameStore();

  useEffect(() => {
    void loadGame();
  }, [loadGame]);

  if (!isReady) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.mutedText,
            tabBarStyle: {
              height: 68,
              paddingBottom: 8,
              paddingTop: 8,
              backgroundColor: "#1A1328",
              borderTopColor: "#4C2F1D"
            },
            tabBarLabelStyle: { fontSize: 10, fontWeight: "800" }
          }}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ title: "首页", tabBarIcon: tabIcon(Home) }} />
          <Tab.Screen name="DailyTasks" component={DailyTasksScreen} options={{ title: "日常", tabBarIcon: tabIcon(ClipboardList) }} />
          <Tab.Screen name="MainQuests" component={MainQuestsScreen} options={{ title: "主线", tabBarIcon: tabIcon(BookOpenCheck) }} />
          <Tab.Screen name="Boss" component={BossScreen} options={{ title: "Boss", tabBarIcon: tabIcon(Crosshair) }} />
          <Tab.Screen name="Focus" component={FocusScreen} options={{ title: "挂机", tabBarIcon: tabIcon(Timer) }} />
          <Tab.Screen name="Shop" component={ShopScreen} options={{ title: "商店", tabBarIcon: tabIcon(ShoppingBag) }} />
          <Tab.Screen name="Reports" component={StudyReportScreen} options={{ title: "战报", tabBarIcon: tabIcon(ScrollText) }} />
          <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "角色", tabBarIcon: tabIcon(UserRound) }} />
        </Tab.Navigator>
      </NavigationContainer>
      <EventModal event={events[0]} onClose={dismissEvent} />
    </>
  );
}

function tabIcon(Icon: typeof Home) {
  return ({ color, size }: { color: string; size: number }) => <Icon color={color} size={size} strokeWidth={2.4} />;
}
