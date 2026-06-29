function Product() {
    const items = [
        { id: 1, name: "Arduino Kit", price: 2500 },
        { id: 2, name: "Raspberry Pi", price: 4500 },
        { id: 3, name: "Digital Multimeter", price: 1200 },
        { id: 4, name: "Tool Kit", price: 1800 },
    ];

    return ( <
        div className = "products" > {
            items.map((item) => ( <
                div className = "card"
                key = { item.id } >
                <
                h3 > { item.name } < /h3> <
                p > Price: ₹{ item.price } < /p> <
                button > Add to Cart < /button> < /
                div >
            ))
        } <
        /div>
    );
}

export default Product;