const Products = {
    crazy: {
        id: 1,
        name: "Crazy",
        price: 31000,
        amount: 0,
        img: "./images/burger_1.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    light: {
        id: 2,
        name: "Light",
        price: 26000,
        amount: 0,
        img: "./images/burger_2.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    cheeseburger: {
        id: 3,
        name: "CheeseBurger",
        price: 29000,
        amount: 0,
        img: "./images/burger_3.png",
        get Summ() {
            return this.price * this.amount
        }
    },
    dburger: {
        id: 4,
        name: "dBurger",
        price: 29000,
        amount: 0,
        img: "./images/burger_4.png",
        get Summ() {
            return this.price * this.amount
        }
    },
}

const btns = document.querySelectorAll('.card__shop'),
    shop = document.querySelector('.shop'),
    basket = document.querySelector('.basket'),
    basketClose = document.querySelector('.basket__close'),
    shopItem = document.querySelector('.shop__item '),
    cards = document.querySelectorAll('.card__img'),
    headerImg = document.querySelector('.header__img');
const src2= headerImg.getAttribute('src')

cards.forEach(card=>{
    card.addEventListener("click",()=>{
        const src = card.getAttribute('src')
        headerImg.setAttribute('src',src)
        
        
        


    })
})



let reload = document.querySelector(".reloadnum");
let reloadDiv = document.querySelector(".reload");
let start = 1;

let interval = setInterval(() => {
  reload.innerHTML = start;

  if (start === 20) {
    reloadDiv.style.background = 'red';
  } else if (start === 40) {
    reloadDiv.style.background = 'blue';
  } else if (start === 60) {
    reloadDiv.style.background = 'green';
  } else if (start === 80) {
    reloadDiv.style.background = 'yellow';
  } else if (start === 100) {
    reloadDiv.style.background = 'orange';
    clearInterval(interval);
  }

  start++;
}, 20);




btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault()
        const parent = btn.closest('.card'),
            parentId = parent.getAttribute('id')
        Products[parentId].amount++
        basketInfo()
    })
})
function basketInfo() {
    const productsArr = []
    const basketBox = document.querySelector(".basket__box");

    for (const key in Products) {
        const pk = Products[key]
        const span = document.querySelector(`#${key} .card__item`)
        if (pk.amount) {
            productsArr.push(pk)
            span.classList.add('active')
            span.innerHTML = pk.amount
        }
        
    }
    console.log("mana");

    
    
    
    shopItem.classList.add('active')
    let allAmount = 0
    for (let i = 0; i < productsArr.length; i++) {
        allAmount += productsArr[i].amount
    }
    shopItem.innerHTML = allAmount
    shopItem.innerHTML >= 10
        ? shopItem.style = `width:25px;height:25px`
        : shopItem.style = `width:20px;height:20px`;


    


}

shop.onclick = () => {
    basket.classList.add('active')
}

basketClose.onclick = () => {
    basket.classList.remove('active')


}

