function searchSanctuary(){

    let state =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    let result = "";

    if(state === "rajasthan"){
        result = "Bharatpur Bird Sanctuary";
    }
    else if(state === "gujarat"){
        result = "Gir Wildlife Sanctuary";
    }
    else{
        result = "No sanctuary found.";
    }

    document.getElementById("result").innerText = result;
}

const ctx =
document.getElementById("visitorChart");

new Chart(ctx,{
    type:"bar",

    data:{
        labels:[
            "2021",
            "2022",
            "2023",
            "2024",
            "2025"
        ],

        datasets:[{
            label:"Visitors (Millions)",
            data:[
                7,
                8.5,
                10,
                11.2,
                12
            ]
        }]
    }
});