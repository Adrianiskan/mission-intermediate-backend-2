const db = require("../configs/db");

const create = async (productData) => {
    const {id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori} = productData;

    const [result] = await db.execute(`
    INSERT INTO
        produk_kelas (id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori)
    VALUES (?, ?, ?, ?, ?)`
    , [id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori])

    return result.insertId;
};

const getAll = async () => {
    const [rows] = await db.execute("SELECT id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori FROM produk_kelas");
    
    return rows;
};

const getById = async (id) => {
    const [rows] = await db.execute(`SELECT id_produk, nama_produk, deskripsi_produk, harga_produk, id_kategori FROM produk_kelas WHERE id_produk = ?`, [id]);
    
    return rows[0];
};

const productModel = {
    create,
    getAll,
    getById,
};

module.exports = productModel;

