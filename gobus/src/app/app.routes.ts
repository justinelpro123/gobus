import { Routes } from '@angular/router';
import { RutaAComponent } from './ruta-a/ruta-a.component';
import { RutaBComponent } from './ruta-b/ruta-b.component';


export const routes: Routes = [
    { path: 'ruta-a', component: RutaAComponent },
    { path: 'ruta-b', component: RutaBComponent }
   

];
