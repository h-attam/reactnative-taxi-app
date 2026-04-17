import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const OnTheStreetScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      <ImageBackground 
        source={require('../assets/On the street.png')} 
        style={styles.mapBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Top Address Overlay */}
          <View style={styles.topBar}>
            <View style={styles.addressContainer}>
              <Ionicons name="navigate" size={18} color="#000" />
              <View style={styles.addressInfo}>
                 <Text style={styles.label}>Address</Text>
                 <Text style={styles.addressText}>Angelina Paris Cafe</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              onPress={() => navigation.navigate('Home')}
              style={styles.closeBtn}
            >
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* AR Mini Map Window */}
          <View style={styles.miniMap}>
             <ImageBackground 
                source={require('../assets/mini map.png')} 
                style={styles.miniMapImage}
                resizeMode="cover"
             >
                <View style={styles.miniMapCenter}>
                   <View style={styles.locationPulse}>
                      <Ionicons name="location" size={16} color="#000" />
                   </View>
                </View>
             </ImageBackground>
          </View>

          {/* Spacer */}
          <View style={{ flex: 1 }} />

          {/* Bottom Arrival Panel */}
          <View style={styles.bottomPanelContainer}>
             <View style={styles.arrivalPanel}>
                <Text style={styles.arrivalTitle}>2 min right</Text>
                <Text style={styles.arrivalSubtitle}>6 Rue Tiquetonne</Text>
                
                <TouchableOpacity 
                   activeOpacity={0.8}
                   style={styles.navArrow}
                >
                    <Ionicons name="chevron-up" size={32} color="#000" />
                </TouchableOpacity>
             </View>
          </View>

        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  mapBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    paddingHorizontal: 24,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addressContainer: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 20,
    flex: 1,
    marginRight: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  addressInfo: {
    marginLeft: 12,
  },
  label: {
    color: '#9E9E9E',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  addressText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 15,
  },
  closeBtn: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 30,
  },
  miniMap: {
    marginTop: 20,
    marginRight: 24,
    alignSelf: 'flex-end',
    width: width * 0.45,
    height: width * 0.45,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 20,
  },
  miniMapImage: {
    width: '100%',
    height: '100%',
  },
  miniMapCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationPulse: {
    backgroundColor: '#FED215',
    padding: 8,
    borderRadius: 20,
    shadowColor: '#FED215',
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
  bottomPanelContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  arrivalPanel: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 32,
    width: width * 0.85,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 25,
  },
  arrivalTitle: {
    color: '#000000',
    fontSize: 26,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: -1,
  },
  arrivalSubtitle: {
    color: '#9E9E9E',
    fontWeight: '700',
    fontSize: 14,
    marginTop: 4,
  },
  navArrow: {
    marginTop: 20,
    width: 60,
    height: 60,
    backgroundColor: '#FED215',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FED215',
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 10,
  },
});

export default OnTheStreetScreen;
