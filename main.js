



const users = [
    {email: "abror@gamil.com", password: "abror123"},
    {email: "aziz@gmail.com", password: "qwer123"},
    {email: "bekzod@gmail.com", password: "bekzod10"}
]

const form = document.querySelector("form")
const messageBox = document.getElementById("message")

form.addEventListener("submit", function(event) {
    event.preventDefault()

    const emailInput = document.getElementById("email").value
    const passwordIn = document.getElementById("password").value

    login(emailInput, passwordIn)
})

function login(emailInput, passwordIn) {
    if(emailInput == "" || passwordIn == ""){
        messageBox.style.color = "red"
        messageBox.textContent = "Barcha maydonni to‘ldiring"
        return
    }

    const foundUser = users.find(
        (user) => user.email == emailInput && user.password == passwordIn
    )

    if(foundUser) {
        messageBox.style.color = "green"
        messageBox.textContent = "Siz tizimga kirdingiz"
    } else {
        messageBox.style.color = "red"
        messageBox.textContent = "Login yoki parol xato"
    }
}
