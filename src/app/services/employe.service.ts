import { Injectable } from '@angular/core';
import { Employe } from '../model/employe.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};


@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  apiURL: string = 'http://localhost:8090/employe/api';


 employes! : Employe[]; //un tableau de employes
  //categories : Categorie[];
 

  constructor(private http : HttpClient) { 
    
  }

  listeEmploye(): Observable<Employe[]>{
    return this.http.get<Employe[]>(this.apiURL);
    }

  

     
       
}