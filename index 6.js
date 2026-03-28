let x = 18 
let yers = prompt("сколько тебе лет?")

switch (true) {
    case (yers >= x ):
        alert ("Добро пожаловать!")
        break;
    
        case (yers < x ):
        alert ("Тебе тут не рады!!!")
 break;
    default:
        alert ("Попробуй ещё раз!")
        break;
}

let s = prompt("Какой сейчас месяц года?")

switch (true) {
    case (s == 12 || 1 || 2):
        alert("Сейчас зима, не замёрзни")
        break;
    case (s == 3||4||5):
        alert("Сейчас весна, ну вот снеговик растаил")
        break;
    case (s == 6||7||8):
        alert("Сейчас лето, пора купаться")
        break;
    case (s == 9):
        alert("Сейчас сентябрь и он горит")
        break;
    case (s == 10||11):
        alert("Сейчас осень, нука не отлынивай от учёбы")
        break;
 default:
        alert ("Попробуй ещё раз!")
        break;
}