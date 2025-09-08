// cart and menu elements
const menuContainer = document.getElementById("menu-container");
const menuOpen = document.getElementById("manu-open");
const menuClose = document.getElementById("menu-close");
const cartContainer = document.getElementById("cart-container");
const cartOpen = document.getElementById("cart-open");
const cartClose = document.getElementById("cart-close");

// category container
const categoriesContainer = document.getElementById("categories-container");

// plants container
const plantsContainer = document.getElementById("plants-container");

// all plants btn
const allPlantsBtn = document.getElementById("all-plants-btn");

// cart container
const cartBox = document.getElementById("cart-box");

// total price
const totalPrice = (document.getElementById("total-price")).innerText;

// modal container
const modalContainer = document.getElementById("modal-container");

// product of cart
let cart = [];



// menu open close
menuOpen.addEventListener("click", () => {
    menuContainer.classList.toggle("hidden");
})
menuClose.addEventListener("click", () => {
    menuContainer.classList.add("hidden");
})

// cart open close
cartOpen.addEventListener("click", () => {
    cartContainer.classList.toggle("hidden");
})
cartClose.addEventListener("click", () => {
    cartContainer.classList.add("hidden");
})


// load categories
const loadCategories = async() =>{
    try {
        const res = await fetch("https://openapi.programming-hero.com/api/categories")
        const data = await res.json();
        // console.log(data.categories)
        displayCategories(data.categories);
    } catch (error) {
        console.log(error);
    }
}



//display categories 
const displayCategories = (categories) =>{
    categories.forEach(category =>{
        categoriesContainer.innerHTML += `
            <button id="${category.id}" class="active category px-2 py-1 rounded-sm  hover:bg-green-700 hover:text-white text-left">${category.category_name}</button>
        `
    })

    categoriesContainer.addEventListener("click", (e) =>{
        // console.log(e.target.className.includes("category") === true);
        const categoryBtn = e.target.className.includes("category");
        const allPlantsBtn = e.target.className.includes("all-plants-btn");
        const activeBtn = e.target.className.includes("active");
        if(categoryBtn === true){
            loadPlantsByCategories(e.target.id);
            // console.log(e.target.id);
        }
        if(allPlantsBtn === true){
            loadAllPlants();
        }

        const bgRemove = document.querySelectorAll(".active")
        bgRemove.forEach(btn => {
            btn.classList.remove("bg-green-700","text-white");
            
        });

        

        if(activeBtn === true){
            e.target.classList.add("bg-green-700","text-white");
        }
    })
}




// load all plants
const loadAllPlants = async () =>{
    showLoading();
    try {
        const res = await fetch("https://openapi.programming-hero.com/api/plants");
        const data = await res.json();
        //console.log(data.plants);
        displayPlantsByCategories(data.plants);
    } catch (error) {
        console.log(error);
    }
}


// load plants by categories
const loadPlantsByCategories = async (id) =>{
    showLoading();
    try {
        const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`);
        const data = await res.json();
        //console.log(data.plants);
        displayPlantsByCategories(data.plants);
    } catch (error) {
        console.log(error);
    }
}

// display plants by categories
const displayPlantsByCategories = (plants) =>{
    plantsContainer.innerHTML = "";
    plants.forEach(plant => {
        //console.log(plant.id);
        plantsContainer.innerHTML += `
         <div class="bg-white rounded-lg p-4 shadow-sm flex flex-col justify-between gap-3 xl:max-h-[410px] hover:scale-102 transition-all duration-200">
                    <div class="space-y-3">
                        <div class="w-full h-44 overflow-hidden rounded-xl bg-[url(${plant.image})] bg-cover bg-center "></div>
                        <h4 onclick="loadDetails('${plant.id}')" class="text-sm font-semibold">${plant.name}</h4>
                        <p class="text-xs text-gray-500">${plant.description}</p>
                    </div>
                    <div class="space-y-3">
                        <div class="text-sm font-semibold items-center flex justify-between">
                            <p class="py-1 px-2 rounded-full bg-green-200 text-green-600">${plant.category}</p>
                            <p>৳<span>${plant.price}</span></p>
                        </div>
                        <button class="bg-green-700 w-full text-white py-2 rounded-full">Add to Cart</button>
                    </div>
                </div>
        `
    })
}

// load details modal
const loadDetails = async (id) =>{
    try {
        const res = await fetch(`https://openapi.programming-hero.com/api/plant/${id}`);
        const data = await res.json();
        showDetailsModal(data.plants);
    } catch (error) {
        console.log(error);
    }
}

