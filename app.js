console.log("Social Media App JS connected");


document.getElementById("Login").onclick = () => {
    signupSection.style.display = "none";
    loginSection.style.display = "block";
};

document.getElementById("goToSignup").onclick = () => {
    loginSection.style.display = "none";
    signupSection.style.display = "block";
};


signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    var user = {
        name: signupName.value,
        email: signupEmail.value,
        password: signupPassword.value
    };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup Successful!");
    location.reload();
});


loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    var saved = JSON.parse(localStorage.getItem("user"));
    if (!saved) return alert("Please signup first!");

    if (saved.email === loginEmail.value && saved.password === loginPassword.value) {
        sessionStorage.setItem("loggedIn", "true");
        showDashboard();
    } else {
        alert("Incorrect email or password!");
    }
});


function showDashboard() {
    signupSection.style.display = "none";
    loginSection.style.display = "none";
    dashboard.style.display = "block";

    var saved = JSON.parse(localStorage.getItem("user"));
    userName.innerText = saved.name;

    loadPosts();
}

if (sessionStorage.getItem("loggedIn") === "true") 
    showDashboard();


function logout() {
    sessionStorage.removeItem("loggedIn");
    location.reload();
}


postForm.addEventListener("submit", (e) => {
    e.preventDefault();

    var content = postContent.value;
    var file = postImage.files[0];

    var imgURL = "";
    if (file) {
        imgURL = URL.createObjectURL(file);
    }

    var posts = JSON.parse(localStorage.getItem("posts")) || [];
    posts.unshift({
        id: Date.now(),
        text: content,
        image: imgURL
    });

    localStorage.setItem("posts", JSON.stringify(posts));

    postContent.value = "";
    postImage.value = "";

    loadPosts();
});


function loadPosts() {
    var posts = JSON.parse(localStorage.getItem("posts")) || [];
    feed.innerHTML = "";

    posts.forEach(post => {
        var div = document.createElement("div");
        div.className = "post";

        div.innerHTML = `
            <p>${post.text}</p>
            ${post.image ? `<img src="${post.image}">` : ""}
            <div class="postBtns">
                <button class="editBtn" onclick="editPost(${post.id})">Edit</button>
                <button class="deleteBtn" onclick="deletePost(${post.id})">Delete</button>
            </div>
        `;

        feed.appendChild(div);
    });
}


// DELETE POST
function deletePost(id) {
    let posts = JSON.parse(localStorage.getItem("posts"));
    posts = posts.filter(p => p.id !== id);
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}


function editPost(id) {
    var posts = JSON.parse(localStorage.getItem("posts"));
    var post = posts.find(p => p.id === id);

    var newText = ("Edit your post:", post.text);
    if (newText !== null) {
        post.text = newText;
        localStorage.setItem("posts", JSON.stringify(posts));
        loadPosts();
    }
}
