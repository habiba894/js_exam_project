var totalTime = 60; 
var timerInterval;

class Question{
    constructor (qid,qtitle,qop1,qop2,qop3,qans){
        this.qid=qid;
        this.qtitle=qtitle;
        this.qop1=qop1;
        this.qop2=qop2;
        this.qop3=qop3;
        this.qans=qans;
    }
}

var q1 = new Question("q1","What is HTML","Hyper Text Markup Langauage","Hyper Text Markdown Langauage" ,"Hyper Text Markout Langauage","Hyper Text Markup Langauage");
var q2 = new Question("q2","What is CSS","Cascading style sheet","Cascading system sheet","Cascading scene sheet","Cascading style sheet");
var q3 = new Question("q3","What is js","java", "java script","jQuery","java script");
var q4 = new Question("q4","Which symbol is used to comment a single line in JavaScript?", "//","/* */", "#", "//");

var questionsdiv =document.getElementById("questions");
var questionsarr=[q1,q2,q3,q4];
var questionshtml="";

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1)); 
        [array[i], array[j]] = [array[j], array[i]]; 
    }
}
shuffleArray(questionsarr);

for(quest of questionsarr){
    questionsdiv.innerHTML+=`
    <div class="question">

        <h3>Q${questionsarr.indexOf(quest)+1} : ${quest.qtitle}</h3>
        <label> <input type="radio" name="${quest.qid}" value="${quest.qop1}">${quest.qop1}</label>
        <label><input type="radio" name="${quest.qid}" value="${quest.qop2}">${quest.qop2}</label>
        <label><input type="radio" name="${quest.qid}" value="${quest.qop3}">${quest.qop3}</label>
    </div>`;
}
var timerDisplay = document.getElementById("timer");
timerDisplay.innerHTML = "Time left: " + totalTime + "s";
timerInterval = setInterval(function(){
    totalTime--;
    timerDisplay.innerHTML = "Time left: " + totalTime + "s";
    if(totalTime <= 0){
        clearInterval(timerInterval);
        calculateScore(); 
    }
}, 1000);  
function calculateScore(){
     clearTimeout(timerInterval);
    var score=0; 
    for(quest of questionsarr){
        var userans = document.querySelector(`input[name="${quest.qid}"]:checked`);
        if(userans && userans.value == quest.qans){        
            score++;
        }
    }

    document.forms["form1"].reset();
     document.body.removeChild(document.forms["form1"]);
     document.body.removeChild(timerDisplay);
    
    var result = document.getElementById("result");
    result.innerHTML=`your score is ${score} out of ${questionsarr.length}`;  
    result.classList.add("result");           
    if(score>=questionsarr.length/2){
        result.style.color="green";
    } else {
        result.style.color="red";
    }   
}
document.forms["form1"].addEventListener("submit", function(event){
    event.preventDefault();
    calculateScore();
});
