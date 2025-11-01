import { View, Text, StyleSheet,Image } from "react-native";
import React from "react";
import { Link } from "react-router-native";

const Attendance = () => {
  return (
    <View>
      <Text>
        {" "}
        <View style={attendencestyle.fixedheading}>
          <Link to="/" underlayColor="#fff0f0">
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/128/271/271220.png",
              }}
              style={attendencestyle.backlink}
            />
          </Link>
          <Text style={attendencestyle.fixedheadertext}>Attendence</Text>
          <Text></Text>
        </View>
      </Text>
    </View>
  );
};

export default Attendance;

const attendencestyle = StyleSheet.create({
  fixedheading: {
    width: "100%",
    borderRadius: 12,
    padding: 10,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backlink: {
    height: 22,
    width: 22,
  },
  fixedheadertext: {
    fontSize: 25,
    fontWeight: "bold",
    color: "black",
  },
})
