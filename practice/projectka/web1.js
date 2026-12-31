let a = document.querySelector(".Name")
let b = document.querySelector(".Price")
let c = document.querySelector(".Quantity")
let d = document.querySelector(".submit")
let k = document.querySelector(".getbill")


let e =[]
let f =[]
let g =[]
d.addEventListener('click',()=>{
    let v1 = a.value
    let v2 = b.value
    let v3 = c.value
    a.value=""
    b.value=""
    c.value=""
    e.push(v1)
    f.push(v2)
    g.push(v3)
    console.log(e,f,g)
    let h = {
        product:e,
        price:f,
        quantity:g

    }
    localStorage.setItem("DETAILS",JSON.stringify(h))
    let z = JSON.parse( localStorage.getItem("DETAILS"))
    console.log(z)
     for(let i = 0;i<e.length;i++){
    console.log(z.product[i])
   }
   })
    k.addEventListener('click',()=>{
        window.location.href="./bill.html"
    })

  

  