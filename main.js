import products from './products.js';

// Находим элемент с id="cards" — сюда будем выводить карточки товаров
let cards = document.querySelector('#cards')
// Находим поле ввода (input) внутри блока с id="search" — пользователь будет вводить текст для поиска
let input = document.querySelector('#search input')
// Находим кнопку (button) внутри блока с id="search" — при нажатии будем запускать фильтрацию
let button = document.querySelector('#search button')
let html = document.querySelector('html')
let select = document.querySelector('select')
let basketList = document.querySelector('#basketList')
let totalElement = document.querySelector('#totalPrice')

// LOCALSTORAGE
let basket = JSON.parse(localStorage.getItem('basket')) || []


let themes = [
    'light',
    'cupcake',
    'dark',
    'dracula',
    'garden',
    'halloween',
    'lofi',
    'luxury',
    'pastel',
    'retro',
    'synthwave',
    'valentine',
    'winter',
    "aqua",
    "autumn",
    "bumblebee",
    "business",
    "coffee",
    "dark",
    "night"
]

console.log(products);

function displayProducts(products) {
    products.map(product => {
        let card = document.createElement('div')
        card.className = 'card w-[290px] bg-base-100 shadow-xl flex-auto';
        card.innerHTML = `
                <figure>
                    <img
                    src="${product.images[0] || product.images[1]}"
                    class="h-64 w-full object-cover bg-base-300"
                    alt="Shoes" />
                </figure>
                <div class="card-body">
                    <h2 class="card-title">${product.name}</h2>
                    <p>${product.description}</p>
                    <div class="card-actions justify-end">
                        <button class="btn btn-primary" data-id="${product.id}">Buy Now</button>
                    </div>
                </div>
        `
        cards.append(card)
    })
}

displayProducts(products)

// когда пользователь нажмет на кнопку
button.addEventListener('click', () => {
    // Создаём новый массив filteredProducts, в который попадают только те товары (products),
    // у которых название (name) содержит текст, введённый пользователем в input.
    // Всё приводится к нижнему регистру (toLowerCase()), чтобы поиск не зависел от больших/маленьких букв.
    let filteredProducts = products.filter(product => product.name.toLowerCase().includes(input.value.toLowerCase()))
    cards.innerHTML = '' // очистим внутри cards
    displayProducts(filteredProducts) // Отобразить отфильтрованные данные в карточках
})

themes.map(item => {
    let option = document.createElement('option')
    option.value = item
    option.innerHTML = item
    select.append(option)
})

select.addEventListener('change', () => {
    html.setAttribute('data-theme', select.value)
})

let buyButtons = document.querySelectorAll('#cards button')

console.log(buyButtons);

buyButtons.forEach(button => {
    console.log(button)
    button.addEventListener('click', () => {
        console.log(button)
        addToBasket(button)
    })
})

    function addToBasket(button) {
    const id = button.dataset.id
    const product = products.find(item => item.id === id)
    const checkItem = basket.find(item => item.id === id)

    if (checkItem) {
        checkItem.quantity += 1
    } else {
        basket.push({ ...product, quantity: 1 })
    }

    showBasket()
    totalPrice()
    localStorage.setItem('basket', JSON.stringify(basket))
    }

function removeFromBasket() {
    
}

function showBasket() {
    basketList.innerHTML = ''
    basket.map(item => {
        let li = document.createElement('li')
        li.className = 'flex items-center justify-between w-full flex-row'
        li.innerHTML = `
            <div class="flex items-center gap-2 flex-1">
                <img src=${item.images[0]} class="size-14 rounded-lg bg-base-300" alt="" />
                <div class="text-xs">
                    <p>${item.name}</p>
                    <p>x${item?.quantity || 1}</p>
                </div>
               
            </div>
           <div class="flex items-center gap-2 w-[30%]">
                <div class="flex-1 flex gap-2">
                    <button class="btn btn-xs btn-soft">+</button>
                    <button class="btn btn-xs btn-soft">-</button>
                </div>
                <p class="text-xs flex-1 text-primary text-right">
                    ${item.price}$
                </p>
           </div>
        `
        basketList.append(li)
    })
}

showBasket()
function clearBasket() {

}

function totalPrice() {
    const total = basket.reduce((acc, item) => acc + item.price, 0)
    totalElement.innerHTML = total + "$"
    console.log(total)
}

totalPrice()