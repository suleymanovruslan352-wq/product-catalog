
import './App.css'
import ProductShelf from "./components/ProductShelf";

const products = [
  { id: 1, name: "Apple", price: 10, category: "fruits" },
  { id: 2, name: "Orange", price: 9, category: "fruits" },
  { id: 3, name: "Banana", price: 15, category: "fruits" },
  { id: 4, name: "Tomato", price: 5, category: "vegetables" },
  { id: 5, name: "Potato", price: 3, category: "vegetables" }
];

const fruits = products.filter(item => item.category === "fruits");
const vegetables = products.filter(item => item.category === "vegetables");



function App() {

  return (
   <>
    <ProductShelf products={vegetables} category="vegetables" />
    { vegetables.length == 0 && "В этой категории пока нет товаров." }
    <ProductShelf products={fruits} category="Fruits" />
    { fruits.length == 0 && "В этой категории пока нет товаров." }
  </>
  )
}


export default App
