document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})

function displayCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalPrice =document.getElementById("totalPrice");
    let cartContent =document.getElementById("cartContent");

    cartContent.innerHTML="";
    let totalBill=0;

    if(cart.length==0){
        cartContent.innerHtml=`<p>Your cart is Empty. Shopping......</p>`
        totalPrice.innerHTML=0;
    }

    cart.map((product,i)=>{
        totalBill += (product.price)*80;

        let productElement = document.createElement("div");
        productElement.setAttribute("class","product_info");
        productElement.innerHTML=`
            <div id="card">
                <div id="image"><img src="${product.thumbnail}" /></div>
                <div id="details">
                    <h2>${product.title}</h2>
                    <p>Availability : ${product.availabilityStatus}</p>
                    <p>Category : ${product.category}</p>
                    <p>Shipping Information : ${product.shippingInformation}</p>
                    <p>Stock : ${product.stock}</p>
                    <p>Warranty Information : ${product.warrantyInformation}</p>
                    <p>Price : ₹ ${Math.round(product.price*80)}</p>
                    
                </div>
                <div id="rbtn"><button id="removeBtn" onclick="RemoveFromCart(${i})">Remove</button></div>
            </div>
        `;
        cartContent.appendChild(productElement);
    })
    totalPrice.innerHTML = `<div id="totalPrice"><h2>Total Price : ₹${totalBill.toFixed(2)}</h2></div>`
    
}

function RemoveFromCart(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    displayCart();
}