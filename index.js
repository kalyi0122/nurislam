// https://dummyjson.com/products
const API= "https://dummyjson.com/products"

const result = document.querySelector(".result")

async function nur() {
    try {
        const res = await fetch(API)
        const data = await res.json()

        console.log(data);

        result.innerHTML = data.products.map((item)=>{
            return`<div class="card">
            <img src="${item.thumbnail}"  />
            <h2>${item.brand}</h2>
            <p>${item.price}</p>
            </div>`
        }).join("")
    } catch (error) {
        
    }
}

nur()