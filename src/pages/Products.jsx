import Container from '../components/Container';
import FilterableProductTable from '../components/FilterableProductTable';

const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
];

function Products() {
  return (
    <Container>
      <div className="page-content">
        <h1>Filterable Product Table</h1>
        <FilterableProductTable products={PRODUCTS} />
      </div>
    </Container>
  );
}

export default Products;

