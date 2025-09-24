import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('alerts.db');

export const initDatabase = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS alerts (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        category TEXT NOT NULL,
        priority TEXT NOT NULL,
        isActive INTEGER DEFAULT 1,
        scheduleTime TEXT,
        createdAt TEXT NOT NULL,
        updatedAt TEXT
      );`,
      [],
      () => console.log('Database initialized successfully'),
      (_, error) => console.error('Error initializing database:', error)
    );
  });
};

export const getAllAlerts = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM alerts ORDER BY createdAt DESC',
        [],
        (_, { rows }) => resolve(rows._array),
        (_, error) => reject(error)
      );
    });
  });
};

export const insertAlert = (alert) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO alerts (id, title, description, category, priority, isActive, scheduleTime, createdAt) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          alert.id,
          alert.title,
          alert.description,
          alert.category,
          alert.priority,
          alert.isActive ? 1 : 0,
          alert.scheduleTime,
          alert.createdAt
        ],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const updateAlert = (id, updates) => {
  return new Promise((resolve, reject) => {
    const fields = Object.keys(updates).filter(key => key !== 'id');
    const values = fields.map(field => updates[field]);
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    
    db.transaction(tx => {
      tx.executeSql(
        `UPDATE alerts SET ${setClause} WHERE id = ?`,
        [...values, id],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const deleteAlert = (id) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'DELETE FROM alerts WHERE id = ?',
        [id],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const getAlertsByCategory = (category) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM alerts WHERE category = ? ORDER BY createdAt DESC',
        [category],
        (_, { rows }) => resolve(rows._array),
        (_, error) => reject(error)
      );
    });
  });
};
