const API = "http://127.0.0.1:3000/orders";

const orderTable =
  document.getElementById("orderTable");



// ADD MODAL
const addModal =
  document.getElementById("addModal");

const openAddModal =
  document.getElementById("openAddModal");

const closeAddModal =
  document.getElementById("closeAddModal");

const orderForm =
  document.getElementById("orderForm");




// EDIT MODAL
const editModal =
  document.getElementById("editModal");

const closeModal =
  document.getElementById("closeModal");

const editForm =
  document.getElementById("editForm");

let currentEditId = null;




// OPEN ADD MODAL
openAddModal.addEventListener("click", () => {

  addModal.style.display = "flex";

});




// CLOSE ADD MODAL
closeAddModal.addEventListener("click", () => {

  addModal.style.display = "none";

});




// FETCH ORDERS
async function fetchOrders() {

  let url = API;




  // SEARCH
  const search =
    document.getElementById("searchInput").value;




  // FILTERS
  const status =
    document.getElementById("filterStatus").value;

  const payment =
    document.getElementById("filterPayment").value;




  // SORT
  const sort =
    document.getElementById("sortAmount").value;




  let query = [];




  if(search){

    query.push(`q=${search}`);

  }




  if(status){

    query.push(`orderStatus=${status}`);

  }




  if(payment){

    query.push(`paymentStatus=${payment}`);

  }




  if(sort === "low"){

    query.push(`_sort=totalAmount&_order=asc`);

  }




  if(sort === "high"){

    query.push(`_sort=totalAmount&_order=desc`);

  }




  if(query.length > 0){

    url += `?${query.join("&")}`;

  }




  const res = await fetch(url);

  const orders = await res.json();

  displayOrders(orders);

}




// DISPLAY ORDERS
function displayOrders(orders) {

  orderTable.innerHTML = "";

  orders.forEach((order) => {

    const tr = document.createElement("tr");

    tr.innerHTML = `

      <td>${order.customerName}</td>

      <td>${order.mobileNumber}</td>

      <td>${order.productPurchased}</td>

      <td>${order.quantityOrdered}</td>

      <td>₹${order.totalAmount}</td>

      <td>${order.deliveryAddress}</td>

      <td>${order.paymentStatus}</td>

      <td>${order.orderStatus}</td>

      <td>

        <button class="edit-btn"
          data-id="${order.id}">
          Edit
        </button>

        <button class="delete-btn"
          data-id="${order.id}">
          Delete
        </button>

      </td>

    `;

    orderTable.appendChild(tr);

  });





  // DELETE
  document.querySelectorAll(".delete-btn")
    .forEach((btn) => {

      btn.addEventListener("click", async () => {

        const id = btn.dataset.id;

        await fetch(`${API}/${id}`, {

          method: "DELETE"

        });

        fetchOrders();

      });

    });





  // EDIT
  document.querySelectorAll(".edit-btn")
    .forEach((btn) => {

      btn.addEventListener("click", async () => {

        const id = btn.dataset.id;

        currentEditId = id;




        const res = await fetch(`${API}/${id}`);

        const order = await res.json();




        editModal.style.display = "flex";




        document.getElementById("editCustomerName").value =
          order.customerName;

        document.getElementById("editMobileNumber").value =
          order.mobileNumber;

        document.getElementById("editProductPurchased").value =
          order.productPurchased;

        document.getElementById("editQuantityOrdered").value =
          order.quantityOrdered;

        document.getElementById("editTotalAmount").value =
          order.totalAmount;

        document.getElementById("editDeliveryAddress").value =
          order.deliveryAddress;

        document.getElementById("editPaymentStatus").value =
          order.paymentStatus;

        document.getElementById("editOrderStatus").value =
          order.orderStatus;

      });

    });

}




// ADD ORDER
orderForm.addEventListener("submit",
async (e) => {

  e.preventDefault();

  const order = {

    customerName:
      document.getElementById("customerName").value,

    mobileNumber:
      document.getElementById("mobileNumber").value,

    productPurchased:
      document.getElementById("productPurchased").value,

    quantityOrdered:
      Number(
        document.getElementById("quantityOrdered").value
      ),

    totalAmount:
      Number(
        document.getElementById("totalAmount").value
      ),

    deliveryAddress:
      document.getElementById("deliveryAddress").value,

    paymentStatus:
      document.getElementById("paymentStatus").value,

    orderStatus:
      document.getElementById("orderStatus").value

  };




  await fetch(API, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(order)

  });




  orderForm.reset();

  addModal.style.display = "none";

  fetchOrders();

});




// CLOSE EDIT MODAL
closeModal.addEventListener("click", () => {

  editModal.style.display = "none";

});




// UPDATE ORDER
editForm.addEventListener("submit",
async (e) => {

  e.preventDefault();

  const updatedOrder = {

    customerName:
      document.getElementById("editCustomerName").value,

    mobileNumber:
      document.getElementById("editMobileNumber").value,

    productPurchased:
      document.getElementById("editProductPurchased").value,

    quantityOrdered:
      Number(
        document.getElementById("editQuantityOrdered").value
      ),

    totalAmount:
      Number(
        document.getElementById("editTotalAmount").value
      ),

    deliveryAddress:
      document.getElementById("editDeliveryAddress").value,

    paymentStatus:
      document.getElementById("editPaymentStatus").value,

    orderStatus:
      document.getElementById("editOrderStatus").value

  };




  await fetch(`${API}/${currentEditId}`, {

    method: "PATCH",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(updatedOrder)

  });




  editModal.style.display = "none";

  fetchOrders();

});




// CLOSE MODALS
window.addEventListener("click", (e) => {

  if (e.target === addModal) {

    addModal.style.display = "none";

  }

  if (e.target === editModal) {

    editModal.style.display = "none";

  }

});




// SEARCH
document.getElementById("searchInput")
  .addEventListener("input", fetchOrders);




// FILTER STATUS
document.getElementById("filterStatus")
  .addEventListener("change", fetchOrders);




// FILTER PAYMENT
document.getElementById("filterPayment")
  .addEventListener("change", fetchOrders);




// SORT
document.getElementById("sortAmount")
  .addEventListener("change", fetchOrders);


const logoutBtn =
document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

window.location.href = "../loginpage/index.html"

});

// INITIAL LOAD
fetchOrders();