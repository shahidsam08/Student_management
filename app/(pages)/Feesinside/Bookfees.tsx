import { ImageBackground, StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { Link } from "react-router-native";

const Bookfees = () => {
  return (
    <View>
      {/* lab manuals, book fees , and others. */}
      <View style={{display : 'flex', flexDirection : 'row',alignItems : 'center', justifyContent : 'space-around'}}>
                <Link to="/fees" underlayColor="#fff0f0">
                  <Image
                    source={{
                      uri: "https://cdn-icons-png.flaticon.com/128/271/271220.png",
                    }}
                  style={{width : 20, height : 20}}
                  />
                </Link>
                <Text style={{fontSize : 20, fontWeight : 800}}>Attendence</Text>
                <Text></Text>
              </View>
      

      <View style={styles.mainbox}>
        <Text style={styles.headingedit}>Lab Manuals Even Sem</Text>
        <View style={styles.datacontainer}>
          <View>
            <Text>Due</Text>
            <Text>Discount</Text>
            <Text>Paid</Text>
            <Text>Balance</Text>
            <Text>Year</Text>
          </View>
          <View>
            <Text>404.00</Text>
            <Text>0.00</Text>
            <Text>0.00</Text>
            <Text>404.00</Text>
            <Text>3</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Bookfees;

const styles = StyleSheet.create({
  mainbox: {
    display: "flex",
    flexDirection: "column",
    gap : 20,
    backgroundColor: "white",
    margin: "5%",
    borderRadius: 12,
    padding: 16,
  },
  datacontainer: {
    display: "flex",
    flexDirection: "row",
    alignItems:'center',
    justifyContent: 'space-between',
  },
  headingedit : {
    fontSize : 18,
    fontWeight : 800,
    textAlign :'center'
  }
});
