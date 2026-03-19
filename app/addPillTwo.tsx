import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useFonts, Nunito_700Bold } from '@expo-google-fonts/nunito';
import AsyncStorage from '@react-native-async-storage/async-storage'; // to save the user's input

const BUTTON_SIZE = 60;

export default function AddPillTwo() {
  const router = useRouter();
  const { pal, name, dosage } = useLocalSearchParams<{ pal?: string; name?: string; dosage?: string }>();
  const [selectedDays, setSelectedDays] = useState<string[]>([]);


const [fontsLoaded] = useFonts({
  Nunito_700Bold,
});

  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) setSelectedDays(selectedDays.filter(d => d !== day));
    else setSelectedDays([...selectedDays, day]);
  };

  // navigates to HomePage with all data
  const done = () => {
    if (selectedDays.length === 0) return;

    router.push({
      pathname: '/homePage',
      params: {
        pal,
        name,
        dosage,
        days: JSON.stringify(selectedDays),
      },
    });
  };

  const goBack = () => router.push('/addPill');

  return (
    <View style={styles.container}>
      <Pressable style={styles.goBackButton} onPress={goBack}>
        <Text style={styles.goBackText}>←</Text>
      </Pressable>

      <Text style={styles.title}>               Add Pill</Text>
      <Text style={styles.subtitle}>Select the days you want to take your pill</Text>

      <View style={styles.daysContainer}>
        {days.map((day) => (
          <Pressable
            key={day}
            style={[styles.dayButton, selectedDays.includes(day) && styles.selectedDay]}
            onPress={() => toggleDay(day)}
          >
            <Text style={styles.dayText}>{day}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={[styles.doneButton, selectedDays.length === 0 && styles.disabledButton]}
        onPress={done}
      >
        <Text style={styles.doneText}>✓</Text>
      </Pressable>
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

  title: { 
    fontSize: 35, 
    fontWeight: 'bold', 
    color: '#333', 
    marginTop: 30,
    marginBottom: 10,
    paddingBottom: 20,
    bottom: 55,
    fontFamily: 'Nunito_700Bold',
    borderBottomWidth: 3,
    borderColor: '#d49ca8',
    borderStyle: 'dashed',
    width: 400,
  },

  subtitle: { 
    fontSize: 16, 
    textAlign: 'center', 
    color: '#555', 
    marginBottom: 20,
    bottom: 40,
    fontFamily: 'Nunito_700Bold',
  },

  daysContainer: { 
    flexDirection: 'column', 
    alignItems: 'center', 
    marginTop: 15 
  },

  dayButton: { 
    bottom: 30,
    backgroundColor: '#deebff', 
    padding: 10, 
    borderRadius: 20, 
    marginVertical: 6, 
    borderWidth: 3, 
    borderColor: '#b9cde6', 
    width: 220, 
    alignItems: 'center' 
  },

  selectedDay: { 
    borderWidth: 8,
    borderColor: '#9fb9d8'

   },

  dayText: { 
    fontSize: 16, 
    color: '#333', 
    textAlign: 'center',
    fontFamily: 'Nunito_700Bold',
  },

  goBackButton: { 
    position: 'absolute', 
    left: 30, 
    top: 30, 
    width: BUTTON_SIZE, 
    height: BUTTON_SIZE, 
    borderRadius: BUTTON_SIZE/2, 
    backgroundColor: '#d88e92', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  
  goBackText: { 
    fontSize: 30, 
    color: '#fff'
   },
  
  doneButton: { 
    position: 'absolute', 
    bottom: 30, 
    right: 30, 
    width: BUTTON_SIZE, 
    height: BUTTON_SIZE, 
    borderRadius: BUTTON_SIZE/2, 
    backgroundColor: '#d88e92', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  
  disabledButton: { 
    opacity: 0.5
   },
  
  doneText: { 
    fontSize: 28, 
    color: '#fff'
   },
});