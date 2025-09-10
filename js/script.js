const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

const cardContainer = document.querySelector(".team-container");

let cards = "";

for (let index = 0; index < teamMembers.length; index++) {
  const membri = teamMembers[index];
  console.table(membri);

  cards += `
    <div class="card mb-3 col-4" style="width: 18rem;">
      <img src="${membri.img}" class="card-img-left" alt="${membri.name}" />
      <div class="card-body text-bg-dark">
        <h5 class="card-title">${membri.name}</h5>
        <p class="card-text">${membri.role}</p>
        <a href="#">${membri.email}</a>
      </div>
    </div> `;

}

cardContainer.innerHTML = cards;