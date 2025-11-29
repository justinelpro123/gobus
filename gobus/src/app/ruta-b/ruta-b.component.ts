import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GoogleMapsModule, MapDirectionsService } from '@angular/google-maps';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-ruta-b',
  standalone: true,
  imports: [CommonModule, RouterLink, GoogleMapsModule],
  templateUrl: './ruta-b.component.html',
  styleUrl: './ruta-b.component.css'
})
export class RutaBComponent implements OnInit {
  title = 'Ruta B: Talavera - UNAJMA';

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
          location: { lat: -13.657965603408305, lng: -73.40168804638822 },
          stopover: false // false = es solo de paso (no pone un marcador de parada)
        },
        {
          
          location: { lat: -13.656760351323108, lng: -73.39029753882023 },
          stopover: false
        },
        {
          location: { lat: -13.656642111994742, lng: -73.38115397086882 },
          stopover: false
        },
        {
          location: { lat: -13.652465080507566, lng: -73.36739364495578 },
          stopover: false
        },
        {
          location: { lat: -13.650953349791136, lng: -73.3627909743254 },
          stopover: false
        },
        {
          location: { lat: -13.653127111249914, lng: -73.36202922695368 },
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