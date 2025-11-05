const { Client } = require('pg');
require('dotenv').config();

const Connect = new Client({
    host:process.env.HOST,
    user:process.env.USER,
    port:process.env.PORT,
    password:process.env.PASSWORD,
    database:process.env.DATABASE
});

(async () => {
    try {
        await Connect.connect();
        console.log("✅ Database Connected Successfully");
    } catch (error) {
        console.error("❌ Database Connection Failed:", error.message);
    }
})();



module.exports = Connect;