document.getElementById("button").addEventListener("click", (e)=> {
 e.preventDefault()
    let email = document.getElementById("logemail").value
    let pass = document.getElementById("logpass").value
    console.log(pass);
    
    if (email = "ro@bin.com" && pass.length === 4) {
        window.location.href = "../main.html"
      
        
    } else {
        alert("e and p tik nai")
    }
    
})