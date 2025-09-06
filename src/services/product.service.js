const productModel = require("../models/product.model");

const create = (productData) => {
    return productModel.create(productData);
};

const getAll = () => {
    return productModel.getAll();
};

const getById = (id) => {
    return productModel.getById(id);
};

const productService = {
    create,
    getAll,
    getById,
};

module.exports = productService;