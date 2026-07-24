 require('dotenv').config();
 const express = require('express');
 const app = express();
 const port = 3000;

 app.get('/', (req, res) => {
   res.send('Hello, World!');
 });
 app.get('/twitter', (req, res) => {
   res.send('Twitter API endpoint');
 });
 app.get('/facebook', (req, res) => {
   res.send('<h1>Facebook API endpoint</h1>');
 });
 app.listen(process.env.PORT, () => {
   console.log(`Server is running on http://localhost:${port}`);
 }); 