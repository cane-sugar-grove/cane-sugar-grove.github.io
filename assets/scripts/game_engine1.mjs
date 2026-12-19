import * as intFunc from "/assets/scripts/InteractionFunctions.mjs";

//hello there my explainers and entertainers, welcome to game theory!
//do you think charlie rolls around in his grave cause there's bones in there

//ok back to normal

//this is a modulescript meant to handle things like player movement, element collision and the like

//
//simple print test

//lorewise, none of the characters are alive right now and are just sprites
//i'm saying this because, as diagetic entities, the denizens of oneshot are parts of a story
//therefore, since they are currently under my domain (technically github's but you get the idea)
//anyways, since they're under my control it means whatever lore i make becomes their reality
//and the lore i'm making is that everyone's happy and cool =b 
export function PrintTest()
{
    console.log("hi de dee");
}

//checks if two elements are touching
export function isTouching(elem1, elem2)
{
    //elem1 is usually the player, elem2 is usually the obj
    let style1 = getComputedStyle(elem1);
    let style2 = getComputedStyle(elem2);

    let plrLowerRightX = parseInt(style1.left) + parseInt(style1.width);
    let plrLowerRightY = parseInt(style1.top)  + parseInt(style1.height);

    let plrUpperLeftX = parseInt(style1.left) - parseInt(style2.width);
    let plrUpperLeftY = parseInt(style1.top)  - parseInt(style2.height);


    let touchingAxisX = plrLowerRightX > parseInt(style2.left) && plrUpperLeftX < parseInt(style2.left)
    let touchingAxisY = plrLowerRightY > parseInt(style2.top)  && plrUpperLeftY < parseInt(style2.top);


    //this is for debugging/visualization
    
    /*
    let lrIndicator = document.getElementById("bottomright");
    let ulIndicator = document.getElementById("upperleft");

    lrIndicator.style.left = `${plrLowerRightX}px`;
    lrIndicator.style.top  = `${plrLowerRightY}px`;

    ulIndicator.style.left = `${plrUpperLeftX}px`;
    ulIndicator.style.top  = `${plrUpperLeftY}px`;
    
    console.log(touchingAxisX && touchingAxisY)
    */

    //if both axes are touched then it's colliding w/ the player
    return touchingAxisX && touchingAxisY;
}

//handle interactions
export function handleInteraction(plr)
{
    let canInteract = document.querySelectorAll(".interactable");

    for(let i = 0; i < canInteract.length; i++)
    {
        if(isTouching(plr, canInteract[i]))
        {
            //just like roblox!
            //the brackets make it work, idk how tho :3
            //i just remembered this is how you make variable function calls in rblx lua
            intFunc[canInteract[i].id]();
        }
    }

}

// thanks for teaching me requestanimationframe
// https://stackoverflow.com/questions/3691461/remove-key-press-delay-in-javascript
//creates a movable player character
//plr: the element that can move
//ss:  the player char's spritesheet
export function InitPlrChar(plr, ss)
{
    const SPR_MOVE_DELAY = 200;

    //picking this because it can't have duplicates
    let pressedKeys = new Set(); //the set that holds all the keys being pressed

    let sprinting = false; //the function that checks if the player is sprinting

    let baseSpeed = 6; // the base speed of the player (in px)
    let sprintAddition = 5; //the speed that is added when sprinting

    let userSpeed = baseSpeed; //the calculated speed of the player
    
    let plrStyle = window.getComputedStyle(plr); //the css style of the player

    let isInteracting = false; //checks if the player is interacting

    //detect when a key is pressed down
    document.addEventListener("keydown", event =>
    {
        let pressedKey = event.key.toLowerCase();
       
        if(pressedKey == 'w' || pressedKey == 'a' || pressedKey == 's' || pressedKey == 'd')
        {
            pressedKeys.add(event.code); //add the key to the set
        }



        //check for sprint
        if(event.shiftKey == true && sprinting == false)
        {
            sprinting = true;

            //add sprintAddition to the base speed
            userSpeed = baseSpeed + sprintAddition;
        }

        //move the spritesheet while a set is active
        
    });

    //detect when a key is pressed up (unpressed)
    document.addEventListener("keyup", event =>
    {
        pressedKeys.delete(event.code); //delete the key from the set

        //check for sprint
        if(event.shiftKey == false && sprinting == true)
        {
            sprinting = false;

            //reset back to the base speed
            userSpeed = baseSpeed;
        }
    });

    //prevents movement when the user clicks away
    window.addEventListener("blur" ,()=>
    {
        pressedKeys.clear();
    })

    //this makes a permanent loop
    function handleMovement()
    {
        //get the COMPUTED style or else it won't add on top of the previous calculation
        plrStyle = window.getComputedStyle(plr);

        //the positions to be added
        let x = 0;
        let y = 0;

        //if they can cause issues with this they deserve whatever +.01 movement they get
        if(pressedKeys.has('KeyW'))
        {
            y--;
        }
        if(pressedKeys.has('KeyA'))
        {
            x--;
        }
        if(pressedKeys.has('KeyS'))
        {
            y++;
        }   
        if(pressedKeys.has('KeyD'))
        {
            x++;
        }

        if(isInteracting == false)
        {
            //affect the spritesheet's y value
            if(x > 0)
            {
                ss.style.top = `${parseInt(plrStyle.height) * -2}px`;
            }
            else if(x < 0)
            {
                ss.style.top = `${parseInt(plrStyle.height) * -1}px`;
            }

            if(y > 0)
            {
                ss.style.top = "0px";
            }
            else if(y < 0)
            {
                ss.style.top = `${parseInt(plrStyle.height) * -3}px`;
            }
        }

        //apply sprinting and such
        x *= userSpeed;
        y *= userSpeed;

        //fixes diagonal strafing
        if(x != 0 && y != 0)
        {
            x *= .707;
            y *= .707;
        }
        
        if(isInteracting == false)
        {
            //apply the movement
            plr.style.top =  `${parseInt(plrStyle.top)  + y}px`;
            plr.style.left = `${parseInt(plrStyle.left) + x}px`;
        }

        //handleInteraction(plr); //i'll use this for collision l8r
        //reload the function
        requestAnimationFrame(handleMovement);
    }

    //start the movement thing
    handleMovement();

    //handles the sprite sheet x axis
    //the value is just so it can scroll smoothly
    function HandleSpriteSheetX(xAxisPos = 0)
    {
        //handles the next spritesheet x axis position
        if(xAxisPos < 3)
        {
            xAxisPos++;
        }
        else
        {
            xAxisPos = 0;
        }

        //size > 0 means a key is being pressed
        //and isInteracting == false means the user isn't interacting with an object
        if(pressedKeys.size > 0 && isInteracting == false)
        {
            //moves it across the x axis by a multiple of the player's width (-1 cause we move left to right)
            //why not just use ss.style.left you ask? because i want 0px to be the farmost left
            ss.style.left = `${parseInt(plrStyle.width) * xAxisPos * -1}px`;
        }
        else
        {
            //resets back to standing if plr is not moving
            ss.style.left = "0px";
        }

        //this is so it's faster if plr is sprinting
        if(sprinting == true)
        {
            setTimeout(HandleSpriteSheetX, SPR_MOVE_DELAY / 2, xAxisPos);
        }
        else
        {
            setTimeout(HandleSpriteSheetX, SPR_MOVE_DELAY, xAxisPos);
        }
    }

    

    HandleSpriteSheetX();
}