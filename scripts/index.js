class Activity {
    constructor(id,titulo,descripcion,URLimg){
        this.actividadID = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.URLimg = URLimg;
    }
}

class Repository {
    constructor() {
        this.activities = [];
        this.counter = 1;
    
    }

     createActivity(titulo,descripcion,URLimg){
        const id = String(this.counter).padStart(3, '0'); // Generar ID con ceros a la izquierda
        const actividad = new Activity(id,titulo,descripcion,URLimg);
        this.activities.push(actividad);
        this.counter++;
        return actividad;
    }

     editarActividad(titulo,descripcion,URLimg){
        const actividad = this.activities.find(act => act.actividadID === id);
        if (actividad) {
            actividad.titulo = titulo;
            actividad.descripcion = descripcion;
            actividad.URLimg = URLimg;
        }
     }

     deleteActivity(id){
        const index = this.activities.findIndex(act => act.actividadID === id);
        if (index !== -1) {
            this.activities.splice(index, 1);
        }
    }

     getAllActivities(){
        return this.activities;
     }

     filterActividades(filtro){
        return this.activities.filter(act => act.titulo.includes(filtro) || act.descripcion.includes(filtro) || act.actividadID === filtro);
     }
}

const repo = new Repository();


// INICIO CONEXION DOM - HTML //

// Cargamos DOM y eventos del form

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formularioActividad');
    const cardsContainer = document.querySelector('.actividadesCards');
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
    
      const titulo = document.getElementById('tituloActividad').value.trim();
      const descripcion = document.getElementById('descripcionActividad').value.trim();
      const url = document.getElementById('urlActividad').value.trim();
  
      if (!titulo || !descripcion || !url) {
        alert('Por favor completa todos los campos bro 🚨');
        return;
      }
  
      // Crear actividad en el repositorio
      const nuevaActividad = repo.createActivity(titulo, descripcion, url);
      console.log(nuevaActividad);

      // Renderizar visualmente
      renderActivityCard(nuevaActividad);
  
      // Limpiar formulario
      form.reset();
    });
  
    function renderActivityCard(actividad) {
      const card = document.createElement('div');
      card.classList.add('actividad-card', 'pop-anim');
      card.setAttribute('data-id', actividad.actividadID); // importante para eliminar
      
      card.innerHTML = `
        
        <img 
        src="${actividad.URLimg}" 
        alt="${actividad.titulo}" 
        onerror="this.onerror=null; this.src='assets/mario-box-broken.png'; this.classList.add('img-error');"/>

        <h3>${actividad.titulo}</h3>
        <p>${actividad.descripcion}</p>
      `;


        // Añadir botón de eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.classList.add('btn-eliminar');
        btnEliminar.textContent = 'Eliminar';
    
        btnEliminar.addEventListener('click', () => {

            // 💥 Animación de salida
            card.classList.add('pop-out');
        
            // ⏳ Esperar a que termine la animación y luego eliminar
            setTimeout(() => {
            card.remove();
            repo.deleteActivity(actividad.actividadID);
            }, 300); // mismo tiempo que la animación
        
        });
              
        // Agregar el botón de eliminar a la card
        card.appendChild(btnEliminar);

        

      cardsContainer.appendChild(card);
    
    
      card.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
    
    }
  });

  // FIN CONEXION A HTML //