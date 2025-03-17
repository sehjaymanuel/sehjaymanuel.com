
import { shopItemsData } from "./samp.js";

    console.log(shopItemsData);





    
            


document.addEventListener("DOMContentLoaded", function () { 


    const urlParams = new URLSearchParams(window.location.search);
    const shopItemsDataid = urlParams.get("id");
    const singleProDetails = document.getElementsByClassName(".single-pro-details");
    const mainImg = document.getElementById("mainimg");
    const smallImgs = document.getElementsByClassName(".small-img");

    if (!Array.isArray(shopItemsData)) {
        console.error("shopItemsData is not an array.");
        document.querySelector("#prodetails").innerHTML = "<h2>Product Data Error</h2>";
        return;
    }

    const product = shopItemsData.find((item) => item.id === productId);

    if (!product) {
        document.querySelector("#prodetails").innerHTML = "<h2>Product Not Found</h2>";
        return;
    }
    
    singleProDetails.querySelector("h4").textContent = product.name;
    singleProDetails.querySelector("h2").textContent = `$${product.price}`;
    singleProDetails.querySelector("span").textContent = product.desc;
    document.getElementById("mainimg").src = product.img;

    if(product.images){
        product.images.forEach((imgSrc, index) => {
            if (smallImgs[index]) {
                smallImgs[index].src = imgSrc;
            }
        });
        for (let i = product.images.length; i < smallImgs.length; i++){
            smallImgs[i].style.display = "none";
        }
    }

    smallImgs.forEach((img) => {
        img.addEventListener("click", () => {
            mainImg.src = img.src;
        });
    });

    console.log("Product loaded:", product);
});