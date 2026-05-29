

const base_Url = "http://localhost:3000/products";

const container = document.getElementById("container");
const pagination = document.getElementById("pagination");

const searchInput = document.getElementById("search");

const categoryFilter = document.getElementById("categoryFilter");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const stockFilter = document.getElementById("stockFilter");
const sortFilter = document.getElementById("sortFilter");

const perPageSelect = document.getElementById("perPage");

let allProducts = [];

let currentPage = 1;
let perPage = 5;

// FETCH DATA
async function getProducts() {

    try {

        let response = await fetch(base_Url);

        let data = await response.json();

        allProducts = data;

        applyAllFeatures();

    }
    catch (err) {
        console.log(err);
    }
}

getProducts();


function applyAllFeatures() {

    let filteredData = [...allProducts];

    // SEARCH
    let searchValue = searchInput.value.toLowerCase();

    if(searchValue){
        filteredData = filteredData.filter((el)=>{
            return el.name.toLowerCase().includes(searchValue);
        });
    }

    // CATEGORY FILTER
    if(categoryFilter.value){
        filteredData = filteredData.filter((el)=>{
            return el.category === categoryFilter.value;
        });
    }

    // BRAND FILTER
    if(brandFilter.value){
        filteredData = filteredData.filter((el)=>{
            return el.brand === brandFilter.value;
        });
    }

    // PRICE FILTER
    if(priceFilter.value){

        if(priceFilter.value === "0-5000"){
            filteredData = filteredData.filter((el)=>{
                return el.price >= 0 && el.price <= 5000;
            });
        }

        else if(priceFilter.value === "5000-20000"){
            filteredData = filteredData.filter((el)=>{
                return el.price > 5000 && el.price <= 20000;
            });
        }

        else if(priceFilter.value === "20000+"){
            filteredData = filteredData.filter((el)=>{
                return el.price > 20000;
            });
        }
    }

   

    // SORTING
    if(sortFilter.value === "priceLow"){
        filteredData.sort((a,b)=>a.price-b.price);
    }

    else if(sortFilter.value === "priceHigh"){
        filteredData.sort((a,b)=>b.price-a.price);
    }

    else if(sortFilter.value === "nameAZ"){
        filteredData.sort((a,b)=>a.name.localeCompare(b.name));
    }

    else if(sortFilter.value === "nameZA"){
        filteredData.sort((a,b)=>b.name.localeCompare(a.name));
    }

    else if(sortFilter.value === "stockHigh"){
        filteredData.sort((a,b)=>b.quantity-a.quantity);
    }

    else if(sortFilter.value === "newest"){
        filteredData.reverse();
    }

    // PAGINATION
    let totalPages = Math.ceil(filteredData.length / perPage);

    let start = (currentPage - 1) * perPage;

    let end = start + perPage;

    let paginatedData = filteredData.slice(start, end);

    mapData(paginatedData);

    createPagination(totalPages);
}


function mapData(arr) {

    container.innerHTML = "";

    if(arr.length === 0){

        container.innerHTML = `
            <h2>No Products Found</h2>
        `;

        return;
    }

    arr.forEach((el)=>{

        let div = document.createElement("div");
        div.setAttribute("class","card");

        let image = document.createElement("img");
        image.src = el.image;

        let name = document.createElement("h4");
        name.innerText = `Name : ${el.name}`;

        let brand = document.createElement("p");
        brand.innerText = `Brand : ${el.brand}`;

        let category = document.createElement("p");
        category.innerText = `Category : ${el.category}`;

        let price = document.createElement("p");
        price.innerText = `Price : ₹${el.price}`;

        let quantity = document.createElement("p");
        quantity.innerText = `Quantity : ${el.quantity}`;

        let description = document.createElement("p");
        description.innerText = `Description : ${el.description}`;

        let availability = document.createElement("p");
        availability.innerText = `Availability : ${el.availability}`;

        // STOCK COLOR
        if(el.availability === "In Stock"){
            availability.classList.add("stock-green");
        }

        else if(el.availability === "Low Stock"){
            availability.classList.add("stock-orange");
        }

        else{
            availability.classList.add("stock-red");
        }

        div.append(
            image,
            name,
            brand,
            category,
            price,
            quantity,
            description,
            availability
        );

        container.append(div);
    });
}

// PAGINATION
function createPagination(totalPages){

    pagination.innerHTML = "";

  
    let prevBtn = document.createElement("button");

    prevBtn.innerText = "Prev";

    prevBtn.classList.add("prev-next");

    prevBtn.disabled = currentPage === 1;

    prevBtn.addEventListener("click", ()=>{

        currentPage--;

        applyAllFeatures();
    });

    pagination.append(prevBtn);

  
    for(let i=1; i<=totalPages; i++){

        let btn = document.createElement("button");

        btn.innerText = i;

        if(currentPage === i){
            btn.classList.add("active-page");
        }

        btn.addEventListener("click", ()=>{

            currentPage = i;

            applyAllFeatures();
        });

        pagination.append(btn);
    }


    let nextBtn = document.createElement("button");

    nextBtn.innerText = "Next";

    nextBtn.classList.add("prev-next");

    nextBtn.disabled = currentPage === totalPages;

    nextBtn.addEventListener("click", ()=>{

        currentPage++;

        applyAllFeatures();
    });

    pagination.append(nextBtn);
}



searchInput.addEventListener("input", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

categoryFilter.addEventListener("change", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

brandFilter.addEventListener("change", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

priceFilter.addEventListener("change", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

stockFilter.addEventListener("change", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

sortFilter.addEventListener("change", ()=>{

    currentPage = 1;

    applyAllFeatures();
});

perPageSelect.addEventListener("change", ()=>{

    perPage = Number(perPageSelect.value);

    currentPage = 1;

    applyAllFeatures();
});
function logout() {

    window.location.href = "../loginpage/index.html";

}