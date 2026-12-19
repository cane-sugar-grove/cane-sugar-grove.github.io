const FILE_COMPARISONS =
{
    "clover": "xUsMEAAUP8V0DBAAKOIVUAAXotN"
}

document.addEventListener('DOMContentLoaded', function()
{
    let cloverButton = document.getElementById("cloverbtn")

    cloverButton.addEventListener("click", ()=>{

        let fileButton = document.getElementById("fileact");

        fileButton.click();

    });


    /**********************************************************************/


    const FILE_READER = new FileReader();

    let fileButton = document.getElementById("fileact");
    let hintText = document.getElementById("pwordhint");

    let failedEntries = 0;
    
    //(i can't) handle change
    fileButton.addEventListener("change", ()=>{
    
        //push the obj data into the filereader
        FILE_READER.readAsDataURL(fileButton.files[0]);

    });

    //plays when it's done loading
    FILE_READER.addEventListener("loadend", ()=>{

        let match = FILE_READER.result.match(FILE_COMPARISONS["clover"]);

        if(match != null)
        {
            console.log("Success");
            window.location.href = "/flag02/two.html"
        }
        else
        {         
            failedEntries++;

            console.log("Failure, ", failedEntries);

            // "=" instead of ">" so it doesn't call multiple times
            switch(failedEntries)
            {
                case 1:
                    hintText.innerHTML = "Hint: \"The player has used this program before.\"";
                    break;
                case 3:
                    hintText.innerHTML = "Hint: (\"Documents\\My Games\\Oneshot\")";
                    break;
            }

        }



    });

});