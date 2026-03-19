import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useFonts, Nunito_700Bold } from '@expo-google-fonts/nunito';
import AsyncStorage from '@react-native-async-storage/async-storage'; //to make sure pill data is saved
import { useFocusEffect } from '@react-navigation/native';

type Params = {
  pal?: 'pillOne' | 'pillTwo' | 'pillThree'; // image of pal based on the user's input from addPill button
  name?: string;
  dosage?: string;
  days?: string;
};

const BUTTON_SIZE = 70;

export default function HomePage() {
  const today = new Date();
  const router = useRouter();
  const params = useLocalSearchParams<Params>();

  const [fontsLoaded] = useFonts({
    Nunito_700Bold,
  });

  const [pal, setPal] = useState<Params['pal']>(params.pal);
  const [name, setName] = useState<string | undefined>(params.name);
  const [dosage, setDosage] = useState<string | undefined>(params.dosage);
  const [days, setDays] = useState<string[] | undefined>(
    params.days ? JSON.parse(params.days) : undefined
  );

  const [showDetails, setShowDetails] = useState(false);
  const [showBox, setShowBox] = useState(false);

  const [position, setPosition] = useState({ bottom: 250, left: 250 });

  const todayString = ` ${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;
  const weekString = today.toLocaleDateString('en-US', { weekday: 'long' });

  /* loading the pill into the page */
  useFocusEffect(
    useCallback(() => {
      const loadPill = async () => {
        const data = await AsyncStorage.getItem('currentPill');

        if (data) {
          const pill = JSON.parse(data);

          setPal(pill.pal);
          setName(pill.name);
          setDosage(pill.dosage);

          if (pill.days) {
            setDays(Array.isArray(pill.days) ? pill.days : JSON.parse(pill.days));
          }
        }
      };

      loadPill();
    }, [])
  );

  // making the location of the pill random to avoid overlapping
  useEffect(() => {
    if (pal) {
      const randomOffset = () => Math.floor(Math.random() * 21) - 10;

      setPosition({
        bottom: 250 + randomOffset(),
        left: 250 + randomOffset(),
      });
    }
  }, [pal]);


  // so the font is loaded correctly
  if (!fontsLoaded) return null;

  const toggleDetails = () => setShowDetails(!showDetails);

  const getPalImage = () => {
    switch (pal) {
      case 'pillOne':
        return require('../assets/pillOne.png');
      case 'pillTwo':
        return require('../assets/pillTwo.png');
      case 'pillThree':
        return require('../assets/pillThree.png');
      default:
        return null; //if no pal was selected yet
    }
  };

  const addPillButton = () => router.push('/addPill');
  const calenderButton = () => router.push('/calender');
  const settingsButton = () => router.push('/settings');
  const streakButton = () => setShowBox(true);

  return (
    <View style={styles.container}>
      <View style={styles.bottomBox} />
      <View style={styles.boxTwo} />

      <View style={styles.circleDetail} />
      <View style={styles.circleDetailTwo} />

      <Text style={styles.todayText}>Today's Date: {todayString}</Text>
      <Text style={styles.weekText}>Day of the Week: {weekString}</Text>

      <View style={styles.bottleWrapper}>
        <Pressable style={styles.bottleButton}>
          <Image
            source={require('../assets/pillBottle.png')}
            style={styles.bottleImage}
            resizeMode="contain"
          />
        </Pressable>

        {pal && (
          <Pressable
            onPress={toggleDetails}
            style={{
              position: 'absolute',
              bottom: position.bottom,
              left: position.left,
              zIndex: 30,
            }}
          >
            <Image
              source={getPalImage()}
              style={styles.selectedPal}
              resizeMode="contain"
            />
          </Pressable>
        )}
      </View>

      {showDetails && pal && (
        <View style={styles.detailsContainer}>
          <Text style={styles.detailText}>
            {name && `Name: ${name}\n`}
            {dosage && `Dosage: ${dosage}\n`}
            {days && `Days: ${days.join(', ')}`}
          </Text>
        </View>
      )}

      {pal && showDetails && (
        <Pressable
          style={styles.deleteButton}
          onPress={async () => {
            await AsyncStorage.removeItem('currentPill');
            setPal(undefined);
            setName(undefined);
            setDosage(undefined);
            setDays(undefined);
            setShowDetails(false);
          }}
        >
          <Text style={styles.deleteButtonText}>Delete Pill</Text>
        </Pressable>
      )}

      <Pressable style={styles.addPillButton} onPress={addPillButton}>
        <Text style={styles.addPillButtonText}>+</Text>
      </Pressable>

      <Pressable style={styles.streakButton} onPress={streakButton}>
        <Image
          source={require('../assets/streak.png')}
          style={styles.streakImage}
          resizeMode="contain"
        />
      </Pressable>

      <Pressable style={styles.calenderButton} onPress={calenderButton}>
        <Image
          source={require('../assets/calender.png')}
          style={styles.calenderImage}
          resizeMode="contain"
        />
      </Pressable>

      <Pressable style={styles.settingsButton} onPress={settingsButton}>
        <Image
          source={require('../assets/settings.png')}
          style={styles.settingsImage}
          resizeMode="contain"
        />
      </Pressable>

      <Text style={styles.title}>Prescription Pal</Text>

      <Text style={styles.buttonTextPill}>Add Pill</Text>
      <Text style={styles.buttonTextStreak}>Streak</Text>
      <Text style={styles.buttonTextCalender}>Calendar</Text>
      <Text style={styles.buttonTextSettings}>Settings</Text>

      {showBox && (
        <View style={styles.streakBox}>
          <Text style={styles.streakBoxText}>You are on day 1!</Text>
          <Pressable onPress={() => setShowBox(false)} style={styles.streakBoxClose}>
            <Text style={styles.streakBoxCloseText}>Close</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#eed4c2', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderColor: '#ed8e9e', 
    borderWidth: 15 
  },

  bottomBox: { 
    position: 'absolute',
    bottom: 0, 
    width: '100%', 
    height: 120, 
    backgroundColor: '#cdd7e6', 
    borderTopLeftRadius: 50, 
    borderTopRightRadius: 50, 
    borderWidth: 2, 
    borderColor: '#a35666' 
  
  },
  boxTwo: { 
    position: 'absolute', 
    top: 0, 
    width: '100%', 
    height: 180, 
    backgroundColor: '#cdd7e6', 
    borderBottomLeftRadius: 50, 
    borderBottomRightRadius: 50, 
    borderWidth: 2, 
    borderColor: '#a35666' 
  },
 
  circleDetail: { 
    position: 'absolute', 
    top: 65, 
    left: 20, 
    alignItems: 'center', 
    backgroundColor: '#cdd7e6', 
    width: 25, 
    height: 25, 
    borderRadius: BUTTON_SIZE, 
    borderWidth: 2, 
    borderColor: '#a35666' 
  },

  circleDetailTwo: { 
    position: 'absolute', 
    top: 110, 
    left: 20, 
    alignItems: 'center', 
    backgroundColor: '#cdd7e6', 
    width: 25, 
    height: 25, 
    borderRadius: BUTTON_SIZE, 
    borderWidth: 2, 
    borderColor: '#a35666' 
  },

  bottleWrapper: { 
    justifyContent: 'center', 
    alignItems: 'center' },

  bottleButton: 
  { justifyContent: 'center', 
    alignItems: 'center' },

  bottleImage: { 
    width: 700, 
    height: 700, 
    left: 30, 
    top: 50, 
    zIndex: 4 
  },

  selectedPal: { 
    width: 150, 
    height: 150, 
    zIndex: 30 
  },

  deleteButton: {
  bottom: 120,
  padding: 3,
  backgroundColor: '#f8c6cf',
  borderRadius: 12,
  borderWidth: 3,
  borderColor: '#a35665',
  zIndex: 40,
},
deleteButtonText: {
  color: '#a35665',
  fontWeight: 'bold',
  fontSize: 16,
  textAlign: 'center',
},

  addPillButton: { 
    position: 'absolute', 
    bottom: 35, 
    alignSelf: 'center', 
    width: BUTTON_SIZE, 
    height: BUTTON_SIZE, 
    borderRadius: BUTTON_SIZE / 2, 
    backgroundColor: '#ED8E9E', 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderWidth: 2, 
    borderColor: '#A35666', 
    zIndex: 10 
  },

  addPillButtonText: { 
    color: '#f8c6cf', 
    fontWeight: '500', 
    fontSize: 60, 
    lineHeight: 65 
  },

  streakButton: 
  { position: 'absolute', 
    left: 25, 
    bottom: 15 
  },

  streakImage: { 
    width: 200, 
    height: 200, 
    right: 50, 
    top: 40 
  },

  calenderButton: { 
    position: 'absolute', 
    right: 20, 
    bottom: 20 
  },

  calenderImage: { 
    width: 130, 
    height: 130, 
    left: 20, 
    top: 15 
  },

  buttonTextPill: { 
    position: 'absolute', 
    fontSize: 16, 
    color: '#333', 
    bottom: 10, 
    fontFamily: 'Nunito_700Bold', 
  },

  buttonTextStreak: { 
    position: 'absolute', 
    fontSize: 16, 
    color: '#333', 
    bottom: 10, 
    left: 40, 
    fontFamily: 'Nunito_700Bold', 
  },

  buttonTextCalender: { 
    position: 'absolute', 
    fontSize: 16, 
    color: '#333', 
    bottom: 10, 
    right: 35, 
    fontFamily: 'Nunito_700Bold', 
  },

  buttonTextSettings: { 
    position: 'absolute', 
    fontSize: 16, 
    color: '#333', 
    top: 240, 
    right: 15, 
    fontFamily: 'Nunito_700Bold', 
  },

  detailsContainer: { 
    position: 'absolute', 
    top: 400, 
    alignItems: 'center' 
  },

  detailText: { 
    fontSize: 18, 
    color: '#333', 
    marginVertical: 4, 
    borderWidth: 3, 
    borderColor: '#a35666', 
    borderRadius: 20, 
    padding: 10, 
    left: 70, 
    bottom: 50, 
    backgroundColor: '#f8ccd4', 
    zIndex: 35, 
    fontFamily: 'Nunito_700Bold' 
  },

  settingsButton: { 
    position: 'absolute', 
    top: 30, 
    right: 30, 
    zIndex: 31 
  },

  settingsImage: { 
    width: 70,
    height: 60, 
    left: 20, 
    top: 150 
  },

  title: { 
    position: 'absolute', 
    top: -1, 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#a35666', 
    borderWidth: 2, 
    paddingLeft: 60, 
    paddingRight: 60, 
    borderColor: '#a35666', 
    borderBottomLeftRadius: 10, 
    borderBottomRightRadius: 10, 
    borderStyle: 'dashed', 
    fontFamily: 'Nunito_700Bold' 
  },

  todayText: { 
    position: 'absolute', 
    top: 60, 
    left: 60, 
    fontSize: 22, 
    color: '#a35666', 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    fontFamily: 'Nunito_700Bold', 
    borderBottomWidth: 2, 
    borderBottomColor: '#a35666', 
    borderStyle: 'dashed', 
    zIndex: 31 
  },
 
  weekText: { 
    position: 'absolute', 
    top: 100, 
    fontSize: 22, 
    color: '#a35666', 
    borderRadius: 10, 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    fontFamily: 'Nunito_700Bold', 
    left: 60 
  },

  /* Streak Box */
  streakBox: {
    position: 'absolute',
    bottom: 250,
    left: 60,
    padding: 30,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#d88e92',
    borderRadius: 12,
    alignItems: 'center',
    zIndex: 30,
  },
  streakBoxText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#d88e92',
    marginBottom: 10,
    fontFamily: 'Nunito_700Bold'
  },
  streakBoxClose: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#d88e92',
    borderRadius: 8,
  },
  streakBoxCloseText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
  },
});