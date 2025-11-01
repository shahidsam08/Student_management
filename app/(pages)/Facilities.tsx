import { View, Text, Image, StyleSheet } from "react-native";
import React from "react";

const Facilities = () => {
  return (
    <View style={facilitiesstyle.maincontainer}>
      {/* first box : scholarship */}
      <View style={facilitiesstyle.boxcontainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/5609/5609483.png",
          }}
          style={facilitiesstyle.photoedit}
        />
        <Text style={facilitiesstyle.innertextedit}>Scholarship</Text>
      </View>

      {/* second box : medical facility */}
      <View style={facilitiesstyle.boxcontainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/3004/3004458.png",
          }}
          style={facilitiesstyle.photoedit}
        />
        <Text style={facilitiesstyle.innertextedit}>Medical Facility</Text>
      </View>

      {/* Events */}
      <View style={facilitiesstyle.boxcontainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/10691/10691802.png",
          }}
          style={facilitiesstyle.photoedit}
        />
        <Text style={facilitiesstyle.innertextedit}>Events</Text>
      </View>

      {/* Campus drive */}
      <View style={facilitiesstyle.boxcontainer}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/128/5517/5517030.png",
          }}
          style={facilitiesstyle.photoedit}
        />
        <Text style={facilitiesstyle.innertextedit}>Campus Drive</Text>
      </View>
    </View>
  );
};

export default Facilities;

const facilitiesstyle = StyleSheet.create({
  maincontainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
  },
  boxcontainer: {
    height: 170,
    width: 150,
    margin: 12,
    backgroundColor: "white",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 10,
    elevation: 15,
    shadowColor: "#000000ff",
    borderRadius: 12,
    gap: 8,
  },
  photoedit: {
    height: 65,
    width: 65,
  },
  innertextedit: {
    fontSize: 18,
    color: "black",
    fontWeight: "bold",
  },
});
