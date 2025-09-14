// Question Bank
const questions = {
  aptitude: {
    "Time & Work": [
      { question:"A can do a work in 10 days, B in 15 days. Together?", options:["6 days","5 days","7 days","8 days"], answer:"6 days" },
      { question:"If 3 men complete work in 10 days, 5 men?", options:["6 days","8 days","5 days","7 days"], answer:"6 days" },
      { question:"C alone can finish a job in 20 days. If A and C work together, how long?", options:["8 days","10 days","12 days","15 days"], answer:"8 days" },
      { question:"A and B together can do a work in 12 days. B alone in 18 days. A alone?", options:["24 days","36 days","27 days","30 days"], answer:"36 days" },
      { question:"If A does half as much work as B in one day, together in 9 days. B alone?", options:["13.5 days","18 days","27 days","9 days"], answer:"13.5 days" },
      { question:"A, B, C can do a work in 10, 20, 30 days. Together?", options:["5 days","6 days","7 days","8 days"], answer:"5 days" },
      { question:"If 4 men or 6 women can do a work in 12 days, 1 man and 1 woman?", options:["36 days","24 days","18 days","12 days"], answer:"36 days" },
      { question:"A and B can do a work in 8 days, B and C in 12 days, C and A in 16 days. All together?", options:["12 days","8 days","6 days","10 days"], answer:"6 days" },
      { question:"A can do a work in 15 days, B in 10 days. If B leaves after 2 days, A finishes the rest. Total days?", options:["10","12","13","14"], answer:"13" },
      { question:"If A and B together can do a work in 5 days, A alone in 8 days. B alone?", options:["13.33 days","10 days","7 days","5 days"], answer:"13.33 days" }
    ],
    "Profit & Loss": [
      { question:"CP=500, SP=600, profit?", options:["100","90","120","110"], answer:"100" },
      { question:"CP=400, SP=350, loss?", options:["50","40","60","45"], answer:"50" },
      { question:"Profit is 20% of CP. If CP=200, SP?", options:["240","220","200","250"], answer:"240" },
      { question:"Loss is 10% of CP. If CP=500, SP?", options:["450","400","480","470"], answer:"450" },
      { question:"If SP=300, profit=20%, CP?", options:["250","260","270","280"], answer:"250" },
      { question:"If SP=400, loss=25%, CP?", options:["533.33","500","600","450"], answer:"533.33" },
      { question:"If CP=600, profit=15%, SP?", options:["690","700","650","720"], answer:"690" },
      { question:"If CP=800, loss=20%, SP?", options:["640","700","750","600"], answer:"640" },
      { question:"Profit percent if CP=500, SP=600?", options:["20%","25%","15%","10%"], answer:"20%" },
      { question:"Loss percent if CP=400, SP=350?", options:["12.5%","10%","15%","20%"], answer:"12.5%" }
    ]
  },
  dbms: {
    "SQL": [
      { question:"Command to remove table?", options:["DELETE","DROP","TRUNCATE","REMOVE"], answer:"DROP" },
      { question:"Command to add a column?", options:["ALTER TABLE","UPDATE TABLE","ADD COLUMN","MODIFY TABLE"], answer:"ALTER TABLE" },
      { question:"Which SQL clause is used to filter records?", options:["WHERE","ORDER BY","GROUP BY","HAVING"], answer:"WHERE" },
      { question:"Which command is used to remove all records from a table?", options:["DELETE","DROP","TRUNCATE","REMOVE"], answer:"TRUNCATE" },
      { question:"Which SQL keyword is used to sort results?", options:["ORDER BY","GROUP BY","SORT","WHERE"], answer:"ORDER BY" },
      { question:"Which function returns the number of rows?", options:["COUNT()","SUM()","AVG()","MAX()"], answer:"COUNT()" },
      { question:"Which SQL statement is used to update data?", options:["UPDATE","ALTER","MODIFY","SET"], answer:"UPDATE" },
      { question:"Which SQL keyword is used to combine rows from two tables?", options:["JOIN","MERGE","UNION","GROUP"], answer:"JOIN" },
      { question:"Which command is used to remove a database?", options:["DROP DATABASE","DELETE DATABASE","REMOVE DATABASE","TRUNCATE DATABASE"], answer:"DROP DATABASE" },
      { question:"Which SQL clause is used to group rows?", options:["GROUP BY","ORDER BY","WHERE","HAVING"], answer:"GROUP BY" }
    ],
    "Normalization": [
      { question:"Which normal form is based on transitive dependency?", options:["1NF","2NF","3NF","BCNF"], answer:"3NF" },
      { question:"Goal of normalization?", options:["Redundancy removal","Query speed","Integrity","Security"], answer:"Redundancy removal" },
      { question:"Which normal form removes partial dependency?", options:["1NF","2NF","3NF","BCNF"], answer:"2NF" },
      { question:"Which normal form removes multi-valued dependency?", options:["1NF","2NF","4NF","BCNF"], answer:"4NF" },
      { question:"Which normal form removes transitive dependency?", options:["1NF","2NF","3NF","BCNF"], answer:"3NF" },
      { question:"Which normal form is based on candidate key?", options:["1NF","2NF","BCNF","3NF"], answer:"BCNF" },
      { question:"Which normal form removes duplicate rows?", options:["1NF","2NF","3NF","BCNF"], answer:"1NF" },
      { question:"Which normal form is based on functional dependency?", options:["1NF","2NF","3NF","BCNF"], answer:"2NF" },
      { question:"Which normal form removes all redundancy?", options:["1NF","2NF","3NF","5NF"], answer:"5NF" },
      { question:"Which normal form is based on super key?", options:["1NF","2NF","3NF","BCNF"], answer:"BCNF" }
    ]
  },
  dsa: {
    "Arrays": [
      { question:"Max product of [1,2,3,4]?", options:["12","8","6","10"], answer:"12" },
      { question:"Searching unsorted array?", options:["O(1)","O(n)","O(log n)","O(n log n)"], answer:"O(n)" },
      { question:"Accessing nth element in array?", options:["O(1)","O(n)","O(log n)","O(n log n)"], answer:"O(1)" },
      { question:"Which is not a valid array operation?", options:["push","pop","insert","delete"], answer:"insert" },
      { question:"Which method returns array length?", options:["size()","length","count()","getLength()"], answer:"length" },
      { question:"Which is fastest for searching sorted array?", options:["Linear Search","Binary Search","Bubble Sort","Selection Sort"], answer:"Binary Search" },
      { question:"Which is used to reverse an array?", options:["reverse()","flip()","invert()","swap()"], answer:"reverse()" },
      { question:"Which is not a type of array?", options:["1D","2D","3D","4D"], answer:"4D" },
      { question:"Which is used to add element at end?", options:["push","pop","shift","unshift"], answer:"push" },
      { question:"Which is used to remove first element?", options:["pop","shift","splice","delete"], answer:"shift" }
    ],
    "Sorting": [
      { question:"Time complexity of Bubble Sort?", options:["O(n)","O(n^2)","O(log n)","O(n log n)"], answer:"O(n^2)" },
      { question:"MergeSort complexity?", options:["O(n)","O(n^2)","O(log n)","O(n log n)"], answer:"O(n log n)" },
      { question:"Which sort is best for nearly sorted data?", options:["Bubble Sort","Insertion Sort","Selection Sort","Quick Sort"], answer:"Insertion Sort" },
      { question:"Which sort is not comparison based?", options:["Merge Sort","Quick Sort","Counting Sort","Heap Sort"], answer:"Counting Sort" },
      { question:"Which sort is stable?", options:["Selection Sort","Quick Sort","Bubble Sort","Heap Sort"], answer:"Bubble Sort" },
      { question:"Which sort has worst case O(n^2)?", options:["Merge Sort","Quick Sort","Bubble Sort","Counting Sort"], answer:"Bubble Sort" },
      { question:"Which sort is divide and conquer?", options:["Bubble Sort","Quick Sort","Selection Sort","Insertion Sort"], answer:"Quick Sort" },
      { question:"Which sort is not in-place?", options:["Bubble Sort","Merge Sort","Quick Sort","Selection Sort"], answer:"Merge Sort" },
      { question:"Which sort is best for large data?", options:["Bubble Sort","Quick Sort","Selection Sort","Merge Sort"], answer:"Merge Sort" },
      { question:"Which sort is recursive?", options:["Bubble Sort","Selection Sort","Merge Sort","Insertion Sort"], answer:"Merge Sort" },
      { question:"Which sort is not stable?", options:["Bubble Sort","Selection Sort","Insertion Sort","Counting Sort"], answer:"Selection Sort" }
    ]
  }
};

