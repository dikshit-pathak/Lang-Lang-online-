const express = require('express');
const app = express();
const port = 3000;

const formData = [];

app.use(express.json());// only parses application/json bodies
// only parses application/x-www-form-urlencoded bodies
// It need for HTML form submission. If you don't use this, req.body will be undefined when you submit the form.
app.use(express.urlencoded({extended: true}));
app.use(express.static('public')); 

app.get('/', (req, res) => {
  res.sendFile('/index.html');
});
// app.get('/success', (req, res) => {
//   res.sendFile('/success.html');
// });

app.post('/submit', (req, res) => {
  formData.push(req.body);
  console.log('Form data received:', req.body);
  res.redirect('/success.html');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});