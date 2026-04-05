const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('.tmp/data.db');

db.all("SELECT * FROM courses", [], (err, rows) => {
  if (err) {
    console.error("DB Error:", err);
    return;
  }
  console.log("FOUND COURSES:", rows.length);
  rows.forEach(row => {
    console.log(`- ${row.title} (${row.slug})`);
  });
  db.close();
});
