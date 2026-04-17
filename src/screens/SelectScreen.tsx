import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const SelectScreen = () => {
  const navigation = useNavigation<any>();
  const [selectedVehicle, setSelectedVehicle] = useState('Comfort');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ImageBackground
        source={require('../assets/high_res_map.png')}
        style={styles.mapBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Back Button */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
            >
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Bottom Card Area */}
          <View style={styles.bottomCardContainer}>
            <View style={styles.mainCard}>
              {/* Route Input Bar */}
              <View style={styles.routeContainer}>
                <View style={styles.routeItem}>
                  <View style={styles.dot} />
                  <Text style={styles.routeTextInactive}>Hotel Tiquetonne</Text>
                  <TouchableOpacity style={styles.addBtn}>
                    <Ionicons name="add" size={20} color="#000" />
                  </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                <View style={styles.routeItem}>
                  <Ionicons name="navigate" size={16} color="#000" />
                  <Text style={styles.routeTextActive}>
                    Angelina Paris Cafe
                  </Text>
                </View>
              </View>

              {/* Vehicle Selection */}
              <View style={styles.vehicleWrapper}>
                <View style={styles.vehicleCardsRow}>
                  <TouchableOpacity
                    onPress={() => setSelectedVehicle('Comfort')}
                    style={[
                      styles.vehicleCard,
                      selectedVehicle === 'Comfort' &&
                        styles.selectedVehicleCard,
                    ]}
                  >
                    <Image
                      source={require('../assets/car (1).png')}
                      style={styles.vehicleImg}
                      resizeMode="contain"
                    />
                    <Text style={styles.vehicleName}>Comfort</Text>
                    <View style={styles.vehicleMeta}>
                      <Text style={styles.vehicleTime}>3 min</Text>
                      <Ionicons name="person" size={10} color="#9E9E9E" />
                      <Text style={styles.vehicleCap}>4</Text>
                    </View>
                    <Text style={styles.vehiclePrice}>$8.50</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setSelectedVehicle('Delivery')}
                    style={[
                      styles.vehicleCard,
                      selectedVehicle === 'Delivery' &&
                        styles.selectedVehicleCard,
                    ]}
                  >
                    <Image
                      source={require('../assets/yellow car 2 (1).png')}
                      style={styles.vehicleImg}
                      resizeMode="contain"
                    />
                    <Text style={styles.vehicleName}>Delivery</Text>
                    <View style={styles.vehicleMeta}>
                      <Text style={styles.vehicleTime}>4 min</Text>
                      <Ionicons name="cube" size={12} color="#9E9E9E" />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Payment Row */}
              <View style={styles.paymentRow}>
                <View style={styles.paymentMethod}>
                  <Image 
                    source={require('../assets/mastercard.png')} 
                    style={styles.paymentIcon} 
                    resizeMode="contain" 
                  />
                  <Text style={styles.paymentText}>**** 0872</Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.changeText}>Change</Text>
                </TouchableOpacity>
              </View>

              {/* CTA Button */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => navigation.navigate('OnTheWay')}
                style={styles.ctaBtn}
              >
                <Text style={styles.ctaText}>Order now</Text>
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
    backgroundColor: '#F5F5F5',
  },
  mapBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  backBtn: {
    backgroundColor: '#000000',
    padding: 12,
    borderRadius: 30,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  bottomCardContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  mainCard: {
    backgroundColor: '#F8F8F8',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 20,
  },
  routeContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    marginBottom: 20,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#9E9E9E',
    margin: 4,
  },
  routeTextInactive: {
    color: '#9E9E9E',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 12,
  },
  routeTextActive: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 11,
  },
  addBtn: {
    marginLeft: 'auto',
    backgroundColor: '#F5F5F5',
    padding: 2,
    borderRadius: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginLeft: 28,
    marginVertical: 12,
  },
  vehicleWrapper: {
    height: 140,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  vehicleCardsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleCard: {
    flex: 1,
    minWidth: (width - 80) / 2,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 20,
    marginHorizontal: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedVehicleCard: {
    borderColor: '#FED215',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  vehicleImg: {
    width: '100%',
    height: 60,
    marginBottom: 4,
  },
  vehicleName: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 14,
  },
  vehicleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  vehicleTime: {
    color: '#9E9E9E',
    fontSize: 11,
    marginRight: 6,
  },
  vehicleCap: {
    color: '#9E9E9E',
    fontSize: 11,
    marginLeft: 2,
  },
  vehiclePrice: {
    color: '#000000',
    fontWeight: '900',
    fontSize: 13,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    width: 32,
    height: 20,
  },
  paymentText: {
    color: '#000000',
    fontWeight: '700',
    marginLeft: 12,
  },
  changeText: {
    color: '#9E9E9E',
    fontWeight: '500',
  },
  ctaBtn: {
    backgroundColor: '#000000',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default SelectScreen;
