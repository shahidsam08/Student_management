import { View, Text, StyleSheet, Image } from "react-native";
import React from "react";
import {Link} from 'react-router-native'

// this is the academic page.
const Academic = () => {
  return (
      <View style={styles.container}>
        {/* first box */}
        <Link to='/notice' underlayColor='white' style={styles.linksetting}>
        <View style={styles.boxed}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/9710/9710752.png",
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Notice</Text>
        </View>
        </Link>

        {/* second box */}
        <Link to="/library" underlayColor="white" style={styles.linksetting}>
        <View style={styles.boxed}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/3038/3038168.png",
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Library</Text>
        </View>
        </Link>

        {/* third box */}
        <Link to="/attendance" underlayColor="white" style={styles.linksetting}>
        <View style={styles.boxed}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/3589/3589030.png",
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Attendance</Text>
        </View>
        </Link>

        {/* fourth box */}
        <Link to="/id:admitcard" underlayColor="white" style={styles.linksetting}>
        <View style={styles.boxed}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/16703/16703365.png",
            }}
            style={styles.image}
          />
          <Text style={styles.text}>ID/Admit Cards</Text>
        </View>
        </Link>

        {/* fifth box */}
        <Link to="/timetable" underlayColor="white" style={styles.linksetting}>
        <View style={styles.boxed}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/16502/16502876.png",
            }}
            style={styles.image}
          />
          <Text style={styles.text}>Time Table</Text>
        </View>
        </Link>
      </View>
  );
};

export default Academic;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 16,
  },
  boxed: {
    height: 150,
    width: 150,
    backgroundColor: "white",
    borderRadius: 16,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    elevation: 10,
    shadowColor: "#000000ff",
  },
  image: {
    height: 60,
    width: 60,
  },
  text: {
    fontSize: 17,
    color: "black",
    fontWeight: "bold",
  },
  linksetting : {
    borderRadius : 16
  }
});
