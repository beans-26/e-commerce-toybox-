import { useEffect, useState } from "react";

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/products/")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    return (
        <div>
            <h2>Products</h2>
            {products.map(p => (
                <p key={p.id}>{p.name} - {p.price}</p>
            ))}
        </div>
    );
}

export default Products;