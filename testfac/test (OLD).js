/*
just gonna put this idea here b4 i forget:
"Another Infected Machine" : 
craven gets dropped into Another Time (with the other oc, i'm not sure if they ever got named)
*/

//fuckkk global values i love you fuckkk i don't care what anyone says i'm so tired

//the time (in ms) between pos recordings
const TIME_BTWN_CALLS = 50

//clamp the number by min and max
function clamp(x,min,max)
{
    let newX = x;

    if(newX < min)
    {
        newX = min;
    }
    else if(newX > max)
    {
        newX = max;
    }

    return newX;
}

function openwindow(popupData)
{
    //controls the size of the popup

    console.log("hello!");

    const POPUP_WIDTH  = 500;
    const POPUP_HEIGHT = 500;

    const POPUP_DATA = 
    [
        "popup.html", //url 
        "", //target
        "width=".concat(POPUP_WIDTH) + ",height=".concat(POPUP_HEIGHT)  //properties
    ];

    let popup;

    if(popupData == undefined)
    {
        popup = window.open(POPUP_DATA[0], POPUP_DATA[1], POPUP_DATA[2]);
    }
    else
    {
        popup = window.open(popupData[0], popupData[1], popupData[2]);
    }

    //fires whenever someone tries to resize it
    popup.addEventListener("resize", () => 
    {
        popup.resizeTo(POPUP_WIDTH, POPUP_HEIGHT);
    })

    document.addEventListener("visibilitychange", () =>
    {
        //fires whenever someone tabs off (also when someone maximizes for some reason)
        //but not when they move it across monitors?  ig?
        if(document.visibilityState == "hidden")
        {
            popup.close();  //that way it don't pile up
        }

    }) 



    function recursivelyGetAndSetPosOhDearLordICantStopExtendingTheNameOfThisFunctionSomeoneHelp()
    {
        localStorage.setItem("popupPosition",[popup.screenX,popup.screenY]);

        console.log(localStorage.getItem("popupPosition"));

        if(popup.closed)
            return 0; //exit out of the function if the popup is closed

        setTimeout(recursivelyGetAndSetPosOhDearLordICantStopExtendingTheNameOfThisFunctionSomeoneHelp, TIME_BTWN_CALLS);
    }

    recursivelyGetAndSetPosOhDearLordICantStopExtendingTheNameOfThisFunctionSomeoneHelp();
}

function determineCol()
{
    let popupPos = localStorage.getItem("popupPosition");

    //console.log(localStorage.getItem("popupPosition"));

    if(popupPos[0] > 0 && popupPos[1] > 0)
    {
        console.log("hello!");
        document.body.style.background = 'rgb(255,0,0)'
    }
    else
    {
        document.body.style.background = 'rgb(0,0,255)'
    }
}



document.addEventListener("DOMContentLoaded", () =>
{
    let loadedPage = document.location.href;
    //console.log(loadedPage.search("popup.html"))
    //if it's the popup
    if(loadedPage.search("popup.html") != -1)
    {
       //document.body.style.background = 'rgb(255,0,255)';
        function recurse()
        {
            determineCol();

            setTimeout(recurse, TIME_BTWN_CALLS)
        }

        recurse();

    }
    
})