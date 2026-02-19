// 1) Напишите функцию для извлечения чисел - это функция которая принимает строку и возвращает массив всех чисел в строке 





// const extractNumbers = (str) => {
//     return (str.match(/\d/g) || []).map(Number)
// }

// console.log(extractNumbers("a1fg5hj6")) 








// 2) Напишите функцию рекурсию которая будет выводить в консоль числа фибоначчи с задержкой в одну секунду (ограничение число 144)





// const fib = (a = 0, b = 1) => {
//   if (a > 144) return
//   console.log(a)
//   setTimeout(() => fib(b, a + b), 1000)
// }

// fib()







// 3) Сделать запрос на API используя async await и try catch 
// Делайте запроса на этот API => https://fakestoreapi.com/products
// Из полученных данных возьмите ключ title у каждого объекта и выведите их в консоль 






// const getTitles = async () => {
//     try {
//         const response = await fetch("https://fakestoreapi.com/products")
//         const data = await response.json()
//         data.forEach((item) =>
//             {
//                     console.log(item.title);
                    
//                 }
//     ) 
//     } catch(error) {
//         console.log(error);
//     }
// }

// getTitles()






// 4) Создайте 5 кнопок внутри которого будут названия цветов на английском

// При помощи делегирования событий сделайте так чтобы при нажатии на какую либо из кнопок менялся цвет заднего фона body на цвет нажатой кнопки





// const colorDiv = document.querySelector("#colors")

// colorDiv.addEventListener("click", e => {
//   if (e.target.tagName === "BUTTON") {
//     document.body.style.backgroundColor = e.target.textContent
//   }
// })







// 5) Создайте кнопку которая будет отображать блок либо скрывать его
// Надо сделать блок просто квадратным, а рядом кнопка , если нажать на  неё то блок скроется, если снова нажать на ту же кнопку то блок снова покажется





// const box = document.querySelector("#box")
// const toggleBtn = document.querySelector("#toggleBtn")

// toggleBtn.addEventListener("click", () => {
//   box.style.display = box.style.display === "none" ? "block" : "none"
// })









// 6) Отобразите на странице цифру ноль и начните его увеличивать на +1 каждую мили-секунду  - остановите отсчёт когда счётчик дойдёт до 100





// const numberSpan = document.querySelector("#number")
// let count = 0

// const interval = setInterval(() => {
//     numberSpan.textContent = count 
//     count++   
//     if (count > 100) clearInterval(interval) 
// }, 1) 









// 7) Создайте кнопку при нажатии на которую будет отправляться GET запрос на JSON и полученные данные от туда выводите в консоль (JSON создавайте на своё усмотрение) используйте async await






// const getBtn = document.querySelector("#get")

// getBtn.addEventListener("click", async () => {
//     try {
//         const response = await fetch("data.json")
//         const data = await response.json()
//         console.log(data);
//     } catch(err) {
//         console.log(err);
        
//     }
// })




