const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "gateway01.ap-southeast-1.prod.aws.tidbcloud.com",
  user: "3zLWvtz2HDEvDN3.root",   // cluster-specific user
  password: "jQAnDYKzM1WFIVv4",   // your TiDB password
  database: "Medico",
  port: 4000,
  ssl: {
    rejectUnauthorized: true
  }
});

module.exports = pool.promise();
