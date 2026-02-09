const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const buttonEl = document.getElementById("button-el");
const passwordOneEl = document.getElementById("passwordOne-el");
const passwordTwoEl = document.getElementById("passwordTwo-el");
const copyBtnOne = document.getElementById("copy-one");
const copyBtnTwo = document.getElementById("copy-two");
const lengthInputEl = document.getElementById ("length-input");
const lengthValueEl = document.getElementById("length-value")


lengthValueEl.textContent = lengthInputEl.value;
lengthInputEl.addEventListener("input", ()=> {
    lengthValueEl.textContent = lengthInputEl.value;
    renderPassword();
})

function generatePassword (length) {
    let password = "";
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password+= characters[randomIndex]
    }
    return password;
}

function renderPassword () {
    const length = Number(lengthInputEl.value)
    passwordOneEl.textContent = generatePassword(length);
    passwordTwoEl.textContent = generatePassword(length);
}


 const copyToClipboard = async (passwordEl, btnEl) => {
    if (!passwordEl.textContent){
        alert("Generate passwords first!")
        return
    }
    try {
        await navigator.clipboard.writeText(passwordEl.textContent)
        btnEl.textContent = "Copied";

        setTimeout(()=> {
            btnEl.textContent = "Copy"
        }, 1000)
    }catch {
        btnEl.textContent = "Failed to copy"
    }

}

buttonEl.addEventListener("click", renderPassword);

copyBtnOne.addEventListener("click", ()=> {
    copyToClipboard(passwordOneEl, copyBtnOne)
})
copyBtnTwo.addEventListener("click", ()=> {
    copyToClipboard(passwordTwoEl, copyBtnTwo)
})




