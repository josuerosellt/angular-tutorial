import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Justificacion } from './justificacion/justificacion';
import { Instalacion } from './instalacion/instalacion';
import { PrimerosPasos } from './primeros-pasos/primeros-pasos';
import { UsoFramework } from './uso-framework/uso-framework';
import { Funcionamiento } from './funcionamiento/funcionamiento';
import { Conclusiones } from './conclusiones/conclusiones';

import { ProbandoProbando } from './probando-probando/probando-probando';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: Home },
  { path: 'justificacion', component: Justificacion },
  { path: 'instalacion', component: Instalacion },
  { path: 'primeros-pasos', component: PrimerosPasos },
  { path: 'uso-framework', component: UsoFramework },
  { path: 'funcionamiento', component: Funcionamiento },
  { path: 'conclusiones', component: Conclusiones },

  { path: 'probando', component: ProbandoProbando },

  { path: '**', redirectTo: 'home' },
];

