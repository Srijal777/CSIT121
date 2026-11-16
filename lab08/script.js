
/* Menu from W3Schools:
https://www.w3schools.com/howto/howto_js_topnav_responsive.asp
*/

function myFunction() {
    var x = document.getElementById("myTopnav");
    var button = document.querySelector(".menu-toggle");

    if (x.className === "topnav") {
        x.className += " responsive";
        button.setAttribute("aria-expanded", "true");
    } else {
        x.className = "topnav";
        button.setAttribute("aria-expanded", "false");
    }
}

document.querySelector(".menu-toggle").onclick = myFunction;
