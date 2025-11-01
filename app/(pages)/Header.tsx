import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from "react-native";
import React, { useRef, useState } from "react";
import { Link } from "react-router-native";
import Toggledata from "./Toggledata";

const Header = () => {
  const [activelink, setactivelink] = useState("home");

  const animation = useRef(new Animated.Value(0)).current
  const [state , setstate ] = useState(true);

  function togle () {
    Animated.spring(animation, {
      toValue : 1,
      useNativeDriver : true
    }).start();
  }

  return (
    <View>
      {/* This view used for the border at the top. */}
      {/* This is used for the navigation [ tit logo navigate, nameof students, burderimage > logout and reciept]*/}
      <View>
        <View style={headerstyle.headercontainer}>
          <Image
            source={{
              uri: "https://play-lh.googleusercontent.com/JPL32EEMtj1ej8E8VjKGsi-uBjcpK-wt6JamZNx8mXoKguEa2U_gNHWGU-VRgpXBbaQ=w480-h960-rw",
            }}
            style={headerstyle.image}
          />
          <View style={headerstyle.infoalign}>
            <Text style={headerstyle.headertext}>MD SHAHID ALI</Text>
            <Text style={headerstyle.headertext}>(0191CS221129)</Text>
          </View>

          {/* hamburger image */}
          <TouchableOpacity onPress={() => {
            setstate(!state);
          }}>
            <Image
            source={{
              uri : "https://cdn-icons-png.flaticon.com/128/14667/14667372.png"
            }}
            style={headerstyle.image}
          />
          </TouchableOpacity>
          <Animated.View style={[headerstyle.toggledata, state=== true && headerstyle.animationtoggledata]}>
            <Toggledata />
          </Animated.View>
        </View>
      </View>


      {/* this is the header navigator */}
      <View style={headerstyle.headernavigator}>
        {/* academic link */}
        <View>
          <Link
            to="/"
            underlayColor="white"
            onPress={() => setactivelink("home")}
            style={{
              borderRadius : 24,
            }}
          >
            <Text
              style={[
                headerstyle.headernavigatortext,
                activelink === "home" && headerstyle.isactive,
              ]}
            >
              Academic
            </Text>
          </Link>
        </View>

        {/* fee link  */}
        <View>
          <Link
            to="/fees"
            underlayColor="white"
            onPress={() => setactivelink("fees")}
          >
            <Text
              style={[
                headerstyle.headernavigatortext,
                activelink === "fees" && headerstyle.isactive,
              ]}
            >
              Fee
            </Text>
          </Link>
        </View>

        {/* facilities link */}
        <View>
          <Link
            to="/facilities"
            underlayColor="White"
            onPress={() => setactivelink("facilities")}
          >
            <Text
              style={[
                headerstyle.headernavigatortext,
                activelink === "facilities" && headerstyle.isactive,
              ]}
            >
              Facilities
            </Text>
          </Link>
        </View>
      </View>
    </View>
  );
};

export default Header;

const headerstyle = StyleSheet.create({
  headercontainer: {
    marginTop: 12,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginBottom: 40,
  },
  image: {
    height: 35,
    width: 35,
    borderRadius: 8,
  },
  headertext: {
    fontSize: 14,
    fontWeight: 800,
  },
  headernavigator: {
    backgroundColor: "white",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginInline: 22,
    paddingInline: 5,
    paddingBlock: 5,
    borderRadius: 50,
    marginBottom: 20,
    elevation: 10,
    shadowColor: "#000000ff",
  },
  headernavigatortext: {
    fontSize: 18,
    fontWeight: 600,
    borderRadius: 24,
    paddingInline: 20,
    paddingBlock: 12,
  },
  infoalign: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  isactive: {
    backgroundColor: "#c20013ff",
    paddingInline: 20,
    color: "white",
    paddingBlock: 12,
  },

  toggledata : {
    position : 'absolute',
    right  : -200,
    top : 40,
    
    
  },
  animationtoggledata : {
    transform: [{translateX : 200}],
    backgroundColor: '#ffdedeff',
    right : 200,
    width : 280,
    height : 120,
    zIndex : 1,
    borderTopLeftRadius : 12,
    borderBottomLeftRadius : 12,
    
  }
});
