// const headerEl = `

//   <h1>THE APT THINGS</h1>
//   <marquee>Have a great time here :)</marquee>

// `;

// const leftSidebarContent = `

// <nav>
//   <h3>Menu:</h3>
//   <ul>
//     <li><a href="index.html">home</a></li>
//     <li><a href="AboutMe.html">about me</a></li>
//     <li><a href="https://ananya.atabook.org/">guestbook</a></li>
//     <li><a href="#">gallery</a></li>
//     <li><a href="#">fanpages!</a></li>
//     <li><a href="#">links</a></li>
//     <li><a href="resources.html">resources</a></li>
//   </ul>
// </nav>
// `;



// const rightSidebarContent = `
// <div class="chatbox">
//   <h4>Chatbox</h4>
// </div>
// <div class="noticeboard">
//   <p>Should I add somthing like a notice board here?</p>
// </div>

// <div class="music">
//   <p>I could add built-in music here?</p>
// </div>

// <div class="neocity-links">
//   <h4>Other awesome sites!</h4>

//   <a href="https://nomnomnami.com/" target="_blank">
//     <img src="https://nomnomnami.com/images/site_button.gif">
//   </a>

//   <a href="https://ne0nbandit.neocities.org/" target="_blank">
//     <img src="https://ne0nbandit.github.io/assets/img/btn/mine/nbbanner.png">
//   </a>

//   <a href="https://hello-room.neocities.org/" target="_blank">
//     <img src="https://hello-room.neocities.org/button.gif">
//   </a>

//   <a href="https://bechnokid.neocities.org/home/" target="_blank">
//     <img src="https://raw.githubusercontent.com/bechnokid/neocities/refs/heads/master/public/assets/images/button.png">
//   </a>

//   <a href="https://stupied.neocities.org/" target="_blank">
//     <img src="https://stupied.neocities.org/meta/button.png">
//   </a>

//   <a href="https://petrapixel.neocities.org/" target="_blank">
//     <img src="https://cdn.jsdelivr.net/gh/petracoding/petrapixel.neocities.org@latest/public/assets/img/linkback.gif">
//   </a>
// </div>
// `;

// document.addEventListener("DOMContentLoaded", () => {

//   /* ---- HEADER ---- */
//   const header = document.querySelector("header");
//   if (header &&
//     !header.classList.contains("no-layout")) {
//     header.insertAdjacentHTML("afterbegin", headerEl);
//   }

//   /* ---- LEFT SIDEBAR ---- */
//   const leftSidebar = document.getElementById("left-sidebar");
//   if (
//     leftSidebar &&
//     !leftSidebar.classList.contains("no-layout") &&
//     leftSidebar.children.length === 0
//   ) {
//     leftSidebar.insertAdjacentHTML("afterbegin", leftSidebarContent);
//   }

//   /* ---- RIGHT SIDEBAR ---- */
//   const rightSidebar = document.getElementById("right-sidebar");
//   if (
//     rightSidebar &&
//     !rightSidebar.classList.contains("no-layout") &&
//     rightSidebar.children.length === 0
//   ) {
//     rightSidebar.insertAdjacentHTML("afterbegin", rightSidebarContent);
//   }
  
// });

const headerEl = `
  <h1>THE APT THINGS</h1>
  <marquee>Have a great time here :)</marquee>
`;

const leftSidebarContent = `
<nav>
  <h3>Menu:</h3>
  <ul>
    <li><a href="index.html">home</a></li>
    <li><a href="AboutMe.html">about me</a></li>
    <li><a href="https://ananya.atabook.org/">guestbook</a></li>
    <li><a href="#">gallery</a></li>
    <li><a href="#">fanpages!</a></li>
    <li><a href="#">links</a></li>
    <li><a href="resources.html">resources</a></li>
  </ul>
</nav>
`;

const rightSidebarContent = `
<div class="chatbox">
  <h4>Chatbox</h4>
</div>

<div class="noticeboard">
  <p>Should I add something like a notice board here?</p>
</div>

<div class="music">
  <p>I could add built-in music here?</p>
</div>

<div class="neocity-links">
  <h4>Other awesome sites!</h4>

  <a href="https://nomnomnami.com/" target="_blank">
    <img src="https://nomnomnami.com/images/site_button.gif">
  </a>

  <a href="https://ne0nbandit.neocities.org/" target="_blank">
    <img src="https://ne0nbandit.github.io/assets/img/btn/mine/nbbanner.png">
  </a>

  <a href="https://hello-room.neocities.org/" target="_blank">
    <img src="https://hello-room.neocities.org/button.gif">
  </a>

  <a href="https://bechnokid.neocities.org/home/" target="_blank">
    <img src="https://raw.githubusercontent.com/bechnokid/neocities/refs/heads/master/public/assets/images/button.png">
  </a>

  <a href="https://stupied.neocities.org/" target="_blank">
    <img src="https://stupied.neocities.org/meta/button.png">
  </a>

  <a href="https://petrapixel.neocities.org/" target="_blank">
    <img src="https://cdn.jsdelivr.net/gh/petracoding/petrapixel.neocities.org@latest/public/assets/img/linkback.gif">
  </a>
</div>
`;

document.addEventListener("DOMContentLoaded", () => {

  /* ---- HEADER ---- */
  const header = document.querySelector("header");
  if (header && !header.classList.contains("no-layout")) {
    header.innerHTML = headerEl;
  }

  /* ---- CONTAINER ---- */
  const container = document.querySelector(".container");

  /* ---- LEFT SIDEBAR ---- */
  const leftSidebar = document.getElementById("left-sidebar");
  if (leftSidebar && !leftSidebar.classList.contains("no-layout")) {
    leftSidebar.innerHTML = leftSidebarContent;
  }

  /* ---- RIGHT SIDEBAR ---- */
  const rightSidebar = document.getElementById("right-sidebar");
  if (rightSidebar && !rightSidebar.classList.contains("no-layout")) {
    rightSidebar.innerHTML = rightSidebarContent;
  }

  /* ---- LAYOUT STATE ---- */
  if (container) {
    if (!rightSidebar || rightSidebar.classList.contains("no-layout")) {
      container.classList.add("no-right-sidebar");
    }

    if (!leftSidebar || leftSidebar.classList.contains("no-layout")) {
      container.classList.add("no-left-sidebar");
    }
  }

});
