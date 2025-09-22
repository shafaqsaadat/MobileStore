const products = [
    {
        id:1,
        name: Iphone14,
        price: 320,
        img: './image/image 2.png',
    
    
    },
    {
        id:2,
        name: CoolDark,
        price: 235,
        img: './image/image 2 (6).png',
    
    
    }
]
let cart = {
  items:[],
  total:0,
}
const renderProducts = () => {
    const products = document.querySelector ('.template__product')
    products.innerHTML = ''
    products.forEach((item, index)=> {
        products.innerHTML +=`
        <div class="product text-center my-3">
            <img class="shadow-lg" src="${item.img}" alt="">
            <p>${item.name}
            </p>
            <div class="icons-ranking">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
            </div>
            <div class="product__price d-flex">
              <h1>${item.price}</h1>
              <h4>تومان</h4>
            </div>
            <img class="shadow-lg add__cart" src="./image/Group 8.png" alt="">
          </div>
        </div>
        `
    })
}

const addCart = () =>{
  const cartitems = document.querySelector('.shopping__count')
  cartitems.innerHTML = ''
  if (cart.items.length ===0){
    cartitems.innerHTML = '0'
  }
}

const addtocart = (productIndex) =>{
  const product = products[productIndex]
}
products()
