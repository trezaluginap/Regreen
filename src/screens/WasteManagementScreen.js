import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  RefreshControl,
  ActivityIndicator,
  Modal,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import SQLite from 'react-native-sqlite-storage';

// Color Palette for Waste Management Theme
const COLORS = {
  primary: '#2E7D32',
  background: '#E8F5E9',
  white: '#FFFFFF',
  gray: '#757575',
  lightGray: '#F5F5F5',
  red: '#D32F2F',
  orange: '#F57C00',
};

// Database initialization
const db = SQLite.openDatabase(
  {name: 'wasteManagement.db', location: 'default'},
  () => console.log('Database opened successfully'),
  error => console.log('Error opening database', error),
);

const WasteManagementScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const [orientation, setOrientation] = useState('portrait');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [wasteList, setWasteList] = useState([]);

  const window = useWindowDimensions();
  const categories = [
    {id: 1, name: 'Organik', icon: '🍎'},
    {id: 2, name: 'Anorganik', icon: '♻️'},
    {id: 3, name: 'B3', icon: '☢️'},
  ];

  // Database functions
  const createTable = () => {
    db.transaction(tx => {
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS wastes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT,
          description TEXT,
          category_id INTEGER,
          date TEXT,
          status TEXT,
          image TEXT
        )`,
        [],
        () => console.log('Table created successfully'),
        error => console.log('Error creating table', error),
      );
    });
  };

  const loadWastesByCategory = async categoryId => {
    try {
      setLoading(true);
      return new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'SELECT * FROM wastes WHERE category_id = ? ORDER BY date DESC',
            [categoryId],
            (tx, results) => {
              const rows = results.rows.raw();
              setWasteList(rows);
              setLoading(false);
              resolve(rows);
            },
            (tx, error) => {
              console.error('Error fetching wastes:', error);
              setLoading(false);
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      console.error('Database error:', error);
      setLoading(false);
      Alert.alert('Error', 'Gagal memuat data limbah');
    }
  };

  // Initialize database and load data
  useEffect(() => {
    createTable();
    loadWastesByCategory(selectedCategory);
  }, []);

  useEffect(() => {
    loadWastesByCategory(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const isPortrait = window.height > window.width;
    setOrientation(isPortrait ? 'portrait' : 'landscape');
  }, [window.height, window.width]);

  const AddWasteModal = ({visible, onClose, onSubmit}) => {
    const [formData, setFormData] = useState({
      name: '',
      description: '',
      category_id: 1,
      image:
        'https://cdn.pixabay.com/photo/2016/03/31/20/51/recycling-1295136_1280.png',
    });

    const handleSubmit = () => {
      if (!formData.name || !formData.description) {
        Alert.alert(
          'Validasi Tidak Lengkap',
          'Nama dan deskripsi limbah harus diisi',
          [{text: 'OK', style: 'cancel'}],
        );
        return;
      }

      const date = new Date().toISOString().split('T')[0];
      if (formData.id) {
        // Update data jika ID ada
        db.transaction(tx => {
          tx.executeSql(
            'UPDATE wastes SET name = ?, description = ?, category_id = ?, image = ? WHERE id = ?',
            [
              formData.name,
              formData.description,
              formData.category_id,
              formData.image,
              formData.id,
            ],
            async (tx, results) => {
              if (results.rowsAffected > 0) {
                console.log('Data berhasil diperbarui');
                await loadWastesByCategory(selectedCategory);
                setIsModalVisible(false);
              } else {
                console.error('Gagal memperbarui data');
              }
            },
            error => console.error('Error updating data:', error),
          );
        });
      } else {
        // Tambahkan data baru jika ID tidak ada
        onSubmit(formData);
      }

      setFormData({
        name: '',
        description: '',
        category_id: 1,
        image:
          'https://cdn.pixabay.com/photo/2016/03/31/20/51/recycling-1295136_1280.png',
      });
    };


    return (
      <Modal
        transparent={true}
        visible={visible}
        animationType="slide"
        onRequestClose={onClose}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Tambah Limbah Baru</Text>
            <ScrollView>
              <Text style={styles.inputLabel}>Nama Limbah</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={text => setFormData({...formData, name: text})}
                placeholder="Contoh: Botol Plastik Bekas"
                placeholderTextColor={COLORS.gray}
              />

              <Text style={styles.inputLabel}>Deskripsi</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.description}
                onChangeText={text =>
                  setFormData({...formData, description: text})
                }
                placeholder="Jelaskan jenis dan kondisi limbah"
                placeholderTextColor={COLORS.gray}
                multiline
                numberOfLines={4}
              />

              <Text style={styles.inputLabel}>Kategori Limbah</Text>
              <View style={styles.categorySelector}>
                {categories.map(category => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categorySelectorButton,
                      formData.category_id === category.id &&
                        styles.categorySelectorButtonActive,
                    ]}
                    onPress={() =>
                      setFormData({...formData, category_id: category.id})
                    }>
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text
                      style={[
                        styles.categorySelectorText,
                        formData.category_id === category.id &&
                          styles.categorySelectorTextActive,
                      ]}>
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.modalButtonContainer}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={onClose}>
                  <Text style={styles.modalButtonText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.submitButton]}
                  onPress={handleSubmit}>
                  <Text style={styles.modalButtonText}>Simpan</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    loadWastesByCategory(selectedCategory).finally(() => {
      setRefreshing(false);
    });
  }, [selectedCategory]);

  const handleSubmitWaste = async formData => {
    try {
      setLoading(true);
      const date = new Date().toISOString().split('T')[0];
      
      return new Promise((resolve, reject) => {
        db.transaction(tx => {
          tx.executeSql(
            'INSERT INTO wastes (name, description, category_id, date, status, image) VALUES (?, ?, ?, ?, ?, ?)',
            [formData.name, formData.description, formData.category_id, date, 'Aktif', formData.image],
            async (tx, result) => {
              await loadWastesByCategory(selectedCategory);
              setLoading(false);
              setIsModalVisible(false);
              resolve(result);
            },
            (tx, error) => {
              console.error('Error adding waste:', error);
              setLoading(false);
              reject(error);
            },
          );
        });
      });
    } catch (error) {
      console.error('Database error:', error);
      setLoading(false);
      Alert.alert('Error', 'Gagal menambahkan data limbah');
    }
  };

  const renderWasteItem = ({item}) => (
    <View
      style={[
        styles.wasteItem,
        orientation === 'landscape' && styles.wasteItemLandscape,
      ]}>
      <Image
        source={{uri: item.image}}
        style={styles.wasteImage}
        resizeMode="cover"
      />
      <View style={styles.wasteInfo}>
        <Text style={styles.wasteName}>{item.name}</Text>
        <Text style={styles.wasteDescription}>{item.description}</Text>
        <View style={styles.wasteMetadata}>
          <Text style={styles.wasteDate}>{item.date}</Text>
          <Text
            style={[
              styles.wasteStatus,
              item.status === 'Aktif'
                ? styles.activeStatus
                : styles.inactiveStatus,
            ]}>
            {item.status}
          </Text>
        </View>
        <View style={{flexDirection: 'row', marginTop: 10}}>
          <TouchableOpacity
            style={[styles.modalButton, {marginRight: 5}]}
            onPress={() => handleEditWaste(item)}>
            <Text style={styles.modalButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modalButton, styles.cancelButton]}
            onPress={() => handleDeleteWaste(item.id)}>
            <Text style={styles.modalButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );


  const EmptyListComponent = () => (
    <View style={styles.emptyContainer}>
      <Image
        source={{
          uri: 'https://cdn.pixabay.com/photo/2020/04/29/07/54/environmental-5107742_1280.png',
        }}
        style={styles.emptyImage}
      />
      <Text style={styles.emptyText}>Belum Ada Data Sampah</Text>
      <Text style={styles.emptySubText}>
        Tambahkan data limbah baru untuk memulai pelacakan
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.header,
          orientation === 'landscape' && styles.headerLandscape,
        ]}>
        <Text style={styles.headerText}>Manajemen Limbah</Text>
        <View style={styles.categoryButtons}>
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.selectedButton,
              ]}
              onPress={() => setSelectedCategory(category.id)}>
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.id && styles.selectedButtonText,
                ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View
        style={[
          styles.content,
          orientation === 'landscape' && styles.contentLandscape,
        ]}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setIsModalVisible(true)}
          activeOpacity={0.8}>
          <Text style={styles.addButtonText}>+ Tambah Limbah</Text>
        </TouchableOpacity>

        <FlatList
          data={wasteList}
          renderItem={renderWasteItem}
          keyExtractor={item => item.id.toString()}
          style={styles.list}
          numColumns={orientation === 'landscape' ? 2 : 1}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[COLORS.primary]}
            />
          }
          ListEmptyComponent={EmptyListComponent}
          onEndReachedThreshold={0.5}
        />
      </View>

      <AddWasteModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSubmit={handleSubmitWaste}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 16,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
  },
  headerLandscape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 16,
  },
  categoryButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 4,
  },
  selectedButton: {
    backgroundColor: COLORS.white,
  },
  categoryButtonText: {
    color: COLORS.white,
    fontWeight: '500',
    marginLeft: 5,
  },
  selectedButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  categoryIcon: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  contentLandscape: {
    flexDirection: 'row',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 3,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 16,
  },
  wasteItem: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    marginBottom: 12,
    padding: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wasteItemLandscape: {
    flex: 1,
    margin: 6,
  },
  wasteImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  wasteInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  wasteName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4,
  },
  wasteDescription: {
    fontSize: 14,
    color: COLORS.gray,
  },
  wasteMetadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    alignItems: 'center',
  },
  wasteDate: {
    fontSize: 12,
    color: COLORS.gray,
  },
  wasteStatus: {
    fontSize: 12,
    fontWeight: '500',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  activeStatus: {
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    color: COLORS.primary,
  },
  inactiveStatus: {
    backgroundColor: 'rgba(213, 47, 47, 0.1)',
    color: COLORS.red,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  inputLabel: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 8,
  },
  categorySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categorySelectorButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  categorySelectorButtonActive: {
    backgroundColor: COLORS.primary,
  },
  categorySelectorText: {
    color: COLORS.primary,
    marginLeft: 5,
    fontWeight: '500',
  },
  categorySelectorTextActive: {
    color: COLORS.white,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
  },
  cancelButton: {
    backgroundColor: COLORS.gray,
  },
  modalButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default WasteManagementScreen;