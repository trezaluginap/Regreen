import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';

const RecycleZoneScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategorySelect = category => {
    setSelectedCategory(category);
  };

  const handleLinkPress = url => {
    Linking.openURL(url); // Membuka URL eksternal di browser perangkat
  };

  const renderTutorial = () => {
    switch (selectedCategory) {
      case 'organik':
        return (
          <View style={styles.tutorial}>
            <Text style={styles.tutorialTitle}>
              Pengelolaan Limbah Organik (Dapur)
            </Text>
            <Text style={styles.tutorialContent}>
              Berikut beberapa panduan yang dapat membantu Anda dalam mengelola
              limbah dapur:
            </Text>
            <View style={styles.linkList}>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.nestle.co.id/kisah/cara-pengolahan-sampah-yang-baik-dan-benar',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  1. Cara Pengolahan Sampah Dapur yang Baik dan Benar
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.greeners.co/limbah/cara-pengolahan-limbah-organik/',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  2. Pengolahan Limbah Organik Menjadi Pupuk Kompos
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.nationalgeographic.co.id/berita/2020/06/mengenal-limbah-organik-dan-bagaimana-cara-pengelolaannya',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  3. Mengenal Limbah Organik dan Cara Pengelolaannya
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case 'anorganik':
        return (
          <View style={styles.tutorial}>
            <Text style={styles.tutorialTitle}>
              Pengelolaan Limbah Anorganik
            </Text>
            <Text style={styles.tutorialContent}>
              Berikut beberapa tutorial tentang pengelolaan limbah anorganik:
            </Text>
            <View style={styles.linkList}>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.kompas.com/sains/read/2021/05/25/163200523/kerajinan-plastik-bekas-bermanfaat',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  1. Kerajinan Plastik Bekas yang Bisa Dibuat di Rumah
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.suara.com/tekno/2020/10/13/102700/mengolah-limbah-plastik-menjadi-sumber-daya-yang-bermanfaat',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  2. Mengolah Limbah Plastik Menjadi Barang Bernilai Ekonomis
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.indozone.id/tech/YAVYpnM/cara-mengolah-limbah-anorganik',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  3. Cara Mengolah Limbah Anorganik di Rumah
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      case 'b3':
        return (
          <View style={styles.tutorial}>
            <Text style={styles.tutorialTitle}>Limbah B3</Text>
            <Text style={styles.tutorialContent}>
              Limbah B3 memerlukan penanganan khusus dan tidak bisa dibuang
              sembarangan. Berikut beberapa panduan:
            </Text>
            <View style={styles.linkList}>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.mongabay.co.id/2020/11/10/mengenal-limbah-b3-dan-cara-penanganannya/',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  1. Mengenal Limbah B3 dan Cara Penanganannya
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.bbc.com/indonesia/indonesia-53346347',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  2. Limbah B3: Dampak Lingkungan dan Cara Mengelolanya
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleLinkPress(
                    'https://www.hukumonline.com/berita/baca/lt5f6c4a34fdbcb/cara-pengelolaan-limbah-b3-sesuai-peraturan-undang-undang/',
                  )
                }>
                <Text style={styles.tutorialLink}>
                  3. Cara Pengelolaan Limbah B3 Sesuai UU
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      default:
        return (
          <Text style={styles.defaultMessage}>
            Pilih kategori limbah untuk melihat tutorial.
          </Text>
        );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recycle Zone</Text>
        <Text style={styles.headerSubtitle}>
          Temukan cara bermanfaat mengelola limbah rumah tangga
        </Text>
      </View>

      <View style={styles.categoryContainer}>
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => handleCategorySelect('organik')}>
          <Text style={styles.categoryText}>Limbah Organik</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => handleCategorySelect('anorganik')}>
          <Text style={styles.categoryText}>Limbah Anorganik</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => handleCategorySelect('b3')}>
          <Text style={styles.categoryText}>Limbah B3</Text>
        </TouchableOpacity>
      </View>

      {renderTutorial()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#636E72',
    marginTop: 5,
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryButton: {
    backgroundColor: '#4ECDC4',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  categoryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tutorial: {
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
  tutorialTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 10,
  },
  tutorialContent: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 10,
  },
  linkList: {
    marginTop: 10,
  },
  tutorialLink: {
    fontSize: 14,
    color: '#4ECDC4',
    textDecorationLine: 'underline',
    marginBottom: 5,
  },
  defaultMessage: {
    textAlign: 'center',
    fontSize: 16,
    color: '#636E72',
  },
});

export default RecycleZoneScreen;
