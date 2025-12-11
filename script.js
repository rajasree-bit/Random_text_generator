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