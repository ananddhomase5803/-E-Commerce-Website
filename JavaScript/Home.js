let AllProducts = []

function fetchdata(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{    
        // console.log(val.products);
        AllProducts=val.products;
        // console.log(AllProducts);

        localStorage.setItem("allproducts",JSON.stringify(AllProducts))

        displayProduct(AllProducts)
        
    })
      
}   

function displayProduct(product){
        console.log(product);
        let output = " ";
        product.map((v)=>{
            output +=`
            <main>
                <img id="pimage" src="${v.thumbnail}" 
                 alt="${v.title}" 
                 onclick="viewMore(${v.id})" 
                 style="cursor:pointer;" />
                <h3>${v.title}</h3>
                <div id="priceRatingbox">
                    <div id="rating-box"><b>Rating :</b> ${"⭐".repeat(Math.round(v.rating))}</div>
                    <div id="price"><b>Price :</b> ${v.price} $</div>
                </div>

                <div id="viewMoreButton">
                    <button id="viewMore" onclick="viewMore(${v.id})">ViewMore</button>
                </div>
            </main>
            `
        })
        document.getElementById("containerBox").innerHTML=output
        
    }
fetchdata();

document.getElementById("searchbar").addEventListener("input",function searchItem(e){
    let searchTerm = e.target.value.toLowerCase();
    console.log(searchTerm);
    

    let filteredProduct = AllProducts.filter((val)=>{
        return(
            val.title.toLowerCase().includes(searchTerm) || val.category.toLowerCase().includes(searchTerm)
        );
    })
    displayProduct(filteredProduct);
});

function viewMore(productId){
    console.log(productId);
    localStorage.setItem("productId",productId)

    window.location.href="../HTML/viewDetail.html";
    
}
