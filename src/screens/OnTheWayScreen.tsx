import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const OnTheWayScreen = () => {
  const navigation = useNavigation<any>();
  const [isArrived, setIsArrived] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <ImageBackground 
        source={require('../assets/high_res_map.png')} 
        style={styles.mapBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Top Info Bar */}
          <View style={styles.topBar}>
            <View style={styles.addressCard}>
              <Ionicons name="navigate" size={20} color="#000" />
              <View style={styles.addressInfo}>
                 <Text style={styles.label}>Address</Text>
                 <Text style={styles.addressText}>Angelina Paris Cafe</Text>
              </View>
            </View>
          </View>

          {/* Time floating badge */}
          <View style={styles.timeBadgeContainer}>
             <View style={styles.timeBadge}>
               <Ionicons name="time" size={16} color="#FFF" />
               <Text style={styles.timeText}>05:22</Text>
             </View>
          </View>

          {/* Bottom Card */}
          <View style={styles.bottomContainer}>
            <View style={styles.infoCard}>
              
              {/* Driver & Car Header */}
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                   <Text style={styles.carName}>Toyota RAV4</Text>
                   <View style={styles.capacityRow}>
                      <Ionicons name="person" size={14} color="#9E9E9E" />
                      <Text style={styles.capacityText}>4</Text>
                   </View>
                   <View style={styles.driverRow}>
                      <View style={styles.driverAvatar}>
                         <Ionicons name="person" size={16} color="#000" />
                      </View>
                      <Text style={styles.driverName}>Bryan</Text>
                   </View>
                </View>
                
                <View style={styles.carImgContainer}>
                   <Image 
                     source={require('../assets/car toyota 1.png')} 
                     style={styles.carImg}
                     resizeMode="contain"
                   />
                </View>
              </View>

              {/* Status Stats */}
              {isArrived && (
                <View style={styles.statsRow}>
                   <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Distance</Text>
                      <Text style={styles.statValue}>4.8 km</Text>
                   </View>
                   <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Price</Text>
                      <Text style={styles.statValue}>$8.50</Text>
                   </View>
                   <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Arrival</Text>
                      <Text style={styles.statValue}>in 15 min</Text>
                   </View>
                </View>
              )}

              {/* Progress Stepper */}
              <View style={styles.stepper}>
                 {[1, 2, 3].map((_, i) => (
                    <View key={i} style={[styles.stepDot, i === 1 && styles.stepDotActive]} />
                 ))}
              </View>

              {/* Action Buttons */}
              <View style={styles.btnGroup}>
                {isArrived && (
                  <TouchableOpacity 
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('OnTheStreet')}
                    style={styles.findBtn}
                  >
                    <Ionicons name="navigate-circle" size={24} color="#000" style={{ marginRight: 8 }} />
                    <Text style={styles.findBtnText}>Find your taxi</Text>
                  </TouchableOpacity>
                )}

                <TouchableOpacity 
                  onPress={() => setIsArrived(!isArrived)}
                  style={styles.cancelBtn}
                >
                  <Text style={styles.cancelBtnText}>{isArrived ? 'Cancel' : 'Arrived!'}</Text>
                </TouchableOpacity>
              </View>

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
  topBar: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  addressInfo: {
    marginLeft: 12,
  },
  label: {
    color: '#9E9E9E',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  addressText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 16,
  },
  timeBadgeContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  timeBadge: {
    backgroundColor: 'rgba(0,0,0,0.8)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#333333',
  },
  timeText: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginLeft: 8,
  },
  bottomContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  carName: {
    color: '#000000',
    fontSize: 24,
    fontWeight: '900',
  },
  capacityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  capacityText: {
    color: '#9E9E9E',
    marginLeft: 4,
    fontSize: 13,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  driverAvatar: {
    backgroundColor: '#FED215',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverName: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 18,
    marginLeft: 12,
  },
  carImgContainer: {
    alignItems: 'flex-end',
  },
  carImg: {
    width: width * 0.45,
    height: 100,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#9E9E9E',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statValue: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 16,
    marginTop: 2,
  },
  stepper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  stepDot: {
    height: 4,
    width: width * 0.25,
    backgroundColor: '#EEEEEE',
    borderRadius: 2,
    marginHorizontal: 4,
  },
  stepDotActive: {
    backgroundColor: '#FED215',
  },
  btnGroup: {
    width: '100%',
  },
  findBtn: {
    backgroundColor: '#FED215',
    paddingVertical: 18,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FED215',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 16,
  },
  findBtnText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  cancelBtn: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#9E9E9E',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default OnTheWayScreen;
