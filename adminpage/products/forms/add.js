// add.js

let prodform = document.getElementById("prodform");

prodform.addEventListener("submit", getdata);

let inpbtn = document.getElementById("inpbtn");

function getdata(event) {

    event.preventDefault();

    let name = prodform.pname.value;
    let brand = prodform.pbrand.value;
    let category = prodform.pcategory.value;
    let price = prodform.pprice.value;
    let quantity = prodform.pquantity.value;
    let image = prodform.pimage.value;
    let description = prodform.pdescription.value;
    let availability = prodform.pavail.value;

    let obj = {
        name,
        brand,
        category,
        price,
        quantity,
        image,
        description,
        availability
    };

    postdata(obj);

    prodform.reset();
    window.location.href = "../products.html";
}



async function postdata(data) {

    console.log(data);

    try {

        let response = await fetch("http://localhost:3000/products", {

            method: "POST",

            body: JSON.stringify(data),

            headers: {
                "Content-Type": "application/json"
            }

        });

        alert("Product Added Successfully");
          window.location.href = "../products.html";

    }

    catch (err) {

        alert("something went wrong");

    }

}
// window.location.href = "products.html";
// window.location.href = "../products.html";