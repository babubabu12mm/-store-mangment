import React from "react";
import ProductCard from "./ProductCard";
import { products } from "../data";

const ProductList = () => {
    return ( <
        div style = { styles.grid } > {
            products.map((product) => ( <
                ProductCard key = { product.id }
                product = { product }
                />
            ))
        } <
        /div>
    );
};

const styles = {
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1rem",
        padding: "1rem",
    },
};

export default ProductList;