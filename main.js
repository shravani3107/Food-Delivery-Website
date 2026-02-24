var swiper = new Swiper(".mySwiper", {
  loop:true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');

cartIcon.addEventListener('click', ()=> cartTab.classList.add('cart-tab-active'));
closeBtn.addEventListener('click', ()=> cartTab.classList.remove('cart-tab-active'));

let productList = [];
let cartproduct = [];
let price=parseFloat(product.price.replace('₹',''));

const showCards = () =>{

  productList.forEach(product =>{

    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `<div class="card-image">
                <img src="${product.image}" />
              </div>
              <h4>${product.name}</h4>
              <h4 class="price">₹ ${product.price}</h4>
              <a href="#" class="btn card-btn">Add to cart</a>
            </div> `;

    cardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      addTocart(product);


    });
  });

};

const addTocart= (product) =>{

  const existingProduct = cartproduct.find(item => item.id === product.id);

  if(existingProduct){
    alert('Product is already in the cart');
    return;
  }

  cartproduct.push(product);

  let quantity = 1;


  const cartItem = document.createElement('div');
  cartItem.classList.add('item');
  cartItem.innerHTML = `<div class="item-image">
                  <img src="${product.image}">
                </div> 
                <div class="detail">
                  <h4>${product.name}</h4>
                  <h4 class="item-total"> ₹${product.price}.00</h4>
                </div> 
                <div class="flex">
                  <a href="#" class="quantity-btn minus">
                    <i class="fa-solid fa-minus"></i>
                  </a>
                  <h4 class="quantity-value">${quantity}</h4>
                  <a href="#" class="quantity-btn plus">
                    <i class="fa-solid fa-plus"></i>
                  </a>
                </div>`;

  cartList.appendChild(cartItem);

  const plusBtn = cartItem.querySelector('.plus');
  const quantityvalue = cartItem.querySelector('.quantity-value');
  const itemTotal= cartItem.querySelector('.item-total');
  const minusBtn = cartItem.querySelector('.minus');


  plusBtn.addEventListener('click', (e)=>{

    e.preventDefault();
    quantity++;
    quantityvalue.textContent = quantity;
    itemTotal.textContent=`₹ ${(price * quantity).toFixed(2)}`;

  });

  minusBtn.addEventListener('click', (e)=> {
    e.preventDefault();
    if(quantity>1){
    quantity--;
    quantityvalue.textContent = quantity;
    itemTotal.textContent=`₹ ${(price * quantity).toFixed(2)}`;
    }
    else{
      cartItem.remove();
      cartproduct=cartproduct.filter(item => item.id !== product.id);
    }
  })
  
  
  };

const initApp = () =>{

  fetch('products.json').then
  (response => response.json()).then
  (data =>{

    productList = data;
    console.log(productList);
    showCards();

  })

};

initApp();