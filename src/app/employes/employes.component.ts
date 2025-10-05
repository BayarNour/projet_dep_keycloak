import { Component, OnInit } from '@angular/core';
import { Employe } from '../model/employe.model';
import { EmployeService } from '../services/employe.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employes',
  imports: [CommonModule],
  templateUrl: './employes.component.html',
  styleUrl: './employes.component.css'
})
export class EmployesComponent implements OnInit {

     employes! : Employe[]; //un tableau de Produit
     
     constructor(private employeService: EmployeService ) {
      
      }
   

      ngOnInit(): void {

        this.chargerEmployes();
      }
    
      chargerEmployes(){
        this.employeService.listeEmploye().subscribe(emps => {
          console.log(emps);
          this.employes = emps;
          });
      }
   

 
  

}
