import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useFonts, Nunito_700Bold } from '@expo-google-fonts/nunito';
import AsyncStorage from '@react-native-async-storage/async-storage';

type PillType = 'pillOne' | 'pillTwo' | 'pillThree';

const BUTTON_SIZE = 60;

export default function AddPill() {
  const router = useRouter();
const [fontsLoaded] = useFonts({
  Nunito_700Bold,
});


  const [selectedPal, setSelectedPal] = useState<PillType | null>(null);
  const [pillName, setPillName] = useState('');
  const [dosage, setDosage] = useState('');

  const pills: { key: PillType; source: any }[] = [
    { key: 'pillOne', source: require('../assets/pillOne.png') },
    { key: 'pillTwo', source: require('../assets/pillTwo.png') },
    { key: 'pillThree', source: require('../assets/pillThree.png') },
  ];

  const goBack = () => router.push('/homePage');

  const next = () => {
    if (!selectedPal || !pillName || !dosage) return;


    // Save pill info for next page
    AsyncStorage.setItem('currentPill', JSON.stringify({
      name: pillName,
      dosage,
      pal: selectedPal,
    })).then(() => router.push('/addPillTwo'));
  

    router.push({
      pathname: '/addPillTwo',
      params: {
        pal: selectedPal,
        name: pillName,
        dosage: dosage,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.goBackButton} onPress={goBack}>
        <Text style={styles.goBackText}>←</Text>
      </Pressable>

      <Text style={styles.title}>Add Pill</Text>
      <Text style={styles.subtitle}>Enter the details of your pill</Text>

      <Text style={styles.question}>Choose your prescription pal:</Text>

      <View style={styles.imageContainer}>
        {pills.map((pill) => (
          <Pressable key={pill.key} onPress={() => setSelectedPal(pill.key)}>
            <Image
              source={pill.source}
              resizeMode="contain"
              style={[styles.pillImage, selectedPal === pill.key && styles.selectedImage]}
            />
          </Pressable>
        ))}
      </View>

      <Text style={styles.question}>Pill Name:</Text>
      <TextInput
        placeholder="Name"
        value={pillName}
        onChangeText={setPillName}
        style={styles.input}
      />

      <Text style={styles.question}>Dosage:</Text>
      <TextInput
        placeholder="50mg, 1 pill, etc."
        value={dosage}
        onChangeText={setDosage}
        style={styles.input}
      />

      <Pressable
        style={[styles.nextButton, (!selectedPal || !pillName || !dosage) && styles.disabledButton]}
        onPress={next}
      >
        <Text style={styles.nextButtonText}>→</Text>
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
    marginBottom: 20,
    marginTop: 30,
    bottom: 90,
    left: 10,
    fontFamily: 'Nunito_700Bold',
  },
  subtitle: { 
    fontSize: 18, 
    textAlign: 'center', 
    color: '#555', 
    marginBottom: 20,
    bottom:80,
    borderBottomWidth: 3,
    borderStyle: 'dashed',
    paddingBottom: 20,
    borderColor: '#d49ca8',
    width: 365, 
    fontFamily: 'Nunito_700Bold',
  },


  question: { 
    fontSize: 22, 
    color: '#333' ,
    textAlign: 'center',
    bottom: 70, 
    fontFamily: 'Nunito_700Bold',
    margin: 10,
    borderBottomWidth: 3,
    borderColor: '#d49ca8',
    borderStyle: 'dashed',
    width: 300,
  },

  imageContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '100%', 
    marginVertical: 20 
  },

  pillImage: { 
    width: 80, 
    height: 80,
    bottom: 70,
  },

  selectedImage: { 
    borderWidth: 4, 
    borderColor: '#b9cde6', 
    borderRadius: 30, 
    backgroundColor: '#e3ecf8' 
  },

  input: { 
    bottom: 70,
    height: 50, 
    width: 300,
    borderWidth: 5, 
    borderColor: '#b9cde6', 
    borderRadius: 25, 
    marginTop: 10, 
    paddingHorizontal: 16, 
    backgroundColor: '#fff',
  },
  goBackButton: { 
    position: 'absolute', 
    left: 30, 
    top: 30, 
    width: BUTTON_SIZE, 
    height: BUTTON_SIZE, 
    borderRadius: BUTTON_SIZE / 2, 
    backgroundColor: '#d88e92', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  goBackText: { 
    fontSize: 30,
    color: '#fff'
   },

  nextButton: { 
    position: 'absolute', 
    bottom: 30, 
    right: 30, 
    backgroundColor: '#d88e92', 
    width: BUTTON_SIZE, 
    height: BUTTON_SIZE, 
    borderRadius: BUTTON_SIZE / 2, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },

  disabledButton: { 
    opacity: 0.5
   },

  nextButtonText: { 
    fontSize: 30, 
    color: '#fff'
   },
});