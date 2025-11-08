  function getPosts(userId) {
    let request = new XMLHttpRequest();
    request.open("GET", `https://jsonplaceholder.typicode.com/Posts?userId=${userId}`);
    request.responseType = "json";
    request.send();
    request.onload = () => {
      if(request.status >= 200 && request.status < 300 ) {
        let posts = request.response;
        document.getElementById("posts").innerHTML = "";
        for(post of posts) {
          let content = `
          <div id="post">
            <h3>${post.title}</h3>
            <hr>
            <h4>${post.body}</h4>
          </div>
          `;
          document.getElementById("posts").innerHTML += content;
        }
      } else {
        alert("Error In server");
      }
    }
  }

  function getUsers() {
    let request = new XMLHttpRequest();
    request.open("GET", `https://jsonplaceholder.typicode.com/users`);
    request.responseType = "json";
    request.send();
    request.onload = () => {
      if(request.status >= 200 && request.status < 300 ) {
        let users = request.response;
        document.getElementById("users").innerHTML = "";
        for(user of users) {
          let content = `
          <div id="user" onclick="userClicked(${user.id}, this)">
            <h3>${user.name}</h3>
            <h3>${user.email}</h3>
          </div>
          `;
          document.getElementById("users").innerHTML += content;
        }
      } else {
        alert("Error In server");
      }
    }
  }
  getPosts(1);
  getUsers();

  function userClicked(id, el) {
    getPosts(id);
    let selectedElements = document.getElementsByClassName("selected");
    for(e of selectedElements) {
      e.classList.remove("selected");
    }
    el.classList.add("selected");
  }
  