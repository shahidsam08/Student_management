import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import React from "react";

const Toggledata = () => {
  return (
    <View style={{
      display : 'flex',
      flexDirection : 'column',
      alignItems : 'flex-start',
      justifyContent : 'center',
      padding : 14,
      gap : 20
    }}>
      <TouchableOpacity style={{
        display: 'flex',
        flexDirection : 'row',
        alignItems : 'center',
        justifyContent : "flex-start",
        gap : 10
      }}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/13184/13184712.png",
          }}
          style={{ width: 30, height: 30 }}
        />
        <Text style={togglestyle.textdesign}> All Reciept</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{
        display: 'flex',
        flexDirection : 'row',
        alignItems : 'center',
        justifyContent : "flex-start",
        gap : 10
      }}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/10609/10609328.png",
          }}
          style={{ width: 30, height: 30 }}
        />
        <Text style={togglestyle.textdesign}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Toggledata;


const togglestyle = StyleSheet.create({
  textdesign : {
    fontSize : 20
  }
})