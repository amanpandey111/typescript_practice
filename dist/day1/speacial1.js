"use strict";
//! never type : when the code is not reachable to last line
function loopFunction() {
    while (true) {
        console.log("endless loop");
    }
}
function simple1() {
    throw new Error("Output Not Found");
}
//! void type : when function does not return anything
function nothing() {
    console.log("never return anything");
}
