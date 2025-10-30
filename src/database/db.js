import SQLite from 'react-native-sqlite-storage';

// Initialize or open database
const db = SQLite.openDatabase(
  {name: 'wasteManagement.db', location: 'default'},
  () => console.log('Database opened successfully'),
  error => console.log('Error opening database', error),
);

// Create table for wastes if not exists
const createTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS wastes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      category_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      status TEXT NOT NULL,
      image TEXT
    )
  `;
  db.transaction(tx => {
    tx.executeSql(query, [], () => console.log('Table created successfully'));
  });
};

// Add new waste
const addWaste = (name, description, category_id, date, status, image) => {
  const query =
    'INSERT INTO wastes (name, description, category_id, date, status, image) VALUES (?, ?, ?, ?, ?, ?)';
  db.transaction(tx => {
    tx.executeSql(query, [name, description, category_id, date, status, image]);
  });
};

// Get all wastes by category
const getWastesByCategory = category_id => {
  return new Promise((resolve, reject) => {
    const query = 'SELECT * FROM wastes WHERE category_id = ?';
    db.transaction(tx => {
      tx.executeSql(
        query,
        [category_id],
        (tx, results) => {
          const wastes = [];
          for (let i = 0; i < results.rows.length; i++) {
            wastes.push(results.rows.item(i));
          }
          resolve(wastes);
        },
        error => reject(error),
      );
    });
  });
};

// Delete waste by ID
const deleteWaste = id => {
  const query = 'DELETE FROM wastes WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        query,
        [id],
        () => resolve(),
        error => reject(error),
      );
    });
  });
};

// Update waste
const updateWaste = (id, name, description, category_id, image) => {
  const query =
    'UPDATE wastes SET name = ?, description = ?, category_id = ?, image = ? WHERE id = ?';
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        query,
        [name, description, category_id, image, id],
        () => resolve(),
        error => reject(error),
      );
    });
  });
};

export default {
  createTable,
  addWaste,
  getWastesByCategory,
  deleteWaste,
  updateWaste,
};
