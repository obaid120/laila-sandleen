"use server";

import db from "../../lib/db";


export async function getCategories() {
        console.log("getCategories called");

    const [rows] = await db.query(`
        SELECT *
        FROM categories
        ORDER BY id
    `);

    return rows;
}

export async function getProducts() {

    const [rows] = await db.query(`
        SELECT *
        FROM products
    `);

    return rows;
}

export async function getShopProducts({ categoryId, page = 1, limit = 10 } = {}) {
 
    const offset = (page - 1) * limit;
    const params = [];
    let whereClause = "";
 
    if (categoryId) {
        whereClause = "WHERE category_id = ?";
        params.push(categoryId);
    }
 
    // limit + 1 rows fetch karte hain taake pata chal jaye "hasMore" true hai ya false,
    // bina alag COUNT(*) query chalaye.
    const [rows] = await db.query(
        `
        SELECT *
        FROM products
        ${whereClause}
        ORDER BY id
        LIMIT ? OFFSET ?
        `,
        [...params, limit + 1, offset]
    );
 
    const hasMore = rows.length > limit;
    const products = hasMore ? rows.slice(0, limit) : rows;
 
    return { products, hasMore };
}