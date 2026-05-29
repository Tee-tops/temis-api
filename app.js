const express = require('express');
const app = express();
app.use(express.json());
const fs = require('fs');

const products = JSON.parse(fs.readFileSync('./data/products.json','utf8'))

   app.get('/api/v1/products', (req, res) => {
    res.status(200).json({
        status: 'success',
        results: products.length,
        data: {
            products: products
        }
    });
   });
app.get('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id); 
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            status: 'fail',
            message: 'Product not found'
        });
    }

    res.status(200).json({
        status: 'success',
        data: {
            product: product
        }
    });
});
app.post('/api/v1/products', (req, res) => {
    const newId = products[products.length - 1].id + 1;
    const newProduct = Object.assign({ id: newId }, req.body);

    products.push(newProduct);

    fs.writeFile('./data/products.json', JSON.stringify(products), err => {
        if (err) {
            return res.status(500).json({
                status: 'error',
                message: 'Could not save product to file'
            });
        }
        
        res.status(201).json({
            status: 'success',
            data: {
                product: newProduct
            }
        });
    });
});

app.listen(5000,() => {
    console.log('Server is running on port 5000');
});