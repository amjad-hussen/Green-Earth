const loadCategory = () => {
    const url = "https://openapi.programming-hero.com/api/categories"
    const catContainer = document.getElementById('left-aside-container');

    catContainer.innerHTML = `<span className="loading loading-dots loading-md"></span>`;

    fetch(url)
        .then(res => res.json())
        .then(data => displayCategory(data.categories))
}


const loadTrees = (id) => {
    const treesContainer = document.getElementById('card-container');

    treesContainer.innerHTML = `<span className="loading loading-dots loading-md"></span>`;


    if (id === 'all') {
        const catAll = `https://openapi.programming-hero.com/api/plants`
        fetch(catAll)
            .then(res => res.json())
            .then(data => displayTrees(data.plants))
        return


    }
    const catIdUrl = `https://openapi.programming-hero.com/api/category/${id}`
    fetch(catIdUrl)
        .then(res => res.json())
        .then(data => displayTrees(data.plants))
}

const treeDetails = (id) => {
    const detailsUrl = `https://openapi.programming-hero.com/api/plant/${id}`
    fetch(detailsUrl)
        .then(res => res.json())
        .then(data => console.log(data.plantsgit))
}



const displayCategory = (category) => {

    const catContainer = document.getElementById('left-aside-container')
    catContainer.innerHTML = "";

    const allElement = document.createElement('div');
    allElement.innerHTML = `
        <li  id="all" class="hover:bg-[#15803D] hover:text-white hover:rounded-md hover:text-bold bg-[#15803D]  text-white rounded-md cursor-pointer text-xl md:mb-1 mb-4 md:p-4 list-none">
            All Trees
        </li>`;
    catContainer.append(allElement);

    for (const cat of category) {
        const leftElement = document.createElement('div')
        leftElement.innerHTML = `
        
        <li id="${cat.id}" class="hover:bg-[#15803D] hover:text-white cursor-pointer text-xl md:mb-1 mb-4 md:p-4 hover:rounded-md hover:text-bold list-none">${cat.category_name}</li>
        `

        catContainer.append(leftElement)
    }

    catContainer.addEventListener('click', (e) => {
        const li = e.target.closest('li');

        if (!li)
            return;

        const allLi = catContainer.querySelectorAll('li');
        allLi.forEach(item => {
            item.classList.remove('bg-[#15803D]', 'text-white', 'rounded-md');
        });

        li.classList.add('bg-[#15803D]', 'text-white', 'rounded-md');

        const id = li.id === 'all' ? 'all' : li.id;
        loadTrees(id);
    })
}



const displayTrees = (tress) => {
    const treesContainer = document.getElementById('card-container')
    treesContainer.innerHTML = '';

    for (const tree of tress) {
        const divElement = document.createElement('div')
        divElement.innerHTML = `
                 <div class="bg-white rounded-2xl p-4 flex flex-col h-full">
                    <img  class="h-48 w-full object-cover rounded-lg" src="${tree.image}" alt="">
                    <h3 onclick = "treeDetails(${tree.id})" class="font-semibold cursor-pointer text-xl mt-3">${tree.name}</h3>
                    <p class="text-xs mt-2 flex-grow"> ${tree.description} </p>
                    <div class="flex justify-between mt-3 items-center">
                        <h4 class="bg-[#DCFCE7] py-1 px-4 rounded-4xl text-[#15803D]">${tree.category}</h4>
                        <h2 class="font-semibold">৳${tree.price}</h2>
                    </div>
                    <button class="bg-[#15803D] w-full mt-3 rounded-3xl py-2 text-white ">Add to Cart</button>
                </div>
        `

        divElement.querySelector('h3').addEventListener('click', () => {
            openModal(tree);
        });

        divElement.querySelector('button').addEventListener('click', () => {
            addToCart(tree);
        });

        treesContainer.append(divElement)
    }
}

const openModal = (tree) => {
    document.getElementById('modal_name').innerText = tree.name;
    document.getElementById('modal_image').src = tree.image;
    document.getElementById('modal_description').innerText = tree.description;
    document.getElementById('modal_category').innerText = tree.category;
    document.getElementById('modal_price').innerText = `৳${tree.price}`;

    document.getElementById('tree_modal').showModal();
}

const closeModal = () => {
    document.getElementById('tree_modal').close();
}



loadCategory()
loadTrees('all')

let cart = [];

const updateCart = () => {
    const cartContainer = document.getElementById('cart-items');
    const totalAmountEl = document.getElementById('total-amount');

    cartContainer.innerHTML = '';

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const cartItem = document.createElement('div');
        cartItem.classList.add('flex', 'justify-between', 'items-center', 'bg-white', 'p-2', 'rounded');

        cartItem.innerHTML = `
            <div>
                <h3 class="font-semibold">${item.name}</h3>
                <p class="text-sm text-gray-600">${item.category}</p>
            </div>
            <div class="flex items-center gap-2">
                <span class="font-semibold">৳${item.price}</span>
                <button class="text-red-500 font-bold text-xl">✕</button>
            </div>
        `;


        cartItem.querySelector('button').addEventListener('click', () => {
            cart.splice(index, 1);
            updateCart();
        });

        cartContainer.appendChild(cartItem);
    });

    totalAmountEl.innerText = total;
}

const addToCart = (tree) => {
    cart.push(tree);
    updateCart();
}

