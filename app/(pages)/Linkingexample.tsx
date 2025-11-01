import {
  View,
  Text,
  Linking,
  TouchableOpacity,
  StyleSheet,
  Button,
} from "react-native";
import React from "react";

// more about the how linking works.( to open the link on the browser or open the setting, and other thing, here you learn about the how deeplinking works.)

const Linkingexample = () => {
  function openwebsite(websitelink: string) {
    Linking.openURL(websitelink);
  }
  function opensetting() {
    Linking.openSettings();
  }

  return (
    <View>
      <TouchableOpacity
        onPress={() =>
          openwebsite(
            "https://reactnative.dev/docs/linking?syntax=android#open-links-and-deep-links-universal-links"
          )
        }
      >
        <Text style={styles.textedit}>
          Example of Touchable opacity
        </Text>
      </TouchableOpacity>
      <View style={styles.buttonalign}>
        <Button
          onPress={() => openwebsite("https://www.facebook.com")}
          title="Facebook"
        />

        <Button title="Settings" onPress={opensetting} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  textedit: {
    padding: 12,
    borderWidth : 2,
    borderRadius : 12,
    borderColor : 'blue',
    backgroundColor : "black",
    color : 'white',
    margin : 12,
    textAlign : 'center'
  },
  buttonalign: {
    display: "flex",
    flexDirection: "row",
    alignItems : 'center',
    justifyContent : 'center',
    gap : 12,
    paddingBlock : 16
  },
});

export default Linkingexample;
