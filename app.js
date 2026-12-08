// // async function getUser(){
// //     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
// //     const users = await res.json();
// //     console.log(users)
// // }
// // getUser()


// // try and catch

// // async function getUsers(){
// //     try {
// //         const response = await fetch("https://jsonplaceholder.typicode.com/posts");
// //         const posts = await response.json()
// //         console.log(posts)
// //     } catch (error) {
// //         console.log(error)
// //     }
// // }
// // getUsers()

// // users list

// async function getLoader(){
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const users = await response.json()
//         let list = document.querySelector("#user-list")
//         const html = users.map((user) =>`<li>${user.name} - ${user.email}</li>`).join("")
//         list.innerHTML = html
//         console.log(list)
//     } catch (error) {
//         console.log(error)
        
//     }
// }

// getLoader()







































/* ============================================================
   Week 7 — Random Joke Generator
   ------------------------------------------------------------
   Fetch a joke from a real API and show it on the page.
   Click the button to load a new one.
   ============================================================ */


// The API endpoint that returns a random joke
// const JOKE_URL = "https://official-joke-api.appspot.com/random_joke";
// const JOKE_URL = "https://api.chucknorris.io/jokes/random";
// const JOKE_URL = "https://api.chucknorris.io/jokes/random";
// const JOKE_URL = "https://v2.jokeapi.dev/joke/Any?utm_source=chatgpt.com";
// const JOKE_URL = "https://api.chucknorris.io/jokes/randomrce=chatgpt.com";
// const JOKE_URL = "https://jsonplaceholder.typicode.com/posts";
// const JOKE_URL = "https://official-joke-api.appspot.com/random_joke";
// const JOKE_URL = "https://dumbapis.com/docs/joke/?utm_source=chatgpt.com";
 const JOKE_URL = "https://official-joke-api.appspot.com/random_joke";
/// Grab the elements where the joke will go
const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");


/* ------------------------------------------------------------
   Task 1 + Task 5: fetchJoke()
   ------------------------------------------------------------ */

async function fetchJoke() {
  // Show a loading message while we wait for the data
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";

  try {
    const response = await fetch(JOKE_URL);

    const joke = await response.json();

    displayJoke(joke);

  } catch (error) {
    console.error(error);
    setupEl.textContent = "Couldn't load a joke";
  }
}


/* ------------------------------------------------------------
   Task 2: displayJoke(joke)
   ------------------------------------------------------------ */

function displayJoke(joke) {
  setupEl.textContent = joke.setup;
  punchlineEl.textContent = joke.punchline;
}


/* ------------------------------------------------------------
   Task 4: When #new-joke is clicked, load a new joke
   ------------------------------------------------------------ */

const newJokeBtn = document.getElementById("new-joke");

newJokeBtn.addEventListener("click", fetchJoke);


/* ------------------------------------------------------------
   Task 3: Load a joke when the page opens
   ------------------------------------------------------------ */

fetchJoke();







