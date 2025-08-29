const cartWrap = document.querySelector('.cart-wrap');
window.addEventListener('click', e => {
    if(e.target.hasAttribute('data-cart')){
        const card = e.target.closest('.card');
        const productInfo = {
            id: card.dataset.id,
            imgSrc: card.querySelector('.product-img').getAttribute('src'),
            title: card.querySelector('.item-title').innerText,
            weight: card.querySelector('.price-weight').innerText,
            price: card.querySelector('.price-cost').innerText,

          counter: card.querySelector('[data-count]').innerText
        }
         const itemInCart = cartWrap.querySelector(`[data-id="${productInfo.id}"]`)
    if(itemInCart){
        const counterElement = innerCart.querySelector('[data-count]')
        counterElement.innerText = parseInt(counterElement.innerText) + parseInt(productInfo.counter)
    }else {
        const cartItemHTML = `
         <div class="cart-item" data-id=${productInfo.id}">
                        <img src="${productInfo.imgSrc}" alt="" class="product-img">
                        <h2 class="item-title">${productInfo.title}</h2>
                        <p class="text-count">count: 1</p>
                        <div class="wrap">
                            <div class="item count-wrap">
                                <div class="item-control" data-action="minus">-</div>
                                <div class="item-count" data-count>${productInfo.counter}</div>
                                <div class="item-control" data-action="plus">+</div>
                            </div>
                        </div>
                       <div class="price-weight" ${productInfo.weight}></div>
                        <div class "price-cost">{productInfo.price} 
                        </div>
                        </div>`
      cartWrap.insertAdjacentHTML('beforeend', cartItemHTML);

    }
    card.querySelector('[data-count]').innerText = '1';
    statusCart();
    }
   
})