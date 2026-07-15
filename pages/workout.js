const WorkoutPage = {

load(day){

const workout = appData.workouts[day];

const container = document.getElementById("workoutContainer");

let html = `

<div class="card">

<h2>${workout.title}</h2>

<p>${workout.focus.join(" • ")}</p>

<div class="day-tabs">

<button class="day-btn ${day==="sunday"?"active":""}" onclick="loadWorkout('sunday')">Sunday</button>

<button class="day-btn ${day==="tuesday"?"active":""}" onclick="loadWorkout('tuesday')">Tuesday</button>

<button class="day-btn ${day==="wednesday"?"active":""}" onclick="loadWorkout('wednesday')">Wednesday</button>

<button class="day-btn ${day==="friday"?"active":""}" onclick="loadWorkout('friday')">Friday</button>

</div>

</div>

`;

workout.exercises.forEach(exercise=>{

html += ExerciseCard.create(exercise);

});

html += `

<div class="timer-card">

<h2>Rest Timer</h2>

<h1 id="timerDisplay">02:00</h1>

<button class="primary-btn" onclick="Timer.start()">

Start Rest Timer

</button>

</div>

`;

container.innerHTML = html;

Timer.update();

}

};