// DOM Elements
const subjectSelect = document.getElementById("subject");
const topicSelect = document.getElementById("topic");
const quizBox = document.querySelector(".quiz-box");
const questionEl = document.getElementById("question");
const optionBtns = Array.from(document.querySelectorAll(".option-btn"));
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progressBar = document.getElementById("progress-bar");
const resultBox = document.querySelector(".result-box");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart");
const startBtn = document.getElementById("start");
const selectionBox = document.querySelector(".selection");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const stars = document.getElementById("stars");
const confetti = document.getElementById("confetti");

let currentSubject="", currentTopic="", currentIndex=0, score=0, currentQuestions=[];

// Populate topics when subject changes
subjectSelect.addEventListener("change", () => {
  currentSubject = subjectSelect.value;
  topicSelect.innerHTML = '<option value="">--Select Topic--</option>';
  if(currentSubject){
    Object.keys(questions[currentSubject]).forEach(topic=>{
      const opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = topic;
      topicSelect.appendChild(opt);
    });
    topicSelect.disabled = false;
  } else {
    topicSelect.disabled = true;
  }
  quizBox.classList.add("hidden");
  resultBox.classList.add("hidden");
});

// Load questions when topic changes
topicSelect.addEventListener("change", () => {
  currentTopic = topicSelect.value;
  if(currentTopic){
    startBtn.classList.remove("hidden");
  } else {
    startBtn.classList.add("hidden");
  }
});

