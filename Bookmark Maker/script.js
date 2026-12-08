// Example Valid URLs: https://learning.ccbp.in/, https://www.google.com/
let bookmarkForm = document.getElementById("bookmarkForm");
let siteNameInput = document.getElementById("siteNameInput");
let siteUrlInput = document.getElementById("siteUrlInput");
let siteNameErrMsg = document.getElementById("siteNameErrMsg");
let siteUrlErrMsg = document.getElementById("siteUrlErrMsg");
let bookmarksList = document.getElementById("bookmarksList");

// validate site name
siteNameInput.addEventListener("change", function() {
    if (siteNameInput.value === "") {
        siteNameErrMsg.textContent = "Required*";
    } else {
        siteNameErrMsg.textContent = "";
    }
});

// validate site url
siteUrlInput.addEventListener("change", function() {
    if (siteUrlInput.value === "") {
        siteUrlErrMsg.textContent = "Required*";
    } else {
        siteUrlErrMsg.textContent = "";
    }
});

// form submit
bookmarkForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let siteName = siteNameInput.value;
    let siteUrl = siteUrlInput.value;
    // let isValid = true;

    if (siteName !== "" && siteUrl !== "") {
        let listItem = document.createElement("li");
        let linkElement = document.createElement("a");

        linkElement.textContent = siteName;
        linkElement.href = siteUrl;
        linkElement.target = "_blank";
        listItem.appendChild(linkElement);
        bookmarksList.appendChild(listItem);

        siteNameInput.value = "";
        siteUrlInput.value = "";
    }

    //validate site Name
    // if(siteName===""){
    //     siteNameErrMsg.textContent("Required*");
    //     isValid = false;
    // }
    // else{
    //     siteNameErrMsg.textContent("");
    // }

    //validate site URL
    // if(siteUrl===""){
    //     siteUrlErrMsg.textContent("Required*");
    //     isValid = false;
    // }
    // else{
    //     siteUrlErrMsg.textContent("");
    // }

    //Add bookmar
    // if(isValid){
    //     let listItem = document.createElement("li");
    //     // listItem.classList.add("bookmark-item");
    //     let heading = document.createElement("h3");
    //     heading.textContent = siteName;
    //     let link = document.createElement("a");
    //     link.href = siteUrl;
    //     link.target = "_blank";
    //     link.textContent = siteUrl;
    //     listItem.appendChild(heading);
    //     listItem.appendChild(link);
    //     bookmarksList.appendChild(listItem);

    //     //clear input
    //     siteNameInput.value = "";
    //     siteUrlInput.value = "";
    // }
});