import { View, Text, StyleSheet, Pressable, Switch } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts, Nunito_700Bold } from '@expo-google-fonts/nunito';

const BUTTON_SIZE = 60;


export default function SettingsPage() {
  const router = useRouter();

  // to turn on notifications
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const goBack = () => {
    router.push("/homePage");
  };


  return (
    <View style={styles.container}>
      {/* Back Button */}
      <Pressable style={styles.goBackButton} onPress={goBack}>
        <Text style={styles.goBackText}>←</Text>
      </Pressable>

      {/* Title */}
      <Text style={styles.title}>                   Settings</Text>

      {/* Notification Settings */}
      <View style={styles.settingRow}>
        <Text style={styles.settingText}>Medication Reminders</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

      <View style={styles.reminderRow}>
        <Text style={styles.reminderText}>Use Sound for Reminders</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
        />
      </View>

<View style = {styles.reminderRow}>
    <Text style={styles.reminderText}>Use Vibration for Reminders</Text>
    <Switch 
    value={notificationsEnabled}
    onValueChange={setNotificationsEnabled}
    />
    </View>



      {/* App Info */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>Prescription Pal</Text>
      </View>

        {/*notice */}
      <View style={styles.noticeText}>
        <Text style={styles.noticeText}>Notice: Your data is only used to be remindered of your medication and help you stay organized and motivated. Your data will not be used for any other purpose.</Text>
      </View>

      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eed4c2",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#ed8e9e",
    borderWidth: 15,
  },

  goBackButton: {
    position: "absolute",
    left: 30,
    top: 30,
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: "#d88e92",
    justifyContent: "center",
    alignItems: "center",
  },

  goBackText: {
    color: "#fff",
    fontSize: 30,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#a35666",
    marginBottom: 20,
    marginTop: 150,
    paddingBottom: 20,
    bottom: 150,
    fontFamily: 'Nunito_700Bold',
    borderBottomWidth: 3,
    borderColor: '#d49ca8',
    borderStyle: 'dashed',
    width: 400,
  },

  settingRow: {
    alignItems: "center",
    justifyContent: "space-between",
    width: 280,
    padding: 5,
    backgroundColor: "#fff",
    borderRadius: 25,
    borderWidth: 4,
    borderColor: "#d49ca8",
    marginBottom: 20,
    bottom: 130,
  },

  settingText: {
    fontSize: 18,
    color: "#333",
    fontFamily: 'Nunito_700Bold',
  },

  reminderRow: {
  flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 280,
    padding: 10,
    paddingRight: 10,
    backgroundColor: "#fff",
    borderRadius: 25,
    borderWidth: 4,
    borderColor: "#d49ca8",
    marginBottom: 20,
    bottom: 120,    
  },

  reminderText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'Nunito_700Bold'
  },

  infoBox: {
    marginTop: 40,
    alignItems: "center",
    bottom: 10,
  },

  infoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#a35666",
    top: 150,
    fontFamily: 'Nunito_700Bold',
  },

  noticeText: {
    bottom: 80,
    marginHorizontal: 20,
    fontFamily: 'Nunito_700Bold',
    fontSize: 16,
  }

});