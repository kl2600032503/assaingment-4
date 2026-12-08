function changeTheme() {

    let body = document.body;
    let button = document.getElementById("themeButton");

    if (body.getAttribute("data-theme") === "dark") {

        body.setAttribute("data-theme", "light");
        button.innerHTML = "Dark Mode";

    } else {

        body.setAttribute("data-theme", "dark");
        button.innerHTML = "Light Mode";

    }
}