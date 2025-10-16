const express = require('express');
const path = require('path');
const transactionRoutes = require("./routes/Transaction");
const mongoose = require('mongoose');

const app = express();


const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/escrow';
//const MONGO_URI = process.env.MONGO_URI 

mongoose.set('strictQuery', false);

mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log(`✅ MongoDB connected: ${MONGO_URI}`))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err);
        process.exit(1);
    });

mongoose.connection.on('disconnected', () => console.warn('⚠️ MongoDB disconnected'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files (public folder)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware for JSON parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== Routes =====

app.use('/', require('./routes/Index'));
app.use('/transactions', transactionRoutes);


// ===== Start Server =====
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
