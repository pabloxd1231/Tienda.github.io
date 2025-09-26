// Productos (plataformas digitales)
const productosData = [
  {id:1,nombre:"Netflix",precio:12,img:"https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"},
  {id:2,nombre:"Prime Video",precio:10,img:"https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"},
  {id:3,nombre:"Disney+",precio:11,img:"https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg"},
  {id:4,nombre:"HBO Max",precio:14,img:"https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"},
  {id:5,nombre:"Spotify",precio:9,img:"https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"},
  {id:6,nombre:"YouTube Premium",precio:12,img:"https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png"},
  {id:7,nombre:"Steam",precio:20,img:"https://upload.wikimedia.org/wikipedia/commons/8/83/Steam_icon_logo.svg"},
  {id:8,nombre:"Minecraft",precio:30,img:"https://upload.wikimedia.org/wikipedia/commons/5/51/Minecraft_cover.png"}
];

// Mostrar usuario en navbar
const userNav = document.getElementById('userNav');
if(userNav){
  const usuario = localStorage.getItem('usuario');
  userNav.textContent = usuario ? `Hola, ${usuario}` : 'Iniciar sesión';
  userNav.href = usuario ? "javascript:void(0)" : "login.html";
}

// Renderizar productos
const grid = document.getElementById('productosGrid');
if(grid){
  const carrito = JSON.parse(localStorage.getItem('carrito')||'[]');
  actualizarCartCount();
  productosData.forEach(p=>{
    const card = document.createElement('div');
    card.className='producto';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>
      <button class="btn primary">Agregar</button>`;
    card.querySelector('button').addEventListener('click',()=>{
      const idx = carrito.findIndex(x=>x.id===p.id);
      if(idx>-1) carrito[idx].cantidad++;
      else carrito.push({...p,cantidad:1});
      localStorage.setItem('carrito',JSON.stringify(carrito));
      actualizarCartCount();
      alert(`${p.nombre} agregado al carrito`);
    });
    grid.appendChild(card);
  });
}

// Carrito
const carritoDiv = document.getElementById('carritoItems');
if(carritoDiv){
  const carrito = JSON.parse(localStorage.getItem('carrito')||'[]');
  let total=0;
  carrito.forEach(item=>{
    total += item.precio*item.cantidad;
    const div = document.createElement('div');
    div.textContent = `${item.nombre} x${item.cantidad} — $${item.precio*item.cantidad}`;
    carritoDiv.appendChild(div);
  });
  document.getElementById('totalCarrito').textContent=total;

  document.getElementById('checkoutBtn').addEventListener('click',()=>{
    localStorage.removeItem('carrito');
    carritoDiv.innerHTML='';
    document.getElementById('totalCarrito').textContent='0';
    document.getElementById('mensajeCompra').textContent='Compra realizada con éxito 🎉';
    actualizarCartCount();
  });
}

// Login
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit',e=>{
    e.preventDefault();
    const usuario = e.target.usuario.value;
    const password = e.target.password.value;
    const registrado = JSON.parse(localStorage.getItem('usuarios')||'[]');
    const existe = registrado.find(u=>u.usuario===usuario && u.password===password);
    if(existe){
      localStorage.setItem('usuario',usuario);
      window.location.href='index.html';
    } else {
      document.getElementById('loginMensaje').textContent = "Usuario o contraseña incorrectos";
    }
  });
}

// Registro
const registerForm = document.getElementById('registerForm');
if(registerForm){
  registerForm.addEventListener('submit',e=>{
    e.preventDefault();
    const usuario = e.target.usuario.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const usuarios = JSON.parse(localStorage.getItem('usuarios')||'[]');
    if(usuarios.find(u=>u.usuario===usuario)){
      document.getElementById('registerMensaje').textContent = "Ese usuario ya existe";
    } else {
      usuarios.push({usuario,email,password});
      localStorage.setItem('usuarios',JSON.stringify(usuarios));
      document.getElementById('registerMensaje').textContent = "Registro exitoso, ahora inicia sesión";
    }
  });
}

// Contador carrito
function actualizarCartCount(){
  const carrito = JSON.parse(localStorage.getItem('carrito')||'[]');
  const count = carrito.reduce((acc,c)=>acc+c.cantidad,0);
  const cartCount = document.getElementById('cartCount');
  if(cartCount) cartCount.textContent = count;
}
