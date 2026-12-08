/*

. * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * .

::::::::::::   ...         :::::::-.      ...
;;;;;;;;''''.;;;;;;;.       ;;,   `';, .;;;;;;;.
     [[    ,[[     \[[,     `[[     [[,[[     \[[,
     $$    $$$,     $$$ cccc $$,    $$$$$,     $$$
     88,   "888,_ _,88P      888_,o8P'"888,_ _,88P
     MMM     "YMMMMMP"       MMMMP"`    "YMMMMMP"

. * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * . . * ˚ ✦ ˚ * .

- add total length calculation
- add sort by length function
- make backlog/data.md be json instead, also switch the length to be in seconds and date added to use epoch timestamps

*/
let bltable;

tablediv = document.getElementById('backlog');
var datasource = localStorage.getItem("datasource");
sourceButton = document.querySelector(".sourceButton")

serverbl = "/backlog/data.md"
githubbl = "https://raw.githubusercontent.com/RC569/backlog/main/backlog.md"

function get_datasource() {
    return localStorage.getItem("datasource");
}

function change_datasource() {
    if (datasource === serverbl) {
        localStorage.setItem("datasource", githubbl);
    } else {
        localStorage.setItem("datasource", serverbl);
    }
    edit_button_visibility()
    location.reload();
}

function init_datasource() {
    if (!datasource) {
        localStorage.setItem("datasource", serverbl);
        datasource = get_datasource();
        console.log(`Changed datasource to ${datasource}`)
    }
}

function edit_button_visibility() {
    get_datasource()
    editbutton = document.querySelector(".editButton")
    if (datasource === githubbl) {
        editbutton.style.display = "block";
    } else {
        editbutton.style.display = "none";
    }
}

async function get_backlog() {
    try {
        const r = await fetch(datasource);
        if (!r.ok) {
            if (r.status === 404) return backlogdata = `${datasource} replied with status code 404. if this is ${serverbl}, it might not be on the server. If it's on the server, click <a style="cursor:pointer;" onclick="localStorage.removeItem('datasource')">here</a> to reset your local storage, then refresh the page with CTRL + F5`
            throw new Error(`status: ${r.status}`);
        }
        backlogdata = await r.text();
        return backlogdata
    } catch (error) {
        console.error(error.message);
    }
}

async function make_table() {
    backlogdata = await get_backlog()

    if (!backlogdata) return;

    tablediv.innerHTML = marked.parse(backlogdata);

    bltable = tablediv.querySelector("table")
}

// make backlog table :)
if (!datasource) {
    init_datasource();
    make_table();
} else {
    get_datasource();
    if (datasource === githubbl) sourceButton.querySelector(".sourcename").innerHTML = ` ${serverbl}`;
    edit_button_visibility()
    make_table();
}

function changeFontSize(how) {
    if (!bltable.style.fontSize) {
        bltable.style.fontSize = "16px"
    }

    if (how === "increase") {
        newFontSize = Number(bltable.style.fontSize.replace("px", ""))+1+"px";
        bltable.style.fontSize=newFontSize;
    }
    if (how === "decrease") {
        newFontSize = Number(bltable.style.fontSize.replace("px", ""))-1+"px";
        bltable.style.fontSize=newFontSize;
    }
}
