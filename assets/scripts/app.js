class Product {
  constructor(title, price, imageUrl, description) {
    this.title = title;
    this.price = price;
    this.imageUrl = imageUrl;
    this.description = description;
  }
}

class ProductItem {
  constructor(product) {
    this.product = product;
  }
  render() {
    const prodEl = document.createElement("li");
      prodEl.className = "product-item";
      prodEl.innerHTML = `
        <div>
          <img src="${this.product.imageUrl}" alt="${this.product.title}">
          <div class="product-item__content">
            <h2>${this.product.title}</h2>
            <h3>$${this.product.price}</h3>
            <p>${this.product.description}</p>
            <button>Add to Cart</button>
          </div>
        </div>`;
    return prodEl;
  }
}

class ProductList {
  productList = [
    new Product(
      'Klawiatura',
      100,
      'https://i.postimg.cc/MTW3zypJ/pexels-marcus-richardson-2157822043-36203655.jpg',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.',
    ),
    new Product(
      'Myszka',
      50,
      'https://i.postimg.cc/pLbZ2Dsg/pexels-bertellifotografia-7172690.jpg',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.',
    ),
    new Product(
      'Monitor',
      200,
      'https://i.postimg.cc/g2sNNxK4/pexels-skylar-kang-6045232.jpg',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.'
    ),
    new Product(
      'Słuchawki KNL',
      40,
      'https://i.postimg.cc/zGFP6tqW/pexels-kindelmedia-7054718.jpg',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.',
    ),
    new Product(
      'Słuchawki OneMinus',
      40,
      'https://i.postimg.cc/zGFP6tqW/pexels-kindelmedia-7054718.jpg',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.',
    )
  ];
  constructor() {}

  render() {
    const renderHook = document.getElementById("app");
    const prodList = document.createElement("ul");
    prodList.className = "product-list";
    for (const prod of this.productList) {
      const prodItem = new ProductItem(prod);
      const prodEl = prodItem.render();
      prodList.append(prodEl);
    }
    renderHook.append(prodList);
  }
}

const productList = new ProductList();
productList.render();
