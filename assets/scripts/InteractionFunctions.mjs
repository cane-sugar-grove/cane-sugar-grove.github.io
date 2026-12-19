export function relocate()
{
    let obj = document.getElementById("relocate");
    let textarea = document.getElementById("textarea");

    //localStorage.setItem("objsCollected", localStorage.getItem("objsCollected") + 1)

    //what do we say to mdn?  thank you!!!!!!
    //https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random
    let min = 10;
    let max = 90;

    obj.style.left = `${Math.random() * (max - min) + min}%`;
    obj.style.top  = `${Math.random() * (max - min) + min}%`;

    localStorage.setItem("objsCollected", parseInt(localStorage.getItem("objsCollected")) + 1)

    console.log(localStorage.getItem("objsCollected"))

    textarea.innerHTML = `Press E to collect [OBJ]<br><br>[OBJ]s Collected: ${localStorage.getItem("objsCollected")}`

}