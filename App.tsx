import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BottomNavigation, Text, PaperProvider } from "react-native-paper";

import VacantesScreen from "./screens/VacantesScreen";
import InfoScreen from "./screens/InfoScreen";

export default function App() {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: "vacantes", title: "Vacantes", focusedIcon: "briefcase" },
    { key: "info", title: "Info", focusedIcon: "account" },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    vacantes: VacantesScreen,
    info: InfoScreen,
  });

  return (
    <PaperProvider>
      <SafeAreaProvider>
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
        />
      </SafeAreaProvider>
    </PaperProvider>
  );
}


