import { View, StyleSheet } from "react-native";
import React from "react";
import Academic from "../(pages)/Academic";
import Header from "../(pages)/Header";
import { ScrollView } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Route, Routes } from "react-router-native";
import Fees from "./Fees";
import Facilities from "./Facilities";
import Notices from "./academicsinside/Notices";
import Library from "./academicsinside/Library";
import Attendance from "./academicsinside/Attendance";
import { StatusBar } from "expo-status-bar";
import Bookfees from "./Feesinside/Bookfees";

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar translucent={true} />
      <SafeAreaView
        style={{
          backgroundColor: "white",
          flex: 1,
        }}
      >
        <View style={styles2.headersetup}>
          <Header />
        </View>
        <ScrollView>
          <View style={styles2.homesetup}>
            <View>
              <Routes>
                <Route path="/" Component={Academic} />
                <Route path="/fees" Component={Fees} />
                <Route path="/facilities" Component={Facilities} />
                <Route path="/notice" Component={Notices} />
                <Route path="/library" Component={Library} />
                <Route path="/attendance" Component={Attendance} />
                <Route path="/bookfeesdetails" Component={Bookfees} />
              </Routes>
            </View>
          </View>
        </ScrollView>

        {/* Optional: Ensures only one route is rendered at a time */}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default App;

const styles2 = StyleSheet.create({
  homesetup: {
    backgroundColor: "#fff0f0",
    height: "200%",
  },
  headersetup: {
    backgroundColor: "#fff0f0",
  },
});
