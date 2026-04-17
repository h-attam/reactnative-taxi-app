import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Dimensions,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const StartScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="paper-plane" size={24} color="#FED215" />
              <Text style={styles.logoText}>Drive</Text>
            </View>
            <TouchableOpacity style={styles.infoBtn}>
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#FED215"
              />
            </TouchableOpacity>
          </View>

          {/* Hero */}
          <View style={styles.heroContainer}>
            <Text style={styles.title}>Taxi of your dreams</Text>
            <Text style={styles.subtitle}>
              Comfortable rides around the city
            </Text>

            <Image
              source={require('../assets/car.png')}
              style={styles.carImage}
              resizeMode="contain"
            />
          </View>

          {/* Actions */}
          <View style={styles.actionContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('Home')}
              style={styles.primaryBtn}
            >
              <Text style={styles.primaryBtnText}>Open application</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Create new account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    color: '#FED215',
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  infoBtn: {
    backgroundColor: '#1A1A1A',
    padding: 8,
    borderRadius: 20,
  },
  heroContainer: {
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 48,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
  },
  carImage: {
    width: width * 0.9,
    height: width * 0.9,
    marginTop: 20,
  },
  actionContainer: {
    width: '100%',
  },
  primaryBtn: {
    backgroundColor: '#FED215',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#FED215',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  primaryBtnText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryBtn: {
    marginTop: 20,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default StartScreen;
