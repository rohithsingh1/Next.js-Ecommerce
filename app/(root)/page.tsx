import { Button } from "@/components/ui/button";
import ProductList from '@/components/shared/product/product-list';
import { getLatestProducts } from '@/lib/actions/product.actions';

export default async function Home() {
  const latestProducts = await getLatestProducts();
  return (
    <div>
      <h2>Home page Prostrore</h2>
      <Button>CLick me</Button>
      <ProductList title='Newest Arrivals' data={ latestProducts } />
    </div>
  );
}

// const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// const Homepage = async () => {
//   await delay(2000);
//   return <>Prostore</>;
// };

// export default Homepage;
