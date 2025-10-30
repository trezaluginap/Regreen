import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Animated,
  ScrollView,
} from 'react-native';
import {PieChart} from 'react-native-chart-kit';
import {Dimensions} from 'react-native';

const HomeScreen = ({navigation}) => {
  const screenWidth = Dimensions.get('window').width;

  // Data untuk statistik dengan warna yang lebih natural
  const wasteStats = [
    {name: 'Plastik', population: 45, color: '#FF6B6B'}, // Merah untuk plastik
    {name: 'Kertas', population: 25, color: '#4ECDC4'}, // Cyan untuk kertas
    {name: 'Organik', population: 20, color: '#45B7AF'}, // Hijau untuk organik
    {name: 'Logam', population: 10, color: '#96CEB4'}, // Biru muda untuk logam
  ];

  const menuItems = [
    {
      title: 'Kelola Limbah',
      screen: 'WasteManagementScreen',
      image:
        'https://i.pinimg.com/736x/db/01/8e/db018e10d0e9a5f46e52b84fe8166621.jpg',
      color: '#FF6B6B',
    },
    {
      title: 'Pengingat Rutin',
      screen: 'RemindersScreen',
      image:
        'https://i.pinimg.com/474x/d7/25/50/d725501176e26cabd1e1f76f820c2e04.jpg',
      color: '#4ECDC4',
    },
    {
      title: 'Recycle Zone',
      screen: 'RecycleZoneScreen',
      image:
        'https://i.pinimg.com/474x/b0/d2/d5/b0d2d5c6ba78337a77e5ffe980cdcda7.jpg',
      color: '#45B7AF',
    },
    {
      title: 'Statistik',
      screen: 'StatisticsScreen',
      image:
        'https://i.pinimg.com/474x/4f/c6/40/4fc640bbb3667abc13806a5fcd6cdaf1.jpg',
      color: '#96CEB4',
    },
  ];

  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderMenuItem = ({item}) => (
    <TouchableOpacity
      style={[styles.gridItem, {backgroundColor: item.color}]}
      onPress={() => navigation.navigate(item.screen)} // Navigasi ke screen yang sesuai
    >
      <View style={styles.iconContainer}>
        <Image source={{uri: item.image}} style={styles.image} />
      </View>
      <Text style={styles.menuText}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image source={require('../assets/Logo.png')} style={styles.logo} />
          <Text style={styles.headerTitle}>Eco Waste</Text>
          <Text style={styles.headerSubtitle}>
            Mari Kelola Sampah dengan Bijak
          </Text>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Menu Utama</Text>
          <FlatList
            data={menuItems}
            renderItem={renderMenuItem}
            keyExtractor={(item, index) => index.toString()}
            numColumns={2}
            columnWrapperStyle={styles.gridRow}
            nestedScrollEnabled={true}
          />
        </View>

        <View style={styles.statisticsContainer}>
          <Text style={styles.sectionTitle}>Statistik Limbah</Text>
          <View style={styles.chartContainer}>
            <PieChart
              data={wasteStats}
              width={screenWidth - 40}
              height={200}
              chartConfig={{
                backgroundColor: '#ffffff',
                backgroundGradientFrom: '#ffffff',
                backgroundGradientTo: '#ffffff',
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                style: {
                  borderRadius: 16,
                },
              }}
              accessor={'population'}
              backgroundColor={'transparent'}
              paddingLeft={'15'}
              absolute
            />
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#636E72',
    marginTop: 5,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
  menuSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  gridItem: {
    flex: 1,
    margin: 6,
    height: 130,
    maxWidth: '47%',
    borderRadius: 15,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  menuText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  statisticsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chartContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
});

export default HomeScreen;
