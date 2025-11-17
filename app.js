const express=require(`express`);

const app= express()
app.use(express.json());


const products=[
    
        {
    "id": 1,
    "title": "Dell Laptops",
    "price": "250$",
  },
        {
    "id": 2,
    "title": "Dawlance AC",
    "price": "200$",
  },
        {
    "id": 3,
    "title": "Denim T-Shirts",
    "price": "50$",
  },
        {
    "id": 4,
    "title": "MRF original bats",
    "price": "2500$",
  },
    
]

app.get("/",(req,res)=>{
    res.send(products)
})

app.post("/addproducts" , (req,res)=>{
  const newproduct=req.body;
  products.push(newproduct);

   res.send({
        message: 'Product added successfully',
        product : newproduct
    })

})

app.delete(`/addproducts/:id`,(req,res)=>{
   const { id } = req.params
    products = products.filter((value) => {
        return value.id != id
    })
    res.send('user deleted successfully...')
})

app.put('/addproducts/:id', (req, res) => {
    const { id } = req.params
    const products = req.body
    const Updateproduct = products.find(data => {
        return data.id == id
    })
    Object.assign(Updateproduct, { ...products, id })
    res.send('user updated successfully')
})



app.listen(3000, ()=>{
    console.log("server is running");   
})

