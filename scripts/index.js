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
    }

     createActivity(id,titulo,descripcion,URLimg){
        const actividad = new Activity(id,titulo,descripcion,URLimg);
        this.activities.push(actividad);
     }

     editarActividad(id,titulo,descripcion,URLimg){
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

let repo = new Repository();

console.log(repo.activities);

repo.createActivity(2,"Actividad 2","Descripción de la actividad 2","https://example.com/actividad2.jpg");
console.log(repo.activities);

repo.editarActividad(2,"Actividad 2 Editada","Descripción editada de la actividad 2","https://example.com/actividad2editada.jpg");
console.log(repo.activities);

repo.deleteActivity(2);
console.log(repo.activities);