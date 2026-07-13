const API = "/api";

let token = localStorage.getItem("token");

if(token){

    document.getElementById("auth").style.display = "none";

    document.getElementById("blog").style.display = "block";

    loadPosts();

}

// Register
async function register(){

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch(API + "/auth/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email,
            password
        })

    });

    const data = await response.json();

    alert(data.message);

}

// Login
async function login(){

    const email = document.getElementById("loginEmail").value;

    const password = document.getElementById("loginPassword").value;

    const response = await fetch(API + "/auth/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email,
            password
        })

    });

    const data = await response.json();

    if(data.token){

        localStorage.setItem("token",data.token);

        location.reload();

    }

    else{

        alert(data.message);

    }

}

// Create Blog
async function createPost(){

    const title = document.getElementById("title").value;

    const content = document.getElementById("content").value;

    const response = await fetch(API + "/posts",{

        method:"POST",

        headers:{

            "Content-Type":"application/json",

            Authorization:localStorage.getItem("token")

        },

        body:JSON.stringify({

            title,
            content

        })

    });

    const data = await response.json();

    alert("Blog Published");

    document.getElementById("title").value="";

    document.getElementById("content").value="";

    loadPosts();

}

// Load Blogs
async function loadPosts(){

    const response = await fetch(API + "/posts");

    const posts = await response.json();

    const div = document.getElementById("posts");

    div.innerHTML="";

    posts.forEach(post=>{

        div.innerHTML += `

        <div class="card">

            <h3>${post.title}</h3>

            <p>${post.content}</p>

            <p><b>Author :</b> ${post.user.name}</p>

            <button onclick="deletePost('${post._id}')">

            Delete

            </button>

        </div>

        `;

    });

}

// Delete Blog
async function deletePost(id){

    await fetch(API + "/posts/" + id,{

        method:"DELETE",

        headers:{

            Authorization:localStorage.getItem("token")

        }

    });

    loadPosts();

}

// Logout
function logout(){

    localStorage.removeItem("token");

    location.reload();

}