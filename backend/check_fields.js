const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('.tmp/data.db');

db.all("SELECT * FROM courses LIMIT 1", [], (err, rows) => {
  if (err) {
    console.error("DB Error:", err);
    return;
  }
  console.log("FIRST COURSE FULL FIELDS:", JSON.stringify(rows[0], null, 2));
  db.close();
});
