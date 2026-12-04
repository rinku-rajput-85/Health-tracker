
function showPage(id){
    let pages = document.getElementsByClassName("page");
    for(let i=0; i<pages.length; i++){
        pages[i].style.display = "none";
    }
    document.getElementById(id).style.display = "block";
}

// Mood
function setMood(mood){
    document.getElementById("moodText").innerText = "Today's mood: " + mood;
}

// Water Tracker
let water = 0;
function addWater(){
    water++;
    document.getElementById("water").innerText = water;
    document.getElementById("totalWater").innerText = water;
    if(water == 8){
        alert("Shabash! 8 glass completed");
    }
}

// Steps
function checkSteps(){
    let s = document.getElementById("steps").value;
    if(s >= 8000){
        document.getElementById("stepsResult").innerText = "Cool! Target Completed";
    } else {
        document.getElementById("stepsResult").innerText = "Thoda aur chalo, 8000 target hai";
    }
}

// BMI
function calcBMI(){
    let w = document.getElementById("weight").value;
    let hFeet = document.getElementById("height").value;
    let hMeter = hFeet * 0.3048;
    let bmi = w / (hMeter * hMeter);
    document.getElementById("bmiResult").innerText = "Aapka BMI hai: " + bmi.toFixed(2);
}

// Exercise
let ex = 0;
function done(btn){
    btn.innerText = "Done ✅";
    btn.disabled = true;
    ex++;
    document.getElementById("totalEx").innerText = ex;
}