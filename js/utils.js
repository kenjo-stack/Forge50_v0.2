const Forge50 = {

    version: "0.2.5",

    user: null,

    workout: null,

    timer: null,

    storage: {},

    progress: {},

    settings: {}

};

function $(id){

    return document.getElementById(id);

}

function save(key,value){

    localStorage.setItem(

        key,

        JSON.stringify(value)

    );

}

function load(key){

    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : null;

}