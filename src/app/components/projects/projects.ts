import { Component } from '@angular/core';

interface Proyecto{
  nombre: string,
  descripcion: string,
  imagen?: string,
  lenguajes:string,
  activo: boolean,
  link?: string
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})

export class Projects {
  misProyectos: Proyecto[] = [
    {
      nombre:"Mapa de Correlativas",
      descripcion:"Un mapa con nodos para seguir el progreso de la carrera y las materias que puedes hacer",
      imagen:"...",
      lenguajes:"HTML5, CSS3, JSON, Javascipt",
      activo:true,
      link:"https://mapainginformatica2026.netlify.app/"
    },
    {
      nombre:"App del clima",
      descripcion:"Aplicaión para conocer el clima de distintas partes del mundo",
      lenguajes:"Consumo de API REST, Javascript, Angular",
      activo:true
    },
    {
      nombre:"Calculadora",
      descripcion:"Calculadora simple hecha en C++",
      lenguajes:"C++ y librerías",
      activo:true
    }
  ]
}
