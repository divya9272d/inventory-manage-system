let container = document.getElementById("container");

let searchInp = document.getElementById("searchInp");

let sortSelect = document.getElementById("sortSelect");

let filterSelect = document.getElementById("filterSelect");

let prevBtn = document.getElementById("prevBtn");

let nextBtn = document.getElementById("nextBtn");

let pageNumber = document.getElementById("pageNumber");

const baseURL = "http://localhost:3000/products";

let allData = [];

let currentPage = 1;

let itemsPerPage = 8;



/* FETCH DATA */

async function fetchData(){

    try{

        let response = await fetch(baseURL);

        let data = await response.json();

        allData = data;

        applyOperations();

    }

    catch(err){

        console.log(err);

    }

}

fetchData();



/* APPLY SEARCH SORT FILTER */

function applyOperations(){

    let data = [...allData];

    /* SEARCH */

    let searchValue = searchInp.value.toLowerCase();

    if(searchValue !== ""){

        data = data.filter((el)=>{

            return el.name.toLowerCase().includes(searchValue);

        });

    }


    /* FILTER */

    let filterValue = filterSelect.value;

    if(filterValue !== ""){

        data = data.filter((el)=>{

            return el.category === filterValue;

        });

    }


    /* SORT */

    let sortValue = sortSelect.value;

    if(sortValue === "low"){

        data.sort((a,b)=> a.price - b.price);

    }

    else if(sortValue === "high"){

        data.sort((a,b)=> b.price - a.price);

    }


    displayData(data);

}



/* DISPLAY DATA */

function displayData(data){

    container.innerHTML = "";

    let start = (currentPage - 1) * itemsPerPage;

    let end = start + itemsPerPage;

    let paginatedData = data.slice(start,end);

    if(paginatedData.length === 0){

        container.innerHTML = `

            <h1 style="grid-column:1/-1;text-align:center;color:red;">
                No Products Found
            </h1>

        `;

        return;
    }


    paginatedData.forEach((el)=>{

        let card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `

            <img src="${el.image}" alt="">

            <div class="card-body">

                <h2>${el.name}</h2>

                <p><b>Brand :</b> ${el.brand}</p>

                <p><b>Category :</b> ${el.category}</p>

                <p class="price">₹ ${el.price}</p>

                <p><b>Quantity :</b> ${el.quantity}</p>

                <p><b>Description :</b> ${el.description}</p>

                <div class="btns">

                    <button class="deleteBtn" data-id="${el.id}">
                        Delete
                    </button>

                    <a href="./forms/update.html?id=${el.id}">
                        <button class="updateBtn">
                            Update
                        </button>
                    </a>

                </div>

            </div>

        `;

        container.append(card);

    });


    pageNumber.innerText = currentPage;


    /* DELETE */

    let deleteBtns = document.querySelectorAll(".deleteBtn");

    deleteBtns.forEach((btn)=>{

        btn.addEventListener("click", async ()=>{

            let id = btn.dataset.id;

            await fetch(`${baseURL}/${id}`,{

                method : "DELETE"

            });

            fetchData();

        });

    });

}



/* SEARCH */

searchInp.addEventListener("input", ()=>{

    currentPage = 1;

    applyOperations();

});


/* FILTER */

filterSelect.addEventListener("change", ()=>{

    currentPage = 1;

    applyOperations();

});


/* SORT */

sortSelect.addEventListener("change", ()=>{

    currentPage = 1;

    applyOperations();

});


/* PAGINATION */

nextBtn.addEventListener("click", ()=>{

    let filteredData = [...allData];

    let totalPages = Math.ceil(filteredData.length / itemsPerPage);

    if(currentPage < totalPages){

        currentPage++;

        applyOperations();

    }

});


prevBtn.addEventListener("click", ()=>{

    if(currentPage > 1){

        currentPage--;

        applyOperations();

    }

});