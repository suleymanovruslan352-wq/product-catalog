import ProductCard from "./ProductCard";

type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
};

type ProductShelfProps = {
  products: Product[];
  category: string;
};

function ProductShelf( {products, category} : ProductShelfProps) {
    return (
          <>
        <h3>{category}</h3>
        <div>{products.map(item =>
            <ProductCard key={item.id} name={item.name} price={item.price} />
        )}</div>
          </>
    )
}

export default ProductShelf;