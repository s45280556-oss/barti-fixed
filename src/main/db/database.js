const Database = require('better-sqlite3');
const fs = require('fs'); const path = require('path'); const schema = require('./schema');
let db;
function initDatabase(file){ fs.mkdirSync(path.dirname(file),{recursive:true}); db=new Database(file); db.pragma('journal_mode = WAL'); db.exec(schema); return db; }
function getDb(){ if(!db) throw new Error('Database is not initialized'); return db; }
function backup(destination){ return getDb().backup(destination); }
function restore(source,destination){ if(!fs.existsSync(source)) throw new Error('Backup file not found'); if(db) db.close(); fs.copyFileSync(source,destination); db=new Database(destination); db.pragma('journal_mode = WAL'); db.exec(schema); }
module.exports={initDatabase,getDb,backup,restore};
