// Product Model placeholder
// This will be replaced with actual Mongoose model once MongoDB is configured

export class Product {
  constructor(name, price, description, image) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.image = image;
    this.createdAt = new Date();
  }
}

export default Product;
