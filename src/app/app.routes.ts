import { Routes } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { Soluciones } from './soluciones/soluciones';
import { Excelencia } from "./excelencia/excelencia";
import { Home } from './home/home';


export const routes: Routes = [
    {
        path: '',
        component: Home,
        pathMatch: 'full'
    }
];
