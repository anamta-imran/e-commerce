import Hero from '../components/Hero';
import Card from '../components/Card';

const Home = (props) => {
    const { products } = props;
  return (
    <>
    <Hero/>
    <div className="bg-pink-100 flex gap-6 flex-wrap justify-center p-30">
      {products.map((product) => (
          <Card key={product.id} product={product}/>
      ))}
      </div>
      </> 
    );
};

export default Home