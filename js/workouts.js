let currentDay = "sunday";

function loadWorkout(day){

    currentDay = day;

    WorkoutPage.load(day);

}

function nextWorkout(){

    const days = [
        "sunday",
        "tuesday",
        "wednesday",
        "friday"
    ];

    let index = days.indexOf(currentDay);

    index++;

    if(index >= days.length){

        index = 0;

    }

    loadWorkout(days[index]);

}