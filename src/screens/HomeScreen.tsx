import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ImageBackground
        source={require('../assets/high_res_map.png')}
        style={styles.mapBackground}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Top Navbar */}
          <View style={styles.navbar}>
            <TouchableOpacity style={styles.navBtn}>
              <Ionicons name="menu-outline" size={24} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.navBtn}>
              <View style={styles.profileIconBg}>
                <Ionicons name="person" size={20} color="#000" />
              </View>
            </TouchableOpacity>
          </View>

          {/* Bottom Content Area */}
          <View style={styles.bottomSection}>
            {/* Search Bar Tray */}
            <TouchableOpacity
              onPress={() => navigation.navigate('Select')}
              activeOpacity={0.9}
              style={styles.searchBar}
            >
              <Ionicons name="location" size={20} color="#000" />
              <Text style={styles.searchText}>Where to?</Text>
              <View style={styles.nowSelector}>
                <Ionicons
                  name="time"
                  size={18}
                  color="#000"
                  style={{ marginRight: 6 }}
                />
                <Text style={styles.nowText}>Now</Text>
                <Ionicons
                  name="chevron-down"
                  size={16}
                  color="#000"
                  style={{ marginLeft: 4 }}
                />
              </View>
            </TouchableOpacity>

            {/* Recommendations */}
            <View style={styles.scrollWrapper}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                <TouchableOpacity style={styles.yellowCard}>
                  <Text style={styles.cardTitle}>Angelina Paris Cafe</Text>
                  <Text style={styles.cardSubtitle}>13 min</Text>
                  <View style={styles.cardFooter}>
                    <View />
                    <Ionicons name="cafe-outline" size={24} color="#000" />
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.whiteCard}>
                  <Text style={styles.cardTitle}>UGC Cine Cité Halles</Text>
                  <Text style={[styles.cardSubtitle, { color: '#9E9E9E' }]}>
                    20 min
                  </Text>
                  <View style={styles.cardFooter}>
                    <Ionicons name="car" size={24} color="#000" />
                    <Ionicons
                      name="videocam-outline"
                      size={24}
                      color="#E0E0E0"
                    />
                  </View>
                </TouchableOpacity>
              </ScrollView>
            </View>

            {/* Footer Navigation Bar */}
            <View style={styles.footerBar}>
              <View style={styles.footerLeft}>
                <View style={styles.locationIconBg}>
                  <Ionicons name="location" size={16} color="#000" />
                </View>
                <Text style={styles.footerTitle}>Places</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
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
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  navBtn: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileIconBg: {
    backgroundColor: '#FED215',
    padding: 4,
    borderRadius: 20,
  },
  bottomSection: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: 30,
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
  },
  searchText: {
    flex: 1,
    marginLeft: 12,
    color: '#9E9E9E',
    fontSize: 16,
    fontWeight: '500',
  },
  nowSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 1,
    borderLeftColor: '#EEEEEE',
    paddingLeft: 12,
  },
  nowText: {
    color: '#000000',
    fontWeight: '700',
  },
  scrollWrapper: {
    height: 140,
    marginBottom: 24,
  },
  scrollContent: {
    paddingHorizontal: 24,
  },
  yellowCard: {
    backgroundColor: '#FED215',
    width: width * 0.45,
    padding: 16,
    borderRadius: 24,
    marginRight: 16,
  },
  whiteCard: {
    backgroundColor: '#FFFFFF',
    width: width * 0.45,
    padding: 16,
    borderRadius: 24,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 14,
  },
  cardSubtitle: {
    color: '#000000',
    fontSize: 12,
    marginTop: 4,
  },
  cardIcon: {
    marginTop: 16,
    alignItems: 'flex-end',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
  },
  footerBar: {
    backgroundColor: '#000000',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 24,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 20,
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIconBg: {
    backgroundColor: '#FED215',
    padding: 6,
    borderRadius: 8,
    marginRight: 12,
  },
  footerTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 18,
  },
});

export default HomeScreen;
