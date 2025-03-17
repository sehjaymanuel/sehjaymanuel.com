let shop = document.getElementById("pro-container");
let prodetailsEL = document.getElementById("prodetails");
 
import { shopItemsData } from "./samp.js";

console.log(shopItemsData);
            






let generateshop =()=>{
 return (shop.innerHTML = shopItemsData.map((x)=>{
    let{id, name,price, desc, img}=x
    return ` 
    <div class="pro"onclick="window.location.href='sproduct.html?id=${shopItemsData.id}';">
                    <img src=${img} alt="">
                    <div class= "des">
                        <span>palum</span>
                        <h5>${name} </h5>
                        <div class="star">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <h4>$ ${price}</h4>
                    </div>
                    <a href="#"><i class="fa-solid fa-shopping-cart cart"></i></a>
    </div>
 `;

}).join(""));
};

generateshop();


//search box

const search = () => {
    const searchbox = document.getElementById("search-item") .value.toUpperCase().trim();
    const storeitems = document.getElementById("pro-container");
    const product = document.querySelectorAll(".pro");
    const pname = storeitems.getElementsByTagName("h5");
    let hasResults = false;
    
    
    
    
    
    for (let i = 0; i < pname.length; i++) {
        let match = product[i].getElementsByTagName("h5")[0];

        if (match) {
            let textvalue = match.textContent || match.innerHTML;

            if (textvalue.toUpperCase().indexOf(searchbox) > -1) {
                product[i].style.display = ""; // Show matching items
                hasResults = true;
            } else {
                product[i].style.display = "none"; // Hide non-matching items
            }
            
        
               
        }
        
        

        
    }
    if (!hasResults) {
        alert("No matching products found.");
    } 
    
};

document.getElementById("search-item").addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        search();
    }
});


//single page


function sproduct() {
  sproduct. foreach((item) => {
    prodetailsEL. innerHTML += `
    
    <section id="prodetails" class="section-p1">
      <div class="single-pro-image">
         <img src="${item.imgsrc}" width="80%"  id="mainimg" alt="">

      
           <div class="small-img-group">
                <div class="small-img-col">
                   <img src="${item.imagesrc}"   width="80%" class="small-img" alt="">
               </div>
                   <div class="small-img-col">
                  <img src="${item.imgsrc}"  width="80%" class="small-img" alt="">
               </div>
                <div class="small-img-col">
                     <img src="${item.imgsrc}"  width="80%"class="small-img" alt="">
                  </div>
                  <div class="small-img-col">
                        <img src="${item.imgsrc}"   width="80%" class="small-img" alt="">
                  </div>
           </div>
      </div>

        <div class="single-pro-details" > 
         <h6> Home/ Clothes</h6>
         <h4> src="${item.name}" </h4>
         <h2>src="${item.price}" </h2>
         <select>
            <option>select size</option>
            <option>small</option>
            <option>medium</option>
            <option>large</option>
            <option>XL</option>
            <option>XXL</option>
         </select>
         <input type="number" value="1">
         <button class="normal">Add To Cart</button>
         <h4>Product Details</h4>
         <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
            Iste a eveniet fugit voluptas, ab perferendis impedit tempora
             temporibus doloremque veritatis accusantium ea amet, 
            nulla molestias! Et, quod nesciunt! Neque, fugit!
         Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit unde vitae molestias natus ipsa consequatur.
          Quasi, officiis inventore hic consequuntur ipsa alias dicta adipisci consectetur sit dolorum culpa architecto sint.
         
         </span>


        </div>

     </section>
     `
});

}

