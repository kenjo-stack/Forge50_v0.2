function initialiseNavigation() {

    const buttons = document.querySelectorAll(".nav-btn");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".nav-btn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            const screen = button.dataset.screen;

            Router.go(screen);

            if(screen==="workoutScreen"){

                loadWorkout(currentDay);

            }

        });

    });

}