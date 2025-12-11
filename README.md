# Random Character & String Generator (JavaScript)

***A simple JavaScript project that generates random uppercase characters and 4-letter strings using ASCII values.***

## Features
- Generate a single random uppercase character (A–Z)
- Generate a random 4-character uppercase string
- Reset button to restore the default heading text
- Uses `String.fromCharCode()` with ASCII ranges (65–90)
## How It Works
ASCII range 65–90 corresponds to A–Z.

Math.random() generates a random number.

(90 - 65) + 65 ensures the value stays in the uppercase letter range.

String.fromCharCode() converts the ASCII value to a character.

Buttons update the h1 text accordingly.
## Code
```js
const button=document.getElementById("generate")
console.log(button)
const h1=document.querySelector("h1")

button.addEventListener("click",()=>{
    const s=String.fromCharCode(parseInt(Math.random()*(90-65)+65))
    h1.textContent=`Random character generated is ${s}`
})

const button2=document.getElementById("reset")
button2.addEventListener("click",()=>{
    h1.textContent="Generate a random text"
})

const button3=document.getElementById("generate_string")
button3.addEventListener("click",()=>{
    const str=String.fromCharCode(parseInt(Math.random()*(90-65)+65))
    const str1=String.fromCharCode(parseInt(Math.random()*(90-65)+65))
    const str2=String.fromCharCode(parseInt(Math.random()*(90-65)+65))
    const str3=String.fromCharCode(parseInt(Math.random()*(90-65)+65))
    h1.textContent=`Random String generated is ${str}${str1}${str2}${str3}`
})
