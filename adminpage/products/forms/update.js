let updateprod = document.getElementById("updateprod");

updateprod.addEventListener("submit", updatedata);




// FETCH DATA
async function getuserdata() {

    let userid = document.getElementById("userid").value;

    try {

        let response = await fetch(`http://localhost:3000/products/${userid}`);

        let actualdata = await response.json();

        updateprod.pname.value = actualdata.name;

        updateprod.pbrand.value = actualdata.brand;

        updateprod.pcategory.value = actualdata.category;

        updateprod.pprice.value = actualdata.price;

        updateprod.pquantity.value = actualdata.quantity;

        updateprod.pimage.value = actualdata.image;

        updateprod.pdescription.value = actualdata.description;

        updateprod.pavail.value = actualdata.availability;

    }

    catch (err) {

        console.log(err);

        alert("Product not found");

    }

}




// UPDATE DATA
async function updatedata(e) {

    e.preventDefault();

    let userid = document.getElementById("userid").value;

    let name = updateprod.pname.value;

    let brand = updateprod.pbrand.value;

    let category = updateprod.pcategory.value;

    let price = updateprod.pprice.value;

    let quantity = updateprod.pquantity.value;

    let image = updateprod.pimage.value;

    let description = updateprod.pdescription.value;

    let availability = updateprod.pavail.value;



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



    postdata(obj, userid);

}




// PUT REQUEST
async function postdata(data, userid) {

    try {

        let response = await fetch(`http://localhost:3000/products/${userid}`, {

            method: "PUT",

            body: JSON.stringify(data),

            headers: {

                "Content-Type": "application/json"

            }

        });

        let result = await response.json();

        console.log(result);

        alert("Product Updated Successfully");

    }

    catch (err) {

        console.log(err);

        alert("Something went wrong");

    }

}