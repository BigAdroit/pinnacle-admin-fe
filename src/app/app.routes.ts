import { Routes } from '@angular/router';

export const routes: Routes = [
    
        {
            path : "",
            loadChildren : ()=> import('./authentication/authentication-module').then(a => a.AuthenticationModule)
        },
        {
            path : "app",
            loadChildren : ()=> import('./admin/admin-module').then(a => a.AdminModule)
        }
    
];
