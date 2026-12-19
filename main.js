//hey, what the heck was i doing here?  why did i think i had to consolidate the whole thing?
//just use one js,css file per flag
//idiot

//just realised why, it's so i don't have to keep rewriting functions

//idiot-2

const SHORT_HAND =  //shorthand so i don't clog up stuff with big blockos of textos
{
    "01auth_note" : 
    "It's confirmed, we're getting further and further away FILE_READERom the sun. \
     The nerds in R&D are still trying to figure out how to put us back or how to make an artificial sun. \
     Even with all the funding in the world, we're still f[REDACTED]ed.  To make things worse, \
     The World Machine keeps breaking, and I can't figure out why.  I think the only course of action is to implement \
     an auxilary machine to get to the root of this business. \
     I'll tweak my old antivirus to search for errors during world implementation \
     and throw it in there. \
     <br> <br> <br> \
     Anyways, I'm going to take \"the kids\" out for ice cream. <br>  The things you can do with biomimicry, huh?  They can even taste things now!"
}
//things i need to compare with a file

const FLAG_KEYS =
{
    "PR_OS_AIST": "/flag01/main.html",
    "2": "/flag02/main.html",
    "tfc" : "/testfac/testfac.html"
}

function submFlag()
{
    console.log("hi!")
    let flag = document.getElementById("flagform");

    console.log(flag.value, FLAG_KEYS[flag.value]);

    if(FLAG_KEYS[flag.value])
    {
        window.location.href = FLAG_KEYS[flag.value];
    }
}



function displayPasswordPrompt(password, followFunction)
{
    function passwordFunction()
    {
        console.log(pwordInput.value); /* why does this work? */

       if(pwordInput.value == password)
       {
            console.log("2")
            
            let stringSplit = followFunction.split("|");
            
            if(stringSplit[0] == "dispText")
            {
                //gotta say the whole "being able to call functions FILE_READERom the future" thing is pretty sweet
                displayText(stringSplit[1]); 
            }                
       }
       bkDiv.remove();
    }


    const screen = document.getElementById("mainscreen");

    const bkDiv      = document.createElement("div");
    const pwordDiv   = document.createElement("div");
    const pword_h1   = document.createElement("h1");
    const pwordForm  = document.createElement("form");
    const pwordInput = document.createElement("input");

    bkDiv.className      = "bkCoverDiv";
    pwordDiv.className   = "passwordDiv";

    pwordForm.className  = "formParent flag01";
    
    pwordForm.onsubmit =   
    function()
    {
        passwordFunction();return false;
    }

    pwordInput.className = "flagForm";
    pwordInput.type = "text";

    pwordForm.appendChild(pwordInput);

    pwordDiv.appendChild(pword_h1);
    pwordDiv.appendChild(pwordForm);

    pword_h1.innerHTML = "This file is password-protected,<br> please enter your password to continue:";

    bkDiv.appendChild(pwordDiv);

    screen.appendChild(bkDiv);
}

function displayText(text)
{
    removeTabs();

    const screen = document.getElementById("mainscreen");

    const bkDiv   = document.createElement("div");

    const textDiv = document.createElement("div");
    const texth1 = document.createElement("h1");

    const tabDiv = document.createElement("div");
    const tabh1 = document.createElement("h1");

    bkDiv.className = "bkCoverDiv";

    textDiv.className = "textHolding textArea"
    texth1.className  = "textHolding maintext"

    tabDiv.className = "textHolding tab"

    tabh1.className = "tabtext";
    tabh1.innerHTML = "x";
    tabh1.onclick = 
    function()
    {
        removeTabs();
    }

    if(SHORT_HAND[text] != undefined)
    {
        texth1.innerHTML = SHORT_HAND[text];
    }
    else
    {
        texth1.innerHTML = text;
    }

    bkDiv.appendChild(textDiv);

    textDiv.appendChild(tabDiv);
    textDiv.appendChild(texth1);

    tabDiv.appendChild(tabh1);

    screen.appendChild(bkDiv);
}

function displayImage(imageName)
{
    removeTabs();

    const screen = document.getElementById("mainscreen");

    const bkDiv   = document.createElement("div");

    const exith1 = document.createElement("h1");
    const mainImage  = document.createElement("img");

    bkDiv.className = "bkCoverDiv";

    exith1.className = "tabtext image";
    exith1.innerHTML = "x";
    exith1.onclick = 
    function()
    {
        removeTabs();
    }

    mainImage.src = "/assets/images/".concat(imageName);

    bkDiv.appendChild(exith1);
    bkDiv.appendChild(mainImage);

    screen.appendChild(bkDiv);
}

