console.log("Mi primera app en express.js");
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT;
// endpoints
// http://localhost:3000/
app.use(express.json());

app.get('/', (req, res) => {
res.json({
message: '¡Hola! Express funcionando',
timestamp: new Date().toISOString(),
status: 'success'
});
});


// http://localhost:3000/products
const products=require ("./data/productos")
app.get('/products',(req,res)=>{
    res.json({
        message: 'Productos',
        timestamp: new Date().toISOString(),
        status: 'success',
        products: products

    })
})
app.post('/products', (req,res) => { });
 
app.listen(PORT, () => {
console.log(`Servidor en http://localhost:${PORT}`);
});


