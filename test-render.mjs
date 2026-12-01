import { ProductData } from './src/lib/data.ts';
const product = ProductData.find(p => p.id === 1);
console.log(product.title);
console.log(product.description.substring(0, 100));
console.log(product.imageUrl);
