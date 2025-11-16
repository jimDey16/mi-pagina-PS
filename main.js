function login() {
    let user = document.getElementById("usuario").value.trim();
    let pass = document.getElementById("clave").value.trim();
    if (user === "" || pass === "") {
      alert("Por favor ingresa usuario y contraseña");
      return;
    }
    if (user === "admin" && pass === "1234") {
      document.getElementById("login").classList.add("hide");
      document.getElementById("contenido").classList.add("show");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  }
  
  function logout() {
    document.getElementById("login").classList.remove("hide");
    document.getElementById("contenido").classList.remove("show");
    document.getElementById("usuario").value = "";
    document.getElementById("clave").value = "";
  }
  
  function mostrarSeccion(seccion) {
    document.querySelectorAll('.seccion').forEach(s => s.style.display = 'none');
    document.getElementById(seccion).style.display = 'block';
  }
  
  // JUEGOS
  const juegos = [
    { nombre: "Spider-Man", img: "https://i.imgur.com/Zk9b0wN.jpg" },
    { nombre: "God of War", img: "https://i.imgur.com/w3YrZhJ.jpg" },
    { nombre: "Horizon", img: "https://i.imgur.com/NE6Q7vQ.jpg" },
    { nombre: "FIFA 25", img: "https://i.imgur.com/f5DgZy7.jpg" },
    { nombre: "Ratchet & Clank", img: "https://i.imgur.com/1HcS0b6.jpg" },
    { nombre: "The Last of Us Part II", img: "https://i.imgur.com/4V8lYt7.jpg" },
    { nombre: "Gran Turismo 7", img: "https://i.imgur.com/9vR6W7B.jpg" },
    { nombre: "COD: Modern Warfare II", img: "https://i.imgur.com/3FfZ9xA.jpg" },
    { nombre: "Elden Ring", img: "https://i.imgur.com/Xs6pY9F.jpg" },
    { nombre: "Resident Evil Village", img: "https://i.imgur.com/Io1dCkX.jpg" },
    { nombre: "Hogwarts Legacy", img: "https://i.imgur.com/T1uVjvZ.jpg" },
    { nombre: "Assassin's Creed Valhalla", img: "https://i.imgur.com/GLZxM5p.jpg" },
    { nombre: "NBA 2K24", img: "https://i.imgur.com/4qW9Z3D.jpg" },
    { nombre: "Far Cry 6", img: "https://i.imgur.com/ahLzn1Z.jpg" },
    { nombre: "Call of Duty: Vanguard", img: "https://i.imgur.com/9A1Pm8Y.jpg" },
    { nombre: "Marvel's Avengers", img: "https://i.imgur.com/0M6m8oV.jpg" },
    { nombre: "Death Stranding", img: "https://i.imgur.com/kXk3kZt.jpg" },
    { nombre: "Cyberpunk 2077", img: "https://i.imgur.com/JiGrIYz.jpg" },
    { nombre: "Ghost of Tsushima", img: "https://i.imgur.com/fR5tX2l.jpg" },
    { nombre: "Dying Light 2", img: "https://i.imgur.com/d1wBqpj.jpg" }
  ];
  
  const container = document.getElementById('cardsContainer');
  juegos.forEach(juego => {
    const card = document.createElement('div');
    card.classList.add('card');
  
    const img = document.createElement('img');
    img.src = juego.img;
    img.alt = juego.nombre;
  
    const h4 = document.createElement('h4');
    h4.textContent = juego.nombre;
  
    card.appendChild(img);
    card.appendChild(h4);
    container.appendChild(card);
  });
  
  // CONSOLAS
  const consolas = [
    { nombre: "PlayStation 1", img: "https://i.imgur.com/Y7WmXfG.jpg" },
    { nombre: "PlayStation 2", img: "https://i.imgur.com/0f3kEJG.jpg" },
    { nombre: "PlayStation 3", img: "https://i.imgur.com/q5Fdugp.jpg" },
    { nombre: "PlayStation 4", img: "https://i.imgur.com/7ZpYy4k.jpg" },
    { nombre: "PlayStation 5", img: "https://i.imgur.com/J5qv0vP.jpg" },
    { nombre: "PSP", img: "https://i.imgur.com/Ul7t1Z7.jpg" },
    { nombre: "PS Vita", img: "https://i.imgur.com/LH0qzY0.jpg" }
  ];
  
  const consolasContainer = document.getElementById('consolasContainer');
  consolas.forEach(consola => {
    const card = document.createElement('div');
    card.classList.add('card');
  
    const img = document.createElement('img');
    img.src = consola.img;
    img.alt = consola.nombre;
  
    const h4 = document.createElement('h4');
    h4.textContent = consola.nombre;
  
    card.appendChild(img);
    card.appendChild(h4);
    consolasContainer.appendChild(card);
  });
  