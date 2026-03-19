import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Calendar } from 'react-native-calendars';

type Params = {
  days?: string;    // JSON string of selected weekdays
  name?: string;    // pill name
  dosage?: string;  // pill dosage
};

const BUTTON_SIZE = 60;

export default function PillCalendarPage() {
  const router = useRouter();
  const { days, name, dosage } = useLocalSearchParams<Params>();

  const selectedDays: string[] = days ? JSON.parse(days) : [];

  // Get current month info
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0-11
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Map full weekday names to numbers
  const weekdayMap: Record<string, number> = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };

  // Make markedDates for the calendar
  const markedDates: Record<string, { customStyles: any; marked?: boolean; dotColor?: string; textColor?: string }> = {};

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const weekdayName = date.toLocaleDateString('en-US', { weekday: 'long' });

    if (selectedDays.includes(weekdayName)) {
      const dateString = date.toISOString().split('T')[0]; // to make into the format yyyy-mm-dd
      markedDates[dateString] = {
        customStyles: {
          container: {
            backgroundColor: '#d88e92',
            borderRadius: 8,
            paddingVertical: 5,
          },
          text: {
            color: '#fff',
            fontWeight: 'bold',
          },
        },
        marked: true,
        dotColor: '#fff',
        textColor: '#fff',
      };
    }
  }
  const goBack = () => router.push('/homePage');

  return (
    <View style={styles.container}>
      {/* Go Back Button */}
      <Pressable style={styles.goBackButton} onPress={goBack}>
        <Text style={styles.goBackText}>←</Text>
      </Pressable>

      {/* Title */}
      <Text style={styles.title}>Your Pill Calendar</Text>

      {/* Calendar */}
      <View style={styles.calendarWrapper}>
        <Calendar
          current={today.toISOString().split('T')[0]}
          markingType={'custom'}
          markedDates={markedDates}
          dayComponent={({ date, state }) => {
            const pillDate = markedDates[date.dateString];
            return (
              <View
                style={[
                  { justifyContent: 'center', alignItems: 'center', width: 70, height: 50 },
                  pillDate?.customStyles?.container,
                ]}
              >
                <Text
                  style={[
                    { fontSize: 14, textAlign: 'center' },
                    pillDate?.customStyles?.text,
                    state === 'disabled' && { color: '#ccc' },
                  ]}
                >
                  {date.day}
                </Text>

                {pillDate && name && dosage && (
                  <Text style={{ fontSize: 10, color: '#fff', textAlign: 'center' }}>
                    {name} ({dosage})
                  </Text>
                )}
              </View>
            );
          }}
        />

        <View style={styles.daysContainer}>
          <Text style={styles.daysTitle}>Scheduled Days:</Text>
          <Text style={styles.daysText}>
            {selectedDays.length > 0 ? selectedDays.join(', ') : 'No days selected'}
          </Text>
        </View>
      </View>

      {/* Done Button */}
      <Pressable style={styles.doneButton} onPress={goBack}>
        <Text style={styles.doneText}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eed4c2',
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ed8e9e',
    borderWidth: 15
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
    alignItems: 'center',
  },
  goBackText: { color: '#fff', fontSize: 30 },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Nunito_700Bold',
    left: 35,
    bottom: 30,
    borderBottomWidth: 3,
    borderColor: '#d49ca8',
    borderStyle: 'dashed',
    width: 400,
    paddingBottom: 25,
  },

  doneButton: {
    marginTop: 20,
    backgroundColor: '#d88e92',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    top: 20,
  },

  doneText: {
    fontSize: 18,
    color: '#fff',
    fontFamily: 'Nunito_700Bold'
  },

  calendarWrapper: {
    borderWidth: 4,
    borderColor: '#d49ca8',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    borderStyle: 'dashed',
    padding: 10,
  },

  daysContainer: {
    marginTop: 5,
    alignItems: 'center',
  },

  daysTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#a35666',
    fontFamily: 'Nunito_700Bold',
  },

  daysText: {
    fontSize: 16,
    color: '#333',
    marginTop: 5,
    fontFamily: 'Nunito_700Bold',
  },
});