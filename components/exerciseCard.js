const ExerciseCard = {

create(exercise){

let sets="";

for(let i=1;i<=exercise.sets;i++){

sets+=`

<div class="set-row" data-set="${i}">

<span>Set ${i}</span>

<input
type="number"
class="weight"
placeholder="kg">

<input
type="number"
class="reps"
placeholder="reps">

<button
class="tick-btn"
onclick="ExerciseCard.complete(this)">

✓

</button>

</div>

`;

}

return `

<div class="exercise-card">

<h3>${exercise.name}</h3>

<div class="exercise-info">

<div>

<strong>Sets</strong><br>

${exercise.sets}

</div>

<div>

<strong>Reps</strong><br>

${exercise.reps}

</div>

<div>

<strong>RIR</strong><br>

${exercise.rir}

</div>

<div>

<strong>Rest</strong><br>

${exercise.rest}

</div>

</div>

<div class="set-container">

${sets}

</div>

</div>

`;

},

complete(button){

const row=button.parentElement;

row.classList.add("completed");

button.classList.add("completed");

button.innerHTML="✔";

button.disabled=true;

Storage.save();

}

};