// show details modal
const showDetailsModal = (plantInfo) =>{
    console.log(plantInfo);
    modalContainer.innerHTML = `
        <div class="space-y-3">
                      <h4  class="text-xl font-bold">${plantInfo.name}</h4>
                        <div class="w-full h-52 overflow-hidden rounded-xl bg-[url(${plantInfo.image})] bg-cover bg-center "></div>
                      <p class="rounded-full"><span class="font-bold">Category:</span> ${plantInfo.category}</p>
                      <p><span class="font-bold">Price: </span>৳<span>${plantInfo.price}</span></p>
                      <p class="text-sm"><span class="font-bold">Description: </span> ${plantInfo.description}</p>
        </div>
    `;
    document.getElementById("plant_modal").showModal();
}




// cart functionality
plantsContainer.addEventListener("click", (e) =>{
    const cartBtn = e.target;
    const cartBtnCheck = e.target.innerText === "Add to Cart";

    if(cartBtnCheck === true){
        const treeName = cartBtn.parentNode.parentNode.childNodes[1].childNodes[3].innerText;
        const treePrice = cartBtn.parentNode.childNodes[1].childNodes[3].childNodes[1].innerText;
        const treeQuantity = 1;
        const item = cart.find(product => product.name === treeName);
        if(item){
            alert(`🌳${treeName} already exist in cart🛒`)
            //item.quantity++;
        }
        else{
            alert(`🌳${treeName} added to cart🛒`)
           cart.push({name:treeName, price:treePrice, quantity:treeQuantity})
        }
        displayCartItems(cart)
    }
    
})

// increase quantity
const increaseQuantity = (name) =>{
    const item = cart.find(product => product.name === name);
    if (item) {
        item.quantity++;
    }
    displayCartItems(cart);
}

// decrease quantity
const decreaseQuantity = (name) =>{
    const item = cart.find(product => product.name === name);
    if (item && item.quantity > 1) {
        item.quantity--;
    }
    else{
        deleteItem(name);
    }
    displayCartItems(cart);
}

// display cart item
const displayCartItems = (items) =>{
    cartBox.innerHTML = "";
    items.forEach(item => {
        cartBox.innerHTML += `
            <div class="flex justify-between items-center bg-green-50 p-2 rounded-lg mb-2">
                <div>
                <h3 class="text-sm font-semibold">${item.name}</h3>

                <div class="flex gap-1"><p class="text-gray-500 items-center">৳<span>${item.price}</span> x</p> 
                    <button onclick="decreaseQuantity('${item.name}')" class="cursor-pointer">➖</button>
                    <p class="text-gray-500">${item.quantity}</p>
                    <button onclick="increaseQuantity('${item.name}')" class="cursor-pointer">➕</button>
                </div>

                </div>
                <div onclick="deleteItem('${item.name}')" class="cursor-pointer">❌</div>
            </div>
        `
    })
    totalPriceCalculate()
}


// delete item from cart
const deleteItem = (name) =>{
    const filteredItems = cart.filter(item => item.name !== name);
    cart = filteredItems;
    displayCartItems(cart)
}

// calculate total price
const totalPriceCalculate = () =>{
   const totalSum =  cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0)
   document.getElementById("total-price").innerText = totalSum;
}


// show loading
const showLoading = () =>{
    plantsContainer.innerHTML = `<div class="mx-auto mt-20 col-span-full"><span class="loading loading-bars loading-xl"></span></div>`
}

loadCategories()
loadAllPlants()


