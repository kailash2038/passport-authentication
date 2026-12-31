let products =  [
    {
      "id": 1,
      "name": "black dress",
      "price": 8999,
      "description": "party wear and gorgeous for girls",
      "images": './images/blackd.webp'
    },
    {
      "id": 2,
      "name": "kurti",
      "price": 6499,
      "description": "Elegant Banarasi saree with floral zari motifs, ideal for weddings.",
      "images": './images/blued.jpeg'
    },
    {
      "id": 3,
      "name": "Chettinad Cotton Saree",
      "price": 1299,
      "description": "Soft, breathable cotton saree with traditional checks for daily wear.",
      "images": ''
    },
    {
      "id": 4,
      "name": "Organza Floral Saree",
      "price": 2499,
      "description": "Lightweight organza saree with delicate floral prints.",
      "images": ''
    },
    {
      "id": 5,
      "name": "Anarkali Kurti Set",
      "price": 2199,
      "description": "Flared Anarkali kurti with matching pants and dupatta.",
      "images": [
        "https://placehold.co/600x800?text=Anarkali+Kurti+Set+1",
        "https://placehold.co/600x800?text=Anarkali+Kurti+Set+2"
      ]
    },
    {
      "id": 6,
      "name": "Cotton Straight Kurti",
      "price": 799,
      "description": "Comfortable straight-cut kurti with block print design.",
      "images": [
        "https://placehold.co/600x800?text=Cotton+Straight+Kurti+1",
        "https://placehold.co/600x800?text=Cotton+Straight+Kurti+2"
      ]
    },
    {
      "id": 7,
      "name": "Embroidered Salwar Suit",
      "price": 2999,
      "description": "Three-piece salwar suit with fine thread embroidery.",
      "images": [
        "https://placehold.co/600x800?text=Embroidered+Salwar+Suit+1",
        "https://placehold.co/600x800?text=Embroidered+Salwar+Suit+2"
      ]
    },
    {
      "id": 8,
      "name": "Bridal Lehenga Choli",
      "price": 15999,
      "description": "Heavily embellished lehenga with choli and net dupatta.",
      "images": [
        "https://placehold.co/600x800?text=Bridal+Lehenga+Choli+1",
        "https://placehold.co/600x800?text=Bridal+Lehenga+Choli+2"
      ]
    },
    {
      "id": 9,
      "name": "Party Wear Gown",
      "price": 3499,
      "description": "Floor-length georgette gown with sequin work.",
      "images": [
        "https://placehold.co/600x800?text=Party+Wear+Gown+1",
        "https://placehold.co/600x800?text=Party+Wear+Gown+2"
      ]
    },
    {
      "id": 10,
      "name": "Designer Blouse",
      "price": 999,
      "description": "Ready-made blouse with back-neck detailing and padded fit.",
      "images": [
        "https://placehold.co/600x800?text=Designer+Blouse+1",
        "https://placehold.co/600x800?text=Designer+Blouse+2"
      ]
    },
    {
      "id": 11,
      "name": "Palazzo Pants",
      "price": 649,
      "description": "Wide-leg rayon palazzo with an elastic waist.",
      "images": [
        "https://placehold.co/600x800?text=Palazzo+Pants+1",
        "https://placehold.co/600x800?text=Palazzo+Pants+2"
      ]
    },
    {
      "id": 12,
      "name": "Silk Dupatta",
      "price": 899,
      "description": "Art silk dupatta with woven border and tassels.",
      "images": [
        "https://placehold.co/600x800?text=Silk+Dupatta+1",
        "https://placehold.co/600x800?text=Silk+Dupatta+2"
      ]
    },
    {
      "id": 13,
      "name": "Kids Pattu Pavadai",
      "price": 1799,
      "description": "Traditional silk skirt and top set for girls.",
      "images": [
        "https://placehold.co/600x800?text=Kids+Pattu+Pavadai+1",
        "https://placehold.co/600x800?text=Kids+Pattu+Pavadai+2"
      ]
    },
    {
      "id": 14,
      "name": "Western Midi Dress",
      "price": 1599,
      "description": "A-line midi dress with puff sleeves.",
      "images": [
        "https://placehold.co/600x800?text=Western+Midi+Dress+1",
        "https://placehold.co/600x800?text=Western+Midi+Dress+2"
      ]
    },
    {
      "id": 15,
      "name": "Jhumka Earrings",
      "price": 449,
      "description": "Antique gold-finish jhumkas with pearl drops.",
      "images": [
        "https://placehold.co/600x800?text=Jhumka+Earrings+1",
        "https://placehold.co/600x800?text=Jhumka+Earrings+2"
      ]
    },
    {
      "id": 16,
      "name": "Temple Jewellery Set",
      "price": 2799,
      "description": "Necklace and earring set inspired by temple designs.",
      "images": [
        "https://placehold.co/600x800?text=Temple+Jewellery+Set+1",
        "https://placehold.co/600x800?text=Temple+Jewellery+Set+2"
      ]
    },
    {
      "id": 17,
      "name": "Potli Bag",
      "price": 599,
      "description": "Embroidered drawstring bag with a beaded handle.",
      "images": [
        "https://placehold.co/600x800?text=Potli+Bag+1",
        "https://placehold.co/600x800?text=Potli+Bag+2"
      ]
    },
    {
      "id": 18,
      "name": "Embroidered Juttis",
      "price": 1099,
      "description": "Handcrafted flat footwear with colourful embroidery.",
      "images": [
        "https://placehold.co/600x800?text=Embroidered+Juttis+1",
        "https://placehold.co/600x800?text=Embroidered+Juttis+2"
      ]
    },
    {
      "id": 19,
      "name": "Pashmina-Style Stole",
      "price": 749,
      "description": "Soft, warm stole with a paisley pattern.",
      "images": [
        "https://placehold.co/600x800?text=Pashmina-Style+Stole+1",
        "https://placehold.co/600x800?text=Pashmina-Style+Stole+2"
      ]
    },
    {
      "id": 20,
      "name": "Glass Bangle Set",
      "price": 299,
      "description": "Set of colourful glass bangles with stone accents.",
      "images": [
        "https://placehold.co/600x800?text=Glass+Bangle+Set+1",
        "https://placehold.co/600x800?text=Glass+Bangle+Set+2"
      ]
    }
  ]


  let product=document.querySelector(".products")

let html=""
    products.forEach((product) => {
html+=`
<div >
                <img src="" alt="" >
                <h4 style="text-align:center;">${product.name}</h4>
                <h4>${product.price}</h4>
                <h4>${product.description}</h4>
                <br>
                <button style="text-align: center; ">Add to cart</button>
                <button style="text-align: center; ">Buy now</button>
                <br>
            </div>
`
        
    });

    product.innerHTML=html

    let c =document.querySelector(".button")
    let a =document.querySelector(".search")
    c.addEventListener('click',()=>{
        console.log(a.value)
        let m = a.value
        let n=products.filter((pearl)=>{
            if(pearl.name.includes(m))
                return pearl
        
            })
            console.log(n)
            let html=""
   n.forEach((product) => {
html+=`
<div >
                <img src="" alt="" >
                <h4 style="text-align:center;">${product.name}</h4>
                <h4>${product.price}</h4>
                <h4>${product.description}</h4>
                <br>
                <button style="text-align: center; ">Add to cart</button>
                <button style="text-align: center; ">Buy now</button>
                <br>
            </div>
`
        
    });

    product.innerHTML=html

    })