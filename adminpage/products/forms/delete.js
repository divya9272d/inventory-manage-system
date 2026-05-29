let delBtn=document.getElementById("delBtn")
    delBtn.addEventListener("click",delData) 
    
    
function getUserDataForm(){
       event.preventDefault()
      
   let name=prodform.pname.value
   let brand=prodform.pbrand.value
   let category=prodform.pcategory.value
   let price=prodform.pprice.value
   let quantity=prodform.pquantity.value
   let image=prodform.pimage.value
   let description=prodform.pdescription.value
   let availabiltiy=prodform.pavail.value

 let obj={
    name,
    brand,
    category,
    price,
    quantity,
    image,
    description,
    availabiltiy
 }
 postdata(obj)
 prodform.reset()

 
}
    

async function delData(){
  let delId=document.getElementById("delId").value
   
   try {
    
   let data= await fetch(`http://localhost:3000/user/${delId}`,{
        method:"DELETE"
    })
    console.log(data)
    let ppp= await data.json() 
    console.log(ppp)
    alert(`item with user name  ${ppp.name } is been deleted  `)
   } catch (error) {
       
    alert("somrthing went wrong")
   }
     




 }