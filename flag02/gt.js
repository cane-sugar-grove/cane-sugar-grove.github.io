import * as ge from "/assets/scripts/game_engine1.mjs";
import * as intFunc from "/assets/scripts/InteractionFunctions.mjs";

document.addEventListener('DOMContentLoaded', function()
{
    //loading localstorage stuff
    localStorage.setItem("objsCollected", 0)
    //

    let plrChar   = document.getElementById("plr");
    let plrSprite = document.getElementById("spritesheet");

    ge.InitPlrChar(plrChar, plrSprite);

    document.addEventListener("keydown", event =>
    {
        if(event.code == "KeyE")
        {

            ge.handleInteraction(plr);
            
        }
    });

});