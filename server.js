const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json({limit:'50mb'}));

app.get('/', (req,res)=>{
  res.send('Sadaqah Server is running');
});

app.get('/health', (req,res)=>{
  res.json({ok:true});
});

app.post('/render', (req,res)=>{
  res.json({ok:true, message:'Server received request'});
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log('Running on '+PORT));
