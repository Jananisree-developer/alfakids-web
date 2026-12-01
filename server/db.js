const mysql = require('mysql');
 
async function query(sql) {
  const connection = await mysql.createConnection({
  host     : 'localhost',
  user     : 'root',
  password : '',
  database : 'react'
});
  const [results, ] = await connection.execute(sql);

  return results;
}

module.exports = {
  query
}