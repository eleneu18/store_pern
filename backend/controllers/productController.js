import { sql } from "../config/db.js"

export const getProducts = async (req, res) => {
    try {

        const products = await sql`
            SELECT * FROM products
            ORDER BY created_at DESC
        `

        res.status(200).json({ success: true, data: products })
    } catch(error) {
        console.log(error)
        res.status(500).json({ message: "internal server error"})
    }
}

export const getProduct = async (req, res) => {
    const { id } = req.params

    try {
        const product = await sql`
            SELECT * FROM products WHERE id=${id}
        `
        res.status(200).json({ data: product[0]})
    } catch(error) {
        console.log(error)
        res.status(500).json({ message: "internal server error"})
    }
}

export const createProduct = async (req, res) => {
    const { name, price, image, } = req.body

    if(!name || !price || !image) {
        return res.status(400).json({message: "all fields are reuired"})
    }

    try {
        const newProduct = await sql`
            INSERT INTO products (name,price,image)
            VALUES (${name},${price},${image})
            RETURNING *
        `
        console.log("new product", newProduct)
        res.status(201).json({ message: "new product has created", data: newProduct[0]})
    } catch(error) {
        console.log(error)
        res.status(500).json({ message: "internal server error"})
    }

}

export const updateProduct = async (req, res) => {
    const { id } = req.params
    const {name, image, price} = req.body
    try {
        const updatedProduct = await sql`
            UPDATE products
            SET name=${name}, price=${price}, image=${image}
            WHERE id=${id}
            RETURNING *
        `
        if(updatedProduct.length === 0){
            res.status(404).json({ message: "not found" })
        }

        res.status(200).json({ message: "updated", data: updatedProduct[0]})

    } catch(error) {
        console.lof(error)
        res.status(500).json({ message: "internal server error"})
    }    
}

export const deleteProduct = async (req, res) => {
    const { id } = req.params

    try {
        const deletedProduct = await sql`
            DELETE FROM products WHERE id=${id} returning *
        `
        if(deletedProduct.length === 0){
            res.status(404).json({ message: "not found" })
        }
        res.status(200).json({ message: "product deleted successfully"})
    } catch(error){
        console.lof(error)
        res.status(500).json({ message: "internal server error"})
    }    
}