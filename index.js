const express = require('express');
const cors = require('cors');
const connectDB = require("./app/config/db");

const app = express();
const port = 6000;

connectDB();

app.use(cors());
app.use(express.json());

app.use('/api/users', require('./app/routes/userRoutes'));
app.use('/api/customers', require('./app/routes/customerRoutes'));
app.use('/api/cases', require('./app/routes/caseRoutes'));

app.listen(port, () => {
    console.log(`🚀 Server running on ${port}`);
});