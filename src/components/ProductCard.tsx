
type ProductCardProps = {
    name: string;
    price: number;
};

function ProductCard({name, price} : ProductCardProps) 
{
    return (
        <>
            <h4>Название {name}</h4>
            <p>Цена {price}</p>
        </>
    )   
}

export default ProductCard;