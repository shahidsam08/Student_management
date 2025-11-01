import { View, Text, StyleSheet, Image } from "react-native";
import React, { useState } from "react";
import { Link } from "react-router-native";

const Library = () => {
  const [state, setstate] = useState("book");
  const fine = 2000 ;
  return (
    <View>
      <View style={librarystyle.fixedheading}>
        <Link to="/" underlayColor="#fff0f0">
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/271/271220.png",
            }}
            style={librarystyle.backlink}
          />
        </Link>
        <Text style={librarystyle.fixedheadertext}>Library</Text>
        <Text></Text>
      </View>

      <View style={librarystyle.boxcontentcontainer}>
        <View style={librarystyle.boxdesign}>
          <Text
            onPress={() => setstate("book")}
            style={[
              librarystyle.libraryboxtext,
              state === "book" && librarystyle.isactive,
            ]}
          >
            Book
          </Text>
          <Text
            onPress={() => setstate("bookbank")}
            style={[
              librarystyle.libraryboxtext,
              state === "bookbank" && librarystyle.isactive,
            ]}
          >
            Book Bank
          </Text>
        </View>
      </View>

      {/* This container used for the showing the book fine and paynow button. */}
      <View style={librarystyle.boxcontentcontainer}>
        <View style={librarystyle.boxdesign}>
          <View style={librarystyle.boxalign}>
          <Text style={librarystyle.finetext}>Book Fine : </Text>
          <Text style={librarystyle.finetext}>&#8377;{fine}</Text>
        </View>
        <Text style={librarystyle.isactive}>Pay Now</Text>
        </View>
      </View>
      <View style={librarystyle.textnotfound}>
        <Text style={librarystyle.notfoundtext}>No Histor Found</Text>
      </View>
    </View>
  );
};

export default Library;

const librarystyle = StyleSheet.create({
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
  boxcontentcontainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  boxdesign: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "white",
    width: "90%",
    elevation: 7,
    borderRadius: 48,
    paddingBlock: 12,
    marginTop: 24,
  },
  libraryboxtext: {
    paddingInline: 24,
    color: "black",
    paddingBlock: 12,
    borderRadius: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
  isactive: {
    backgroundColor: "#c20013ff",
    paddingInline: 24,
    color: "white",
    paddingBlock: 12,
    borderRadius: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
  boxalign : {
    display : "flex",
    flexDirection : 'column',
    alignItems : 'center',
    justifyContent : 'center',
  },
  finetext : {
    fontSize : 16,
    fontWeight : 'bold'
  },
  textnotfound : {
    display : 'flex',
    flexDirection : 'column',
    alignItems : 'center',
    justifyContent : 'center',
    height: 300,
  },
  notfoundtext : {
    fontSize : 18,
    fontWeight : 'bold'
  }
});
