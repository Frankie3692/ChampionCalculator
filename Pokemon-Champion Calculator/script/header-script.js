
function toggleGenerationMenu() {
    document
        .getElementById("generationMenu")
        .classList.toggle("show");
}

function toggleGameMenu() {
    document
        .getElementById("gameMenu")
        .classList.toggle("show");
}


//Clear the Cache
function clearSiteCache() {
    localStorage.clear();
    location.reload();
}



