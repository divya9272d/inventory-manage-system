async function getProducts(){

  let res = await fetch("http://localhost:3000/products")

  let data = await res.json()

  document.getElementById("total-products").innerText = data.length

}

getProducts()



// TOTAL ORDERS

async function getOrders(){

  let res = await fetch("http://localhost:3000/orders")

  let data = await res.json()

  document.getElementById("total-orders").innerText = data.length

}

getOrders()



// TOTAL REVENUE

async function getRevenue(){

  let res = await fetch("http://localhost:3000/orders")

  let data = await res.json()

  let total = 0

  data.forEach((el)=>{

    total += Number(el.totalAmount)

  })

  document.getElementById("revenue").innerText = "₹" + total

}

getRevenue()



// OUT OF STOCK

async function outStock(){

  let res = await fetch("http://localhost:3000/products")

  let data = await res.json()

  let count = data.filter((el)=>{

    return el.quantity == 0

  })

  document.getElementById("out-stock").innerText = count.length

}

outStock()