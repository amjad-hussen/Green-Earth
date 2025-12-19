const showPlant = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
        .then((res) => res.json())
        .then((json) => console.log(json.plants))
}


const display = (cards) => {
    console.log(display)
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = "";

    for (const card of cards) {
      
        const divElement = document.createElement('div')
        divElement.innerHTML = `
                 <div class="bg-white rounded-2xl p-4 flex flex-col h-full">
                    <img  class="h-48 w-full object-cover rounded-lg" src="${card.image}" alt="">
                    <h3 class="font-semibold text-xl mt-3">${card.name}</h3>
                    <p class="text-xs mt-2 flex-grow"> ${card.description} </p>
                    <div class="flex justify-between mt-3 items-center">
                        <h4 class="bg-[#DCFCE7] py-1 px-4 rounded-4xl text-[#15803D]">${card.category}</h4>
                        <h2 class="font-semibold">৳${card.price}</h2>
                    </div>
                    <button class="bg-[#15803D] w-full mt-3 rounded-3xl py-2 text-white ">Add to Cart</button>
                </div>
        `
        cardContainer.append(divElement)

    }
}


const leftCategoris = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then((res) => res.json())
        .then((json) => leftAside(json.categories))
}
leftCategoris()

const leftAside = (category) => {

    const leftContainer = document.getElementById('left-aside-container')
    leftContainer.innerHTML = "";

    const allElement = document.createElement('div');
    allElement.innerHTML = `
        <li onclick ="display()" id="all" class="bg-[#15803D] text-white rounded-md cursor-pointer text-xl md:mb-1 mb-4 md:p-4 list-none">
            All Trees
        </li>`;
    leftContainer.append(allElement);

    for (const categori of category) {
        const leftElement = document.createElement('div')
        leftElement.innerHTML = `
        
        <li id="${categori.category_id}" class="hover:bg-[#15803D] hover:text-white cursor-pointer text-xl md:mb-1 mb-4 md:p-4 hover:rounded-md hover:text-bold list-none">${categori.category_name}</li>
        `

        leftContainer.append(leftElement)
    }

    leftContainer.addEventListener('click', (e) => {

        if (e.target.localName === 'li') {

            const allLi = leftContainer.querySelectorAll('li')
            allLi.forEach(li => {
                li.classList.remove('bg-[#15803D]', 'text-white', 'rounded-md')
            })

            e.target.classList.add('bg-[#15803D]', 'text-white', 'rounded-md')

            cetegoryById(e.target.id)


        }

    })
}

const cetegoryById = (treesId) => {
    if (treesId === "all") {
        showPlant();
        return;

    }

    fetch(`https://openapi.programming-hero.com/api/category/${treesId}`)
     .then(res => res.json())
        .then(data => {
            display(data.category)
        })
        .catch(err => {
            console.log(err)
        })


}



showPlant()
