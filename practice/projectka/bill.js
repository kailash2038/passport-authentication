
let bill = JSON.parse(localStorage.getItem("DETAILS"))
console.log(bill)
let getbill = document.querySelector(".getbill")
let html = `
<div class = "class">
                <p>product</p>
                <p>price</p>
                <p>quantity</p>
                <p>total</p>
                </div>
                `

let n = document.querySelector(".getbill")
for (let i = 0; i < bill.product.length; i++) {
    let product = bill.product[i]
    let price = bill.price[i]
    let quantity = bill.quantity[i]
    let total = bill.price[i] * bill.quantity[i]
    console.log(product)
    console.log(price)
    console.log(quantity)
    console.log(total)

    // let tag = document.createElement("div")
    // tag.innerHTML = `
    html+=`
                <div>
                <p>${product}</p>
                <p>${price}</p>
                <p>${quantity}</p>
                <p>${total}</p>
                </div>
               
            `
   
}
getbill.innerHTML = html



//    for(let i = 0;i<bill.price.length;i++){
//     console.log(bill.price[i])
//    }
//    for(let i = 0;i<bill.quantity.length;i++){
//     console.log(bill.quantity[i])
//    }
