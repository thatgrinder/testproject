import prisma from '../prismaClient.js';

export const getAllProducts = async(req, res) => {
    try {
        const products = await prisma.product.findMany();
        res.json(products);
    } catch (error) {
        res.status(500).json({error: 'Erreur serveur'});
    }
};

export const getProductById = async(req, res) => {
    try {
        const {id} = req.params;
        // Fix: Changed prismas to prisma
        const product = await prisma.product.findUnique({
            where: { id: parseInt(id) }
        });
        
        if (!product) {
            return res.status(404).json({error: "Product not found"});
        }
        
        res.json(product);
    } catch (error) {
        res.status(500).json({error: "Server error"});
    }
};

export const createProduct  = async(req,res)=>{

    try{
        const { sku ,name , description,quantity, price, imageUrl} = req.body;
        const newProduct = await prisma.product.create({
            data: { sku ,name , description ,quantity: parseInt(quantity),
                price: parseFloat(price), imageUrl}
        })
        res.status(201).json(newProduct)
    }
    catch (error) {
    console.log('Error creating product:', error);
    res.status(500).json({ error: error.message });
}
}

export const deleteProduct  = async(req,res)=>{
    try {
        const {id} = req.params ; 
        const deleteProduct  = await prisma.product.delete({where : {id : parseInt(id)}})
        res.status(200).json({message :'product deleted successfully '})
    }
    catch (error){
        res.status(500).json({error:error.message})

    }
}