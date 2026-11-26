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
        ans.innerText = "Tujhe Itna bhi nahi aata bkl..."
    }, 14000)
}