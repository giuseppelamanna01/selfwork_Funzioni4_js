let str = prompt("Inserisci una stringa e ti dirò se è palindroma o no...");

let str2 = str.replace(/\W/g, "");

let check = str.split("").reverse().join(""). replace(/\W/g, "");

console.log(str2);

console.log(check);

function controllo(){
    if(check == str2){
        return true;
    }else{
        return false;
    }
}
console.log(controllo(check));

