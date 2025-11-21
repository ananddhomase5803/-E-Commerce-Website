document.addEventListener("DOMContentLoaded",()=>{
    let AllProducts = JSON.parse(localStorage.getItem("allproducts"))
    let productId = localStorage.getItem("productId");
    let productDetails=document.getElementById("productDetails")
    let ref = new Date();
    let dayCount

    console.log(productId);
    console.log(AllProducts);

    if(productId && AllProducts){
        let selectedProduct = AllProducts.find((v)=>{
            return v.id==productId
        })
        console.log(selectedProduct);

        if (selectedProduct) {
            productDetails.innerHTML = `
            <main>
                <div id="part1">
                    <div id="part3"><img src="${selectedProduct.thumbnail}"/></div>
                    <div id="part4">
                        <h3>${selectedProduct.title}</h3>
                        <p><b>Brand : </b>${selectedProduct.brand}</p>
                        <p><b>Category : </b>${selectedProduct.category}</p>
                        <p><b>Description : </b>${selectedProduct.description}</p>
                        <p><b>Price : ₹ </b><b style="color: ">${Math.round(selectedProduct.price*79.97)}</b></p>
                        <button id="addToCart" style="background-color:blue">Add to Cart</button>
                        <button id="backToHome" style="background-color:orangered">Back to Home</button>
                        
                        
                    </div>
                </div>

                <div id="part2">
                    <h2>Customer reviews</h2>
                    <hr>

                    <div>
                    ${
                    selectedProduct.reviews && selectedProduct.reviews.length > 0
                    ? selectedProduct.reviews.map(review => `
                    <p style="margin:0"><strong>Rating : </strong>${"🧡".repeat(Math.round(review.rating)) + "🖤".repeat(5-(Math.round(review.rating)))}</p>
                    <p>${review.comment}</p>
                    <p style="margin:0">By <strong>${review.reviewerName} </strong>on ${ref.getDay()} ${review.date}</p>
                    <hr>
              `).join('')
            : 'No reviews yet'
          }
                        </div>
                </div>
            </main>
            `

            document.getElementById("backToHome").addEventListener("click",()=>{
                window.location.href="./Home.html"
            })

            document.getElementById("addToCart").addEventListener("click",()=>{
                AddToCart(selectedProduct)
            })
            
        }else{
            productDetails.innerHTML=`<p>Product not Found...</p>`
        }
        
    }else{
        productDetails.innerHTML=`<p>No Element Found .....</p>`
    }
    
})

function AddToCart(product){
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product added SuccessFully....")
}


