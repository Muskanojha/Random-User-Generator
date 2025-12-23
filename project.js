// let api = "https://dummyjson.com/users";

// let apiResponnse = fetch(api);

// apiResponnse
// .then((response) => {
//     console.log(response);
//     return response.json();
// })
// .then((data) => {
//     console.log(data);
//     console.log(data.users);
// })
// .catch((err) => console.log(err, "Something went wrong"))

// let api = "https://randomuser.me/api/";

// async function getUserData() {
   
//     try {
//         let response = await fetch(api)
//         // console.log(response);
        
//         let userData = await response.json();
//         let user = userData.results[0];
//         // console.log(user);

//         localStorage.setItem("user-info", JSON.stringify(user));
//         displayUser(user)
        
//     } catch (error) {
//         console.log(error, "Somehting went wrong");
        
//     }
// }

// function displayUser(input) {
//     document.querySelector("#user-img").src = `${input.picture.large}`;
//     document.querySelector("#user-name").innerHTML = `Name: ${input.name.title} ${input.name.first} ${input.name.last}`;
//     document.querySelector("#user-email").innerHTML = `Email: ${input.email}`;
//     document.querySelector("#user-gender").innerHTML = `Gender: ${input.gender}`;
//     document.querySelector("#user-address").innerHTML = `Address: ${input.location.city}, ${input.location.state}, ${input.location.country}`;
// }

// function pageLoading(){
//     let storedUser = localStorage.getItem("user-info")
//     if(storedUser) {
//         let user = JSON.parse(storedUser)
//         displayUser(user)
//     }
//     else{
//         getUserData()
//     }
// }

// document.querySelector("#new-user").addEventListener("click", getUserData)




// API URL
const api = "https://randomuser.me/api/";

// Fetch and display new user
async function getUserData() {
    try {
        const response = await fetch(api);
        const userData = await response.json();
        const user = userData.results[0];

        // Save to localStorage
        localStorage.setItem("user-info", JSON.stringify(user));

        // Display user data
        displayUser(user);
    } catch (error) {
        console.error("Something went wrong:", error);
        document.querySelector(".udata").innerHTML = `<p style="color: red;">Failed to fetch user data. Please try again.</p>`;
    }
}

// Display user information on the page
function displayUser(user) {
    const imgEl = document.querySelector("#user-img");
    const nameEl = document.querySelector("#user-name");
    const emailEl = document.querySelector("#user-email");
    const genderEl = document.querySelector("#user-gender");
    const addressEl = document.querySelector("#user-address");

    if (imgEl && nameEl && emailEl && genderEl && addressEl) {
        imgEl.src = user.picture.large;
        nameEl.innerHTML = `Name: ${user.name.title} ${user.name.first} ${user.name.last}`;
        emailEl.innerHTML = `Email: ${user.email}`;
        genderEl.innerHTML = `Gender: ${user.gender}`;
        addressEl.innerHTML = `Address: ${user.location.city}, ${user.location.state}, ${user.location.country}`;
    } else {
        console.error("One or more DOM elements are missing!");
    }
}

// Load user data on page load
function pageLoading() {
    const storedUser = localStorage.getItem("user-info");
    if (storedUser) {
        const user = JSON.parse(storedUser);
        displayUser(user);
    } else {
        getUserData();
    }
}

// Initialize on DOMContentLoaded
window.addEventListener("DOMContentLoaded", () => {
    pageLoading();
    document.querySelector("#new-user").addEventListener("click", getUserData);
});
