document.addEventListener("DOMContentLoaded",()=>{

    Storage.load();

    initialiseNavigation();

    Router.go("homeScreen");

    loadWorkout("sunday");
    Timer.update();

});