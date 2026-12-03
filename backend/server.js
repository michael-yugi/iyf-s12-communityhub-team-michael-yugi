require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const connectDB = require('./src/config/database');
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

connectDB();
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