startBtn.addEventListener("click", () => {
  if(currentSubject && currentTopic){
    currentQuestions = [...questions[currentSubject][currentTopic]];
    currentIndex = 0; score = 0;
    selectionBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
    loadQuestion();
  }
});

// Load question
function loadQuestion(){
  const q = currentQuestions[currentIndex];
  questionEl.textContent = `${currentIndex+1}. ${q.question}`;
  optionBtns.forEach((btn,i)=>{
    btn.textContent = q.options[i];
    btn.style.background="#e0e0e0";
    btn.disabled = false;
  });
  updateProgress();
}

// Option click
optionBtns.forEach(btn=>{
  btn.addEventListener("click", e=>{
    const selected = e.target.textContent;
    const correct = currentQuestions[currentIndex].answer;
    if(selected===correct){ score++; e.target.style.background="#28a745"; } 
    else{ e.target.style.background="#dc3545"; 
      optionBtns.forEach(b=>{ if(b.textContent===correct) b.style.background="#28a745"; });
    }
    optionBtns.forEach(b=>b.disabled=true);
  });
});

// Navigation
nextBtn.addEventListener("click", () => {
  if(currentIndex < currentQuestions.length-1){ currentIndex++; loadQuestion(); }
  else showResult();
});
prevBtn.addEventListener("click", () => {
  if(currentIndex>0){ currentIndex--; loadQuestion(); }
});

// Progress
function updateProgress(){
  progressBar.style.width = ((currentIndex+1)/currentQuestions.length*100)+"%";
}

// Show result
function showResult(){
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${currentQuestions.length}`;
  // Unique result: stars, confetti, message
  let starCount = Math.round((score/currentQuestions.length)*5);
  stars.innerHTML = "";
  for(let i=0;i<starCount;i++) stars.innerHTML += "★";
  for(let i=starCount;i<5;i++) stars.innerHTML += "☆";
  let msg = "";
  if(score === currentQuestions.length) msg = "Perfect! You nailed it!";
  else if(score >= currentQuestions.length*0.7) msg = "Great job! You're almost there!";
  else if(score >= currentQuestions.length*0.4) msg = "Good effort! Keep practicing!";
  else msg = "Don't worry, try again for a surprise!";
  resultMessage.textContent = msg;
  resultTitle.textContent = ["🎉 Surprise! 🎉","✨ Well Done! ✨","🌟 Quiz Over! 🌟"][Math.floor(Math.random()*3)];
  launchConfetti();
}

function launchConfetti(){
  confetti.innerHTML = "";
  for(let i=0;i<30;i++){
    let div = document.createElement("div");
    div.style.position = "absolute";
    div.style.left = Math.random()*100+"%";
    div.style.top = "-20px";
    div.style.width = "12px";
    div.style.height = "12px";
    div.style.borderRadius = "50%";
    div.style.background = `hsl(${Math.random()*360},80%,60%)`;
    div.style.opacity = 0.8;
    div.style.animation = `fall 1.2s ${Math.random()}s forwards`;
    confetti.appendChild(div);
  }
}

// Restart
restartBtn.addEventListener("click", ()=>{
  subjectSelect.value=""; topicSelect.innerHTML='<option value="">--Select Topic--</option>';
  topicSelect.disabled = true;
  selectionBox.classList.remove("hidden");
  startBtn.classList.add("hidden");
  quizBox.classList.add("hidden");
  resultBox.classList.add("hidden");
  confetti.innerHTML = "";
  stars.innerHTML = "";
  resultMessage.textContent = "";
});