function removeTabs()
{
    let tabs = document.getElementsByClassName("bkCoverDiv");

    for(let i = 0; i < tabs.length; i++)
    {
        tabs[i].remove();
    }
}

/* very small and stupid functions */
function vsasf(num)
{
    switch(num)
    {
        case 1: 
            displayImage("clipboard.png");
            navigator.clipboard.writeText("APOAPSIS");
            break;
    }
}

/************************************************** things **************************************************/

/*
object:  the thing that is clickable
subject: the thing that moves (defaults to object's parent)
*/
function DragInit(object, subject = object.parentNode)
{
    let draggableElem = document.getElementsByClassName(object);

    //gets a clamp value (max lower right distance) for the child based on the parent
    function GetClamps(child,parent)
    {
        let childStyle = window.getComputedStyle(child);
        let parentStyle = window.getComputedStyle(parent);
         
        return[
                parseInt(parentStyle.width)  - parseInt(childStyle.width),
                parseInt(parentStyle.height) - parseInt(childStyle.height)
              ];

    }

    //applies the dragging function
    function DragApplier(div, event)
    {
        //console.log("drag activated", movementX,movementY)
        let divStyle = window.getComputedStyle(div);

        //console.log(document.getElementById("mainscreen"))
        let screen = document.getElementById("mainscreen");

        let leftPos = parseInt(divStyle.left);
        let topPos  = parseInt(divStyle.top);

        let newPosX = leftPos + event.movementX;
        let newPosY = topPos + event.movementY;

        //clamp the new positions so that they can't go oob
        //make this more efficient later

        //the positive limits for x and y (negative limit is anything below 0)
        /*  
        let posClamps =
        [
            parseInt(screenStyle.width)  - parseInt(divStyle.width),
            parseInt(screenStyle.height) - parseInt(divStyle.height)
        ];
        */
        let posClamps = GetClamps(div,screen);
        
        //console.log(posClamps)
        if(newPosX > posClamps[0] || newPosX < 0)
        {
            if(newPosX > posClamps[0])
            {
                newPosX = posClamps[0];
            }
            else
            {
                newPosX = 0
            }
        }
        if(newPosY > posClamps[1] || newPosY < 0)
        {
            if(newPosY > posClamps[1])
            {
                newPosY = posClamps[1];
            }
            else
            {
                newPosY = 0
            }

        }
        //adjusts position (current position + the movement of the player's cursor)
        div.style.left = `${newPosX}px`;
        div.style.top  = `${newPosY}px`;        
    }

    //when it resizes, clamp all the movable divs so that they can be seen

    //makes it so the element being dragged is always at the forefront
    let zTicker = 1;

    //for loop to make every single one draggable
    for(let i = 0; i < draggableElem.length; i++)
    {
        //gets the current div in the for loop
        let currentElem = draggableElem[i];

        //there's a second function here to ensure
        //i can also parse the current elem as an argument with the event

        //note to self: maybe change the function name?
        function DragApplierMini(event)
        {
            DragApplier(currentElem, event);
        }

        //handles when the player holds the div down
        currentElem.addEventListener("mousedown", ()=>{

            //this line is so comically stupid but i love it so much
            currentElem.style.zIndex = zTicker++;

            currentElem.style.cursor = "grabbing";

            document.addEventListener("mousemove", DragApplierMini);
        });

        //handles when the player lets go of the div
        document.addEventListener("mouseup", ()=>{

            currentElem.style.cursor = "grab";

            document.removeEventListener("mousemove", DragApplierMini);

        });

        //makes sure the divs can't be hidden off screen
        window.addEventListener("resize", ()=>{
            console.log("resize attempt");
            let screen = document.getElementById("mainscreen");

            let clamps = GetClamps(currentElem, screen);

            //console.log(parseInt(currentElem.style.left), clamps[0])
            if(parseInt(currentElem.style.left) > clamps[0])
            {
                console.log("clamp left");
                currentElem.style.left = `${clamps[0]}px`;
            }
            
            if(parseInt(currentElem.style.top) > clamps[1])
            {
                console.log("clamp top");
                currentElem.style.top  = `${clamps[1]}px`;
            }
        });
    }
}