let gender = prompt("Enter your gender (male/female):").toLowerCase();

let maleGaali = ["bkl", "ch**tya", "g**du", "harami", "motherboard"];
let femaleGaali = ["kuttiya", "kam*ni", "suar", "chomu"];

let ans = document.getElementById("ans")

function getAns(){
    let val1 = document.getElementById("input1").value
    let val2 = document.getElementById("input2").value

    let result = Number(val1) + Number(val2)
    ans.innerText = "Loading....."

    setTimeout(()=>{
        ans.innerHTML = "Processing..."
    }, 2000)

    setTimeout(()=>{
        ans.innerHTML = "Integrating AI and ML..."
    }, 5000)

    setTimeout(()=>{
        ans.innerHTML = "Calling Elon Musk..."
    }, 9000)

    setTimeout(()=>{
        new Audio("fahh.mp3").play()
        if(gender === "male"){
            let randomIndex = Math.floor(Math.random() * maleGaali.length);
            ans.innerHTML = `Itna bhi nahi aata tujhe ${maleGaali[randomIndex]}...`
        } else if(gender === "female"){
            let randomIndex = Math.floor(Math.random() * femaleGaali.length);
            ans.innerHTML = `Itna bhi nahi aata tujhe ${femaleGaali[randomIndex]}...`
        }else{
            ans.innerHTML = "Tujhe tera gender nahi pata, chakka hai tu...."
        }
    }, 14000)
}