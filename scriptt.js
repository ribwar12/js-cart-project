const cartIcon = document.querySelector('#cart-icon');
const cart = document.querySelector('.cart');
const cartclose = document.querySelector('#cart-close');
cartIcon.addEventListener('click' , () => cart.classList.add('active'));
cartclose.addEventListener('click' , () => cart.classList.remove('active'));
const tax = 0.08;

const addCartButtons = document.querySelectorAll('.add-cart');
addCartButtons.forEach((e) => {
    e.addEventListener('click' , event => {
        const productBox = event.target.closest('.product-box')
        addtoCart(productBox);
    })

})

const cartContent = document.querySelector('.cart-content');
const addtoCart = productBox => {
    const productImgSrc = productBox.querySelector('img').src;
        const productTitle = productBox.querySelector('.product-title').textContent;
            const productPrice = productBox.querySelector('.price').textContent;

            const cartItems = cartContent.querySelectorAll('.cart-product-title');
            for ( let item of cartItems){
                if( item.textContent === productTitle){
                    alert('this item is already in the cart');
                    return;
                }
            }


         const cartBox = document.createElement('div');
         cartBox.classList.add('cart-box');
         cartBox.innerHTML= `

         <img src="${productImgSrc}" class="cart-img">
            <div class="cart-detail">
                <h2 class="cart-product-title">${productTitle}</h2>
                <span class="cart-price">${productPrice}</span>
                <div class="cart-quantity">
                    <button id="decrement">-</button>
                    <span class="number"> 1 </span>
                     <button id="increment">+</button>
                </div> 
            </div>
            <i class="ri-delete-bin-line cart-remove"></i>
         
         
         `;
          
         cartContent.appendChild(cartBox);


         cartBox.querySelector('.cart-remove').addEventListener('click' , () => {
            cartBox.remove();
            updatecartcount(-1);
            updateTotalPrice();
         });

         cartBox.querySelector('.cart-quantity').addEventListener('click' , event => {
            const numberElement = cartBox.querySelector('.number');
            const decrementButton = cartBox.querySelector('#decrement');
            let quantity = numberElement.textContent;

            if(event.target.id === 'decrement' && quantity > 1 ){
                quantity--;
                if(quantity === 1){
                    decrementButton.style.color = '#999';

                }

            }else if(event.target.id === 'increment'){
                quantity++;
                decrementButton.style.color ='#333';
            }
           numberElement.textContent = quantity;
           updateTotalPrice();
         });
         updatecartcount(1);
         updateTotalPrice();
};


const updateTotalPrice = () => {
    const totalpriceElement = document.querySelector('.total-price');
    const cartBoxes = cartContent.querySelectorAll('.cart-box');
    const totaltaxelement = document.querySelector('.tax-price')
    const totalcompletetotal = document.querySelector('.completetotal-price')
    let total = 0;
    cartBoxes.forEach(cartBox => {
        const priceElement = cartBox.querySelector('.cart-price');
        const quantityElement = cartBox.querySelector('.number');
        const price = priceElement.textContent.replace('$' , "");
        const quantity = quantityElement.textContent;
        total += price * quantity;
    });
    const taxamount = total * tax;
    const grandtotal = total + taxamount;

    totalpriceElement.textContent = `$${total.toFixed(2)}`;
    totaltaxelement.textContent =`$${taxamount.toFixed(2)}`
    totalcompletetotal.textContent=`$${grandtotal.toFixed(2)}`;
}


let cartItemCount = 0;
const updatecartcount = change => {
    const cartItemCountBadge= document.querySelector('.cart-item-count');
    cartItemCount += change;
    if(cartItemCount > 0){
        cartItemCountBadge.style.visibility = 'visible';
        cartItemCountBadge.textContent = cartItemCount;
    }else {
        cartItemCountBadge.style.visibility = 'hidden';
        cartItemCountBadge.textContent = '';
    }
}



const BuyNowButton = document.querySelector('.btn-buy');
BuyNowButton.addEventListener('click' , () => {
    const cartBoxes = cartContent.querySelectorAll('.cart-box');
    if(cartBoxes.length === 0){
        alert('your cart is empty. please add items to your cart before buying. ');
        return;
    }
    cartBoxes.forEach(cartBox => cartBox.remove());
    cartItemCount = 0;
    updatecartcount(0);
    updateTotalPrice();
    alert('thank you for your purchase');
})