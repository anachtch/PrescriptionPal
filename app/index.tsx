import { View, Text, TextInput, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useFonts, Nunito_700Bold } from '@expo-google-fonts/nunito';

export default function Home() {
  const router = useRouter();

const [fontsLoaded] = useFonts({
  Nunito_700Bold,
});

  const handleLogin = () => {
    // button to home page
    router.push('/homePage');
  };
  return (
    <View style={styles.container}>
  <Image
  source={require('../assets/logo.png')}
  style={styles.logoImage}
  resizeMode="contain"
  />

      <Text style={styles.title}>PrescriptionPal</Text>
      <Text style={{ textAlign: 'center', marginBottom: 10, marginTop: 10, color: '#555', fontFamily: 'Nunito_700Bold', fontSize: 18 }}
      >Never forget your Medication!</Text>


      <TextInput //login with email
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput //typing in password
        placeholder="Password"
        style={styles.input}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Text style={styles.footer}>Sign up</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#ffd7c7', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderColor: '#ed8e9e', 
    borderWidth: 15,
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
    color: '#111',
    fontFamily: 'Nunito_700Bold',
  },
  input: {
    height: 50,
    borderWidth: 2,
    width: 300,
    borderColor: '#d49ca8',
    borderRadius: 25,
    marginBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    fontFamily: 'Nunito_700Bold',
    fontSize: 18,
  },
  button: {
    backgroundColor: '#d49ca8',
    paddingVertical: 14,
    borderRadius: 25,
    marginTop: 10,
    alignItems: 'center',
    fontFamily: 'Nunito_700Bold',
    width: 100,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
   fontFamily: 'Nunito_700Bold',
  },
  footer: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
   fontFamily: 'Nunito_700Bold',

  },

 logoImage: {
    width: 170,      
    height: 170,     
    marginTop: 20, 
    marginBottom: 20,  
    alignSelf: 'center', 
    borderWidth: 3,
    borderStyle: 'dashed',
    borderRadius: 50,
    borderColor: '#d49ca8',
  },

  },
);

