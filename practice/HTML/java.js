

// let a =["iphone","oneplus","vivo","moto","realme","oppo","redmi","hawai","iphon","i"]
// const d = a.filter((a) => {
//     if('iphone'.includes(a)) return a;
// })
// console.log(d)

let y=document.createElement("div")
y.textContent="bye"
let a =document.querySelector(".name")
let b =document.querySelector(".con")
let c =document.querySelector(".one")

c.addEventListener('dblclick',()=>{
    console.log(a.value,b.value)
    document.body.appendChild(y)
})

