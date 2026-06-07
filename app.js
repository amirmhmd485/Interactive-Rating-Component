let container = document.querySelector(".container");
let allLis = document.querySelectorAll("ul.numbers li")
let submitBtn = document.querySelector(".send")

allLis.forEach((li) => {
    li.addEventListener("click" , function(e){
        allLis.forEach((l) => {
            l.classList.remove("active");
        })
        li.classList.add("active");
    })
})
function sendFeedBack(){
    allLis.forEach((li) => {
        if(li.classList.contains("active")){
            Sended(li.getAttribute("data-index"));
        }
    })
}
function Sended(rate){
    container.classList.add("send");
    container.innerHTML = `
        <div class = "image">
            <img src="images/illustration-thank-you.svg" alt = "Phone_pic">
            <span class="feedback">You Selected ${rate} out of 5</span>
        </div>
        <div class= "text">
            <h2>Thank You</h2>
            <p>
                We appreciate you taking the time to give a rating. If you ever need more support,
                don’t hesitate to get in touch!
            </p>
        </div>
    `
}
submitBtn.addEventListener("click" , sendFeedBack)
