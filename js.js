 const products = [
      {id:1,name:"iPhone 16 Pro Max",price:159900,img:"16 mx.jpg"},
      {id:2,name:"iPhone 16 Pro",price:139900,img:"16 pro.jpg"},
      {id:3,name:"iPhone 16",price:79900,img:"16 +.jpg"},
      {id:4,name:"iPhone 16 Plus",price:89900,img:"16.jpg"},
      {id:5,name:"iPhone 15 Pro Max",price:154900,img:"15 mx.jpg"},
      {id:6,name:"iPhone 15 Pro",price:134900,img:"15 pro.jpg"},
      {id:7,name:"iPhone 15",price:79900,img:"15.jpg"},
      {id:8,name:"iPhone 15 Plus",price:89900,img:"15 +.jpg"},
      {id:9,name:"iPhone 14 Pro Max",price:139900,img:"14mx.jpg"},
      {id:10,name:"iPhone 14",price:69900,img:"14.jpg"},
      {id:11,name:"iPhone 13 Pro Max",price:129900,img:"13 mx.jpg"},
      {id:12,name:"iPhone 13",price:59900,img:"1333.jpg"},
      {id:13,name:"iPhone 13 Mini",price:54900,img:"13 mini.jpg"},
      {id:14,name:"iPhone 12 Pro Max",price:109900,img:"12mc.jpg"},
      {id:15,name:"iPhone 12",price:59900,img:"1222.jpg"},
      {id:16,name:"iPhone 12 Mini",price:54900,img:"12 mini.jpg"},
      {id:17,name:"iPhone 11 Pro Max",price:99900,img:"11 max.jpg"},
      {id:18,name:"iPhone 11",price:49900,img:"1111.jpg"},
      {id:19,name:"iPhone SE (3rd Gen)",price:49900,img:"se 22.jpg"},
      {id:20,name:"iPhone SE (2nd Gen)",price:39900,img:"se 33.jpg"}
    ];

    const productList=document.getElementById("productList");
    const cartSidebar=document.getElementById("cartSidebar");
    const cartCount=document.getElementById("cartCount");
    const cartItemsDiv=document.getElementById("cartItems");
    const cartTotal=document.getElementById("cartTotal");
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    products.forEach(p=>{
      const card=document.createElement("div");
      card.className="col-md-3 mb-4";
      card.innerHTML=`
        <div class="card h-100 text-center">
          <img src="${p.img}" class="card-img-top" height="220" style="object-fit:cover;">
          <div class="card-body">
            <h6 class="card-title">${p.name}</h6>
            <p class="text-success fw-bold">₹${p.price.toLocaleString()}</p>
            <button class="btn btn-success" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>`;
      productList.appendChild(card);
      
    });
      function addToCart(id){
      const product=products.find(p=>p.id===id);
      const existing=cart.find(item=>item.id===id);
      if(existing){existing.qty++;alert(`${product.name} quantity updated in cart`);}else{cart.push({...product,qty:1}) ;alert(`${product.name} added to cart`);}
      saveCart();renderCart();
    }
    function toggleCart(){cartSidebar.classList.toggle("active");renderCart();}
    function removeFromCart(id){cart=cart.filter(item=>item.id!==id);saveCart();renderCart();}
    function saveCart(){localStorage.setItem("cart",JSON.stringify(cart));}
    function renderCart(){
      cartItemsDiv.innerHTML="";let total=0;
      cart.forEach(item=>{
        total+=item.price*item.qty;
        const div=document.createElement("div"); 
        div.className="cart-item";
        div.innerHTML=`
          <img src="${item.img}" alt="">
          <div><h6>${item.name}</h6><p>₹${item.price.toLocaleString()} × ${item.qty}</p></div>
          <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>`;
        cartItemsDiv.appendChild(div);
      });
      cartTotal.innerText=total.toLocaleString();
      cartCount.innerText=cart.length;
    }
    function goToCheckout(){saveCart();window.location.href="checkout.html";}
    renderCart();
    function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    itemCount += item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.img}" alt="">
      <div style="flex:1;">
        <h6>${item.name}</h6>
        <p>₹${item.price.toLocaleString()}</p>
        <div class="d-flex align-items-center">
          <button class="btn btn-sm btn-outline-secondary me-2" onclick="updateQty(${item.id}, 'minus')">−</button>
          <span>${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary ms-2" onclick="updateQty(${item.id}, 'plus')">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    `;
    cartItemsDiv.appendChild(div);
  });

  cartTotal.innerText = total.toLocaleString();
  cartCount.innerText = itemCount;
}
function updateQty(id, action) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  
  if (action === "plus") {
    item.qty++;
  } else if (action === "minus") {
    if (item.qty > 1) {
      item.qty--;
    } else {
      cart = cart.filter(p => p.id !== id);
    }
  }
  saveCart();
  renderCart();
}
function goToCheckout() {
  saveCart();
  window.location.href = "checkout.html";
}
function goToCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add at least one product before proceeding to checkout.");
    return; 
  }

  saveCart();
  window.location.href = "checkout.html";
}
function goToCheckout() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (totalQty === 0) {
    alert("Your cart is empty! Please add some items before checking out.");
    return;
  }
  saveCart();
  window.location.href = "checkout.html";
}




