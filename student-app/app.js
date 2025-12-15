const express = require('express');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const connectDB = require('./db/connection');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
connectDB();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');

app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.redirect('/students');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
