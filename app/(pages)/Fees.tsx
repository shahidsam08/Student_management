import { View, Text, Image, StyleSheet } from "react-native";
import { Link, } from "react-router-native";
import React from "react";

const Fees = () => {
  const totalfees = 6471;
  const attendancepercent = "18%";

  return (
    <View>
      <View style={stylesfee.maincontainer}>
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/3561/3561639.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>Tution Fees</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/tutionfeedetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>View Details</Text>
          </Link>
        </View>

        {/* second box : Bus fees */}
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/16754/16754967.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>Bus Fees</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/tutionfeedetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>View Details</Text>
          </Link>
        </View>

        {/* Third box : Book fees */}
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/2847/2847502.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>Book Fees</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/bookfeesdetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>View Details</Text>
          </Link>
        </View>

        {/* fourth box : training fees */}
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/2763/2763411.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>Training Fees</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/tutionfeedetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>View Details</Text>
          </Link>
        </View>

        {/* fifth box : Uniform fees  */}
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/17519/17519753.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>Uniform Fee</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/tutionfeedetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>View Details</Text>
          </Link>
        </View>

        {/* sixth box  : T-shirt payment */}
        <View style={stylesfee.boxdesign}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/5257/5257674.png",
            }}
            style={stylesfee.photo}
          />
          <Text style={stylesfee.tutionfeestyle}>T-shirt Fee</Text>
          <Text style={stylesfee.totalduesstyle}>
            Total Dues : &#8377; 45000.00
          </Text>
          <Link to="/tutionfeedetails" underlayColor="#f4f0f0ff" style={stylesfee.edit}>
            <Text style={stylesfee.viewdetails}>Pay now</Text>
          </Link>
        </View>
      </View>

      {/* eligible for examination : total fees : attendance percentage {applicable or not sign} */}
      <View style={stylesfee.footercontainer}>
        {/* first part */}
        <View>
          <Text style={stylesfee.footerfirstpart}>Eligible for Examination </Text>
        </View>
        <View style={stylesfee.bottomborder}>

        </View>

            {/* second part */}
        <View style={stylesfee.footersecondpart}>
          <View style={stylesfee.aligntext}>
            <Text style={stylesfee.textbold}>Fee</Text>
            <Text>{totalfees}</Text>
          </View>
          <View style={stylesfee.aligntext}>
            <Text style={stylesfee.textbold}>Attendance</Text>
            <Text>{attendancepercent}</Text>
          </View>
          <View style={stylesfee.notbutton}>
            <Link to='/eligible' underlayColor='#c20013ff'><Text style={stylesfee.notcolorsize}>Not</Text></Link>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Fees;

const stylesfee = StyleSheet.create({
  photo: {
    height: 65,
    width: 65,
  },
  maincontainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
  },
  boxdesign: {
    height: 200,
    width: 150,
    margin: 12,
    backgroundColor: "white",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    elevation: 15,
    shadowColor: "#000000ff",
    borderRadius: 12,
    gap: 8,
  },
  tutionfeestyle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  totalduesstyle: {
    fontSize: 12,
    fontWeight: "bold",
  },
  viewdetails: {
    borderWidth: 1,
    borderColor: "#c20013ff",
    fontSize: 14,
    paddingInline: 20,
    paddingBlock: 3,
    borderRadius: 12,
    color: "#c20013ff",
  },
  edit : {
    borderRadius : 12
  },
  // This is the part of the eligibility or footer box.
  footercontainer : {
    display : 'flex',
    flexDirection : 'column',
    backgroundColor : 'white',
    margin : 14,
    borderRadius : 12,
    padding : 16,
    gap : 25,
    elevation: 15,
    shadowColor: "#000000ff",
  },
  footerfirstpart : {
    fontSize : 18,
    fontWeight : 'bold',
  },
  bottomborder : {
    borderBottomWidth : 1
  },
  footersecondpart : {
    display : 'flex',
    flexDirection : 'row',
    alignItems : 'center',
    justifyContent : 'space-around',
  },
  aligntext :{
    display : 'flex',
    flexDirection : 'column',
    alignItems : 'center',
    justifyContent : 'center'
  },
  textbold : {
    fontSize : 16,
    fontWeight : 'bold'
  },
  notbutton : {
    borderWidth : 2,
    paddingInline : 24,
    paddingBlock : 7,
    borderColor : '#c20013ff',
    backgroundColor : "#c20013ff",
    borderRadius : 20,
  },
  notcolorsize : {
    fontSize : 17,
    color : 'white'
  }
});
