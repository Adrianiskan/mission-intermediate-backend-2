const productModel = require("../models/product.model");
const productService = require("../services/product.service");

const creat = async (req, res) => {
    try {
        const { id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori } = req.body;

        if (!id_produk || !nama_produk || !deskripsi_produk || !harga_produk || !id_kategori) {
            return res
            .status(400)
            .json({
                succes: false,
                message: "id_produk, nama_produk, deskripsi_produk, harga_produk, and id_kategori are required",
            });
        }

        const productData = req.body;

        const productId = await productService.create(productData);
        productData.productId = productId;

      return res.status(201).json({ succes: true, data: productData });

    } catch (error) {
        console.error("Error creating product: ", error);
        if (error === "ER_DUP_ENTRY") {
            return res.status(409)
            .json({ message: "product with this name already exists." });
        }
        res.status(500)
        .json({ message: "Internal Server Error", error: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productService.getById(id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error("Error fetching product by ID: ", error);
        res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message, succes: false, });
    }
};

const getAll = async (req, res) => {
    try {
        const products = await productService.getAll();
        res.status(200).json({ data: products, succes: false, });
    } catch (error) {
        console.error("Error fetching products by ID: ", error);
        res
        .status(500)
        .json({ message: "Internal Server Error", error: error.message, succes: false, });
    }
};

const productController = {
    creat,
    getProductById,
    getAll,
};

module.exports = productController;