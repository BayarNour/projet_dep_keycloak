import { Routes } from '@angular/router';
import { EmployesComponent } from './employes/employes.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';

export const routes: Routes = [

    {path: "employes", component : EmployesComponent,
        canActivate: [canActivateAuthRole],     
        data: { role: 'ADMIN' } 
    },
     { path: 'profile', component: UserProfileComponent },
     { path: 'forbidden', component: ForbiddenComponent }, 

];
