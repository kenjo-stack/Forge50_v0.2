const Timer = {

    seconds:120,

    interval:null,

    start(){

        clearInterval(this.interval);

        this.interval=setInterval(()=>{

            this.seconds--;

            this.update();

            if(this.seconds<=0){

                clearInterval(this.interval);

                alert("Rest finished!");

                this.reset();

            }

        },1000);

    },

    reset(){

        this.seconds=120;

        this.update();

    },

    update(){

        const el=document.getElementById("timerDisplay");

        if(!el) return;

        const m=Math.floor(this.seconds/60);

        const s=this.seconds%60;

        el.textContent=

            `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;

    }

};