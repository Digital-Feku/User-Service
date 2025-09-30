const express = require('express');
const { Sequelize } = require('sequelize');

const app = express();
app.use(express.json());

const start = async () => {
  try {
    
    app.listen(process.env.PORT || 3000, () => {
      console.log(`Server running on port ${process.env.PORT || 3000}`);
    });
  } catch (error) {
    console.error('Unable to connect to PostgreSQL:', error);
    process.exit(1);
  }
};

start();