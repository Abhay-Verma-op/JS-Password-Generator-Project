let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase"); 
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyIcon=document.getElementById("copyIcon")


sliderValue.textContent = inputSlider.value; // we want slider value ke text content mai input slider ki value
// showing  input slider value
/* We’re directly accessing inputSlider.value.

We don’t actually need the event object e Use "input" (not "click") for sliders so it updates smoothly.

You don’t need e if you already have a reference (inputSlider), but you can use it if you want to write more generic code. */

inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});
genBtn.addEventListener("click",()=>{
    passBox.value=generatePassword()

})

let lowerChars="abcdefghiljkmnopqrstuvwxyz"
let upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let allNumbers="0123456789"
let allSymbols="!@#$%^&*()?"




function generatePassword(){
    let genPassword=""
let allChars=""

allChars+=lowercase.checked? lowerChars :""
allChars+=uppercase.checked? upperChars :""
allChars+=numbers.checked? allNumbers :""
allChars+=symbols.checked? allSymbols :""

if(allChars=="" || allChars.length==0){
  return genPassword
}
let i=1;
while(i<=inputSlider.value){
    genPassword+=allChars.charAt(Math.floor(Math.random()*  allChars.length))
    i++;
}
    return genPassword
}

copyIcon.addEventListener("click",()=>{
  if(passBox.value!="" || passBox.value.length>=1){
  navigator.clipboard.writeText(passBox.value)
  copyIcon.innerText="check";
  copyIcon.title="Password Copied"

  setTimeout(()=>{
    copyIcon.innerHTML="content_copy"

    copyIcon.title=""
  },3000)
  }
})
/* USE CASE OF IF
✅ Case:

User selects "Lowercase" + "Numbers".

allChars = "abcdefgh...012345...".

Password is generated.

❌ Case:

User selects nothing.

allChars = "".

allChars.charAt(Math.floor(Math.random() * 0)) // error

So the if is just a safety guard.

Without the if, your code would try to do: like line 70 */