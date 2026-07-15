const Storage={

save(){

    save("forge50",Forge50);

},

load(){

    const data=load("forge50");

    if(data){

        Object.assign(Forge50,data);

    }

}

};