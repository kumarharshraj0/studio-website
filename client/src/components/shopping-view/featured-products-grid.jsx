import { memo } from 'react';
import ProductTile from './product-tile';
import AnimatedHeading from '../common/animated-heading';

function FeaturedProductsGrid({ productList = [], title = 'Featured Products', handleGetProductDetails, handleAddtoCart }) {
  if (!productList || productList.length === 0) {
    return null;
  }

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6">
      <AnimatedHeading 
        text={title} 
        className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center justify-center" 
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {productList.map((product, idx) => (
          <div
            key={product._id}
            className="animate-slide-up hover-lift"
            style={{
              animationDelay: `${idx * 50}ms`
            }}
          >
            <ProductTile product={product} handleGetProductDetails={handleGetProductDetails} handleAddtoCart={handleAddtoCart} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(FeaturedProductsGrid);
