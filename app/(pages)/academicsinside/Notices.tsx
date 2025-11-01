import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import React from "react";
import { Link } from "react-router-native";
import { ScrollView } from "react-native";
import { Linking } from "react-native";
import { useState } from "react";

const Notices = () => {
  function openwebsite(website: string) {
    Linking.openURL(website);
  }

  const [refresh, setrefresh] = useState(false);
  return (
    <View>
      <View style={noticestyle.fixedheading}>
        <Link to="/" underlayColor="#fff0f0">
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/128/271/271220.png",
            }}
            style={noticestyle.backlink}
          />
        </Link>
        <Text style={noticestyle.fixedheadertext}>Notice</Text>
        <Text></Text>
      </View>

      {/* This is show the notices share on the website. */}
      <ScrollView>
        {/* first notice. */}
        <View style={noticestyle.messageboxdesing}>
          <Text style={noticestyle.messageheader}>
            NOTICE REGARDING RULES FOR ONLINE ATTENDANCE
          </Text>
          <Text style={noticestyle.messagetext}>
            NOTICE REGARDING RULES FOR ONLINE ATTENDANCE
          </Text>
          <Text style={noticestyle.profname}>PROF. VINITA RAJEEEV</Text>
          <View style={noticestyle.messagebox}>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/747/747310.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>03 Sept, 2025 07:46am</Text>
            </View>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/10009/10009011.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>Download Now</Text>
            </View>
          </View>
        </View>

        {/* second message :  */}
        <View style={noticestyle.messageboxdesing}>
          <Text style={noticestyle.messageheader}>
            EDUCATIONAL TOUR TO RUROPE
          </Text>
          <Text style={noticestyle.messagetext}>
            Exciting Oppurtunity for TIT Technocrats! Join us for an
            unforgettable educational trip to europe - France, Switzerland &
            Italy!. This program offers a perfect mix of learning and
            exploration. Studnent will visit France, Switzerland, and Italy,
            exploring world famous universities, the United Nations, and even
            the Ferrari factory, along with iconic sites like Eiffel Tower.
            Travel is the vest form of education - it builds confidence,
            planning, skills, cultural, understanding and global exposure.This
            journey will give student real-life lessons beyod the classroom
            ,helping them grow personally and professionally.
          </Text>
          <TouchableOpacity
            onPress={() => {
              openwebsite("https://forms.gle/xg6LhTngRh1uVNHe8");
            }}
          >
            <Text style={noticestyle.linkhandle}>Click Here</Text>
          </TouchableOpacity>
          <Text style={noticestyle.profname}>PROF. VINITA RAJEEEV</Text>
          <View style={noticestyle.messagebox}>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/747/747310.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>03 Sept, 2025 07:46am</Text>
            </View>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/10009/10009011.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>Download Now</Text>
            </View>
          </View>
        </View>

        {/* Third message :  */}
        <View style={noticestyle.messageboxdesing}>
          <Text style={noticestyle.messageheader}>
            Academic calender for TIT-Excellence
          </Text>
          <Text style={noticestyle.messagetext}>
            Academic calender for TIT-Excellence
          </Text>
          <Text style={noticestyle.profname}>PROF. VINITA RAJEEEV</Text>
          <View style={noticestyle.messagebox}>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/747/747310.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>21 Aug, 2025 07:16am</Text>
            </View>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/10009/10009011.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>Download Now</Text>
            </View>
          </View>
        </View>
        {/* fourth message  */}
        <View style={noticestyle.messageboxdesing}>
          <Text style={noticestyle.messageheader}>
            Notice Regarding Commencement of Classes
          </Text>
          <Text style={noticestyle.messagetext}>
            Notice Regarding Commencement of Classes
          </Text>
          <Text style={noticestyle.profname}>PROF. VINITA RAJEEEV</Text>
          <View style={noticestyle.messagebox}>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/747/747310.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>06 Aug, 2025 08:23am</Text>
            </View>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/10009/10009011.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>Download Now</Text>
            </View>
          </View>
        </View>

        {/* fifth message  */}
        <View style={noticestyle.messageboxdesing}>
          <Text style={noticestyle.messageheader}>
            List of Students Form not forwaded due to Attendance less than 75%
          </Text>
          <Text style={noticestyle.messagetext}>
            List of Students Form not forwaded due to Attendance less than 75%
          </Text>
          <Text style={noticestyle.profname}>PROF. VINITA RAJEEEV</Text>
          <View style={noticestyle.messagebox}>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/747/747310.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>06 Jun, 2025 12:33am</Text>
            </View>
            <View style={noticestyle.messageitemsalign}>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/10009/10009011.png",
                }}
                style={noticestyle.iconssize}
              />
              <Text>Download Now</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Notices;

const noticestyle = StyleSheet.create({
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

  // message box desing.
  messageboxdesing: {
    padding: 18,
    backgroundColor: "white",
    borderRadius: 12,
    elevation: 6,
    shadowColor: "#000000ff",
    margin: 12,
  },
  iconssize: {
    height: 20,
    width: 20,
  },
  messagebox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 12,
  },
  messageitemsalign: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  messageheader: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 12,
  },
  messagetext: {
    fontSize: 13,
    fontWeight: "light",
    marginBottom: 12,
    lineHeight: 17,
  },
  profname: {
    fontSize: 14,
    fontWeight: "bold",
    color: "purple",
    marginBottom: 12,
  },
  linkhandle: {
    fontSize: 25,
    backgroundColor: "#c20013ff",
    color: "white",
    marginBottom: 12,
    textAlign: "center",
    borderRadius: 12,
    fontWeight: "bold",
  },
});
