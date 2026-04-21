async function fetchAPI() {
    const data = await fetch("https://dummyjson.com/products");
    const response = await data.json();
    console.log(response);

    const container = document.getElementById("product_card");

    response.products.map(item => {
        container.innerHTML += 
        `
        <div class="card">
            <img src="${item.thumbnail}" alt="${item.title}">
            
            <div class="content">
                <h1 class="brand">${item.brand || "No Brand"}</h1>
                <p>Category:${item.category}</p>
                <p>Ratings:${item.rating}</p>
                <p>₹${item.price}</p>
            </div>
        </div>
        `
    });
}

fetchAPI();