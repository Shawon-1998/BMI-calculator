let firstUi = document.querySelector(".firstUi")
let firstInput = document.querySelector(".firstInput")
let firstError = document.querySelector(".firstError")
let firstBtn = document.querySelector(".firstBtn")

let secondUi = document.querySelector(".secondUi")
let secondInput = document.querySelector(".secondInput")
let secondBtn = document.querySelector(".secondBtn")
let secondError = document.querySelector(".secondError")
let secondHeading = document.querySelector(".secondHeading")
let secondInput2 = document.querySelector(".secondInput2")
let secondInput3 = document.querySelector(".secondInput3")

let thirdUi = document.querySelector(".thirdUi")
let thirdInput = document.querySelector(".thirdInput")
let thirdInput2 = document.querySelector(".thirdInput2")
let thirdInput3 = document.querySelector(".thirdInput3")
let thirdBtn = document.querySelector(".thirdBtn")
let thirdError = document.querySelector(".thirdError")
let thirdHeading = document.querySelector(".thirdHeading")

// let fourthUi = document.querySelector(".fourthUi")
// let fourthInput = document.querySelector(".fourthInput")
// let fourthInput2 = document.querySelector(".fourthInput2")
// let fourthInput3 = document.querySelector(".fourthInput3")
// let fourthBtn = document.querySelector(".fourthBtn")
// let fourthError = document.querySelector(".fourthError")
// let fourthHeading = document.querySelector(".fourthHeading")

firstBtn.addEventListener("click", () => {
  let value = isNaN(firstInput.value)
  if (firstInput.value == "") {
    firstError.innerHTML = "It's empty"
  } else if (!value) {
    firstError.innerHTML = "Don't use number"
  } else if (firstInput.value == "male") {
    firstUi.style.display = "none"
    secondUi.style.display = "block"
      secondInput.style.display = "none"
    secondInput2.style.display = "block"
    secondInput3.style.display = "block"
    secondHeading.innerHTML = "Male BMI Calculator"
  }
   else if (firstInput.value == "female") {
    firstUi.style.display = "none"
    secondUi.style.display = "block"
      secondInput.style.display = "none"
    secondInput2.style.display = "block"
    secondInput3.style.display = "block"
    secondHeading.innerHTML = "Female BMI Calculator"
  }
  else {
    firstError.innerHTML = "Use lowerCase, only to write male or female"
  }
})

secondBtn.addEventListener("click", () => {
  let height = Number(secondInput2.value)
  let weight = Number(secondInput3.value)
 
 let bmi =weight/Math.pow(height, 2)*10000;
 let result= bmi.toFixed(2)
  

  // if ((secondInput2.value == "")||(secondInput3.value == "")) {
  //   secondError.innerHTML = "It's empty"
  // } else if (result <18.5 ) {
  //    secondUi.style.display = "none"
  //   thirdUi.style.display = "block";
  //   thirdInput.style.display = "none";
  //   thirdBtn.style.display = "none";
  //   thirdHeading.innerHTML= `Your BMI=${result}.<br>You are underweight`
  // }
  // else if (result > 18.5 && result <= 24.5 ) {
  //    secondUi.style.display = "none"
  //   thirdUi.style.display = "block";
  //   thirdInput.style.display = "none";
  //   thirdBtn.style.display = "none";
  //   thirdHeading.innerHTML= `Your BMI=${result}.<br>You are normal`
  // } 
  //  else if (result > 24.5 && result <= 30) {
  //    secondUi.style.display = "none"
  //   thirdUi.style.display = "block";
  //   thirdInput.style.display = "none";
  //   thirdBtn.style.display = "none";
  //   thirdHeading.innerHTML= `Your BMI=${result}.<br>You are overweight`
  // } else if (result > 30 ) {
  //    secondUi.style.display = "none"
  //   thirdUi.style.display = "block";
  //   thirdInput.style.display = "none";
  //   thirdBtn.style.display = "none";
  //   thirdHeading.innerHTML= `Your BMI=${result}.<br>You are obese`
  // } else {
  //  secondError.innerHTML = "use the chart"
  // }
 
  if ((secondInput2.value == "")||(secondInput3.value == "")) {
    secondError.innerHTML = "It's empty"
  } else if (result <18.5 ) {
    //  secondUi.style.display = "none"
    // thirdUi.style.display = "block";
    // thirdInput.style.display = "none";
    // thirdBtn.style.display = "none";
   secondHeading.innerHTML= `Your BMI=${result}.<br>You are underweight`
  }
  else if (result > 18.5 && result <= 24.5 ) {
    //  secondUi.style.display = "none"
    // thirdUi.style.display = "block";
    // thirdInput.style.display = "none";
    // thirdBtn.style.display = "none";
    secondHeading.innerHTML= `Your BMI=${result}.<br>You are normal`
  } 
   else if (result > 24.5 && result <= 30) {
    //  secondUi.style.display = "none"
    // thirdUi.style.display = "block";
    // thirdInput.style.display = "none";
    // thirdBtn.style.display = "none";
    secondHeading.innerHTML= `Your BMI=${result}.<br>You are overweight`
  } else if (result > 30 ) {
    //  secondUi.style.display = "none"
    // thirdUi.style.display = "block";
    // thirdInput.style.display = "none";
    // thirdBtn.style.display = "none";
    secondHeading.innerHTML= `Your BMI=${result}.<br>You are obese`
  } else {
   secondError.innerHTML = "use the chart"
  }
 
})











// thirdBtn.addEventListener("click", () => {
//   let value = Number(thirdInput.value)
//   if (thirdInput.value == "") {
//     thirdError.innerHTML = "It's empty"
//   } else if (!value) {
//     thirdError.innerHTML = "Don't use letter"
//   } else {
//     thirdUi.style.display = "none"
//     fourthUi.style.display = "block"
//   }
 
// })
