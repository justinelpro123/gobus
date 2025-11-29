import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GoogleMapsModule, MapDirectionsService } from '@angular/google-maps';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-ruta-a',
  standalone: true,
  imports: [CommonModule, RouterLink, GoogleMapsModule],
  templateUrl: './ruta-a.component.html',
  styleUrl: './ruta-a.component.css'
})
export class RutaAComponent implements OnInit {
  title = 'Ruta A: Talavera - UNAJMA';

  center: google.maps.LatLngLiteral = { lat: -13.6569, lng: -73.3887 };
  zoom = 13;

  directionsResults$: Observable<google.maps.DirectionsResult | undefined> | undefined;

  constructor(private mapDirectionsService: MapDirectionsService) {}

  ngOnInit(): void {
    this.calcularRuta();
  }

  calcularRuta() {
    const request: google.maps.DirectionsRequest = {
      // 1. INICIO (Talavera)
      origin: { lat: -13.650396906073114, lng: -73.4415059783353 }, 
      
      // 2. DESTINO: Universidad Nacional José María Arguedas (Campus Ccoyahuacho/San Jerónimo)
      destination: { lat: -13.66435032354947, lng: -73.34914516192717 }, 

      // 3. AQUÍ ESTÁ EL TRUCO: Waypoints
      // Agrega coordenadas intermedias para "doblar" la ruta por donde tú quieras.
      waypoints: [
        {
          // Ejemplo: Obligar a pasar por el Centro de Andahuaylas (Plaza)
          location: { lat: -13.657287235119973, lng: -73.43199238432743 },
          stopover: false // false = es solo de paso (no pone un marcador de parada)
        },
        {
          // Ejemplo: Obligar a pasar por San Jerónimo Plaza antes de la U
          location: { lat: -13.654335720848502, lng: -73.36435612619421 },
          stopover: false
        }
        // Puedes agregar más puntos {...} si la ruta se sigue desviando
      ],

      travelMode: google.maps.TravelMode.DRIVING 
    };

    this.directionsResults$ = this.mapDirectionsService.route(request).pipe(
      map(response => response.result)
    );
  }
}