/* too late to start using modules now! */

const SHORT_HAND =  //shorthand so i don't clog up stuff with big blockos of textos
{
    "thething":"hi!"
}

function DragInit(cName)
{
    let draggableElem = document.getElementsByClassName("draggableDivHeader");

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
        
        console.log(div.style.left, div.style.top)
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

function removeTabs()
{
    let tabs = document.getElementsByClassName("bkCoverDiv");

    for(let i = 0; i < tabs.length; i++)
    {
        tabs[i].remove();
    }
}

document.addEventListener('DOMContentLoaded', function()
{

    document.getElementById("textfile").addEventListener("mousedown", ()=>{
        displayText("thething");
    });

    document.getElementById("gamefile").addEventListener("mousedown", ()=>{
        window.location.href = "/flag02/gt.html";
    });

});