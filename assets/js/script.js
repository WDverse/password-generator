const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const buttonEl = document.getElementById("button-el");
const passwordOneEl = document.getElementById("passowordOne-el");
const passwordTwo = document.getElementById("passowordTwo-el");

// Loop through characters 15 times
//On each iteration select a random char 
//Store chars into an array 

const generatePasswordOne = () => {
    const passwordOne = [];
        for (let i = 0; i < 15; i ++) {
            const randomIndexOne = Math.floor(Math.random() * characters.length);
            const randomCharsOne = characters[randomIndexOne]
            passwordOne.push(randomCharsOne);
        }
    generatePasswordTwo();
    return passwordOne.join("")
}

const generatePasswordTwo = () => {
    const passwordTwo = [];
    for  (let i = 0; i < 15; i ++) {
        let randomIndexTwo = Math.floor(Math.random() * characters.length);
        let randomCharsTwo = characters[randomIndexTwo];
        passwordTwo.push(randomCharsTwo)
    }
    
    return passwordTwo.join("")
}




buttonEl.addEventListener("click", generatePasswordOne);




