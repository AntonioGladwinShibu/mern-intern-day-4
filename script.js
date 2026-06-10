// ------------------------
// Promise Example
// ------------------------

function promiseDemo() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve("Promise completed after 2 seconds");

        }, 2000);

    });

}

promiseDemo().then((result) => {
    console.log(result);
});


// ------------------------
// Async/Await Example
// ------------------------

async function asyncDemo() {

    const result = await promiseDemo();

    console.log("Async/Await:", result);

}

asyncDemo();


// ------------------------
// GitHub Fetcher
// ------------------------

async function fetchProfile() {

    const username =
        document.getElementById("username").value.trim();

    const loading =
        document.getElementById("loading");

    const error =
        document.getElementById("error");

    const profileCard =
        document.getElementById("profileCard");

    if(username === ""){

        error.innerHTML =
            "Please enter a username";

        profileCard.classList.add("hidden");

        return;
    }

    loading.innerHTML = "Loading...";

    error.innerHTML = "";

    profileCard.classList.add("hidden");

    try{

        const response =
            await fetch(
                `https://api.github.com/users/${username}`
            );

        if(!response.ok){

            throw new Error(
                "GitHub user not found"
            );

        }

        const data =
            await response.json();

        document.getElementById("avatar").src =
            data.avatar_url;

        document.getElementById("name").innerHTML =
            data.name || data.login;

        document.getElementById("bio").innerHTML =
            data.bio || "No bio available";

        document.getElementById("repos").innerHTML =
            data.public_repos;

        document.getElementById("followers").innerHTML =
            data.followers;

        document.getElementById("following").innerHTML =
            data.following;

        document.getElementById("profileLink").href =
            data.html_url;

        profileCard.classList.remove("hidden");

    }
    catch(err){

        error.innerHTML =
            err.message;

    }
    finally{

        loading.innerHTML = "";

    }

}


// Enter Key Support

document
.getElementById("username")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        fetchProfile();

    }

});
