import { Routes } from '@angular/router';
import { LoginComponent } from './core/auth/pages/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { ActualityListComponent } from './features/actuality/actuality-list/actuality-list.component';
import { AddOrEditActualityComponent } from './features/actuality/add-or-edit-actuality/add-or-edit-actuality.component';
import { ActualityDetailsComponent } from './features/actuality/actuality-details/actuality-details.component';
import { EquipeListComponent } from './features/equipe/equipe-list/equipe-list.component';
import { AddOrEditEquipeComponent } from './features/equipe/add-or-edit-equipe/add-or-edit-equipe.component';
import { EquipeDetailsComponent } from './features/equipe/equipe-details/equipe-details.component';


export const routes: Routes = [
    {
        path: 'login', loadComponent: () => import('./core/auth/pages/login/login.component').then(m => m.LoginComponent), canActivate: [authGuard]
    },
    {
        path: '', loadComponent: () => import('./core/layout/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard], children: [
            {
                path: '', loadComponent: () => import('./features/dashboard-accueil/dashboard-accueil.component').then(m => m.DashboardAccueilComponent)
            },
            {
                path: 'configuration', loadComponent: () => import('./features/configuration/pages/layout/layout.component').then(m => m.LayoutComponent), canActivate: [authGuard], children: [
                    {
                        path: '', loadComponent: () => import('./features/configuration/pages/volet/volet.component').then(m => m.VoletComponent)
                    },
                    {
                        path: 'categorie', loadComponent: () => import('./features/configuration/pages/categorie/categorie.component').then(m => m.CategorieComponent)
                    },
                    {
                        path: 'contact', loadComponent: () => import('./features/configuration/pages/contact/contact.component').then(m => m.ContactComponent)
                    }
                ]
            },
            {
                path: 'service', loadComponent: () => import('./features/services/service-list/service-list.component').then(m => m.ServiceListComponent)
            },
            {
                path: 'produits', loadComponent: () => import('./features/produits/produit-list/produit-list.component').then(m => m.ProduitListComponent)
            },
            {
                path: 'experience', loadComponent: () => import('./features/experience/experience-list/experience-list.component').then(m => m.ExperienceListComponent)
            },
            {
                path: 'actuality',
                children: [
                { path: '', component: ActualityListComponent },
                { path: 'add', component: AddOrEditActualityComponent },
                { path: 'edit/:id', component: AddOrEditActualityComponent },
                { path: 'details/:id', component: ActualityDetailsComponent },
                 ]
            },
            {
                path:'equipe',
                children:[
                    {
                        path:'',component:EquipeListComponent
                    },
                    {
                        path:'add',component:AddOrEditEquipeComponent
                    },
                    {
                        path:'edit/:id',component:AddOrEditEquipeComponent
                    },
                    {
                        path:'details/:id',component:EquipeDetailsComponent
                    }
                ]
            }
        ]
    }
];
