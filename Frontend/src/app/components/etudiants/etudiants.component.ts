import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h2>Liste des Étudiants</h2>
      
      <div *ngIf="etudiants.length > 0">
        <ul>
          <li *ngFor="let etudiant of etudiants">
            {{ etudiant.matricule }} - {{ etudiant.nom }}
            <button (click)="voirMoyenne(etudiant.id)">Voir la moyenne</button>
          </li>
        </ul>
      </div>
      
      <div *ngIf="moyenneActuelle !== null">
        <h3>Moyenne sélectionnée : {{ moyenneActuelle }}</h3>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 20px; font-family: sans-serif; }
    li { margin-bottom: 10px; }
    button { margin-left: 10px; padding: 5px 10px; cursor: pointer; }
  `]
})
export class EtudiantsComponent implements OnInit {
  etudiants: any[] = [];
  moyenneActuelle: number | null = null;

  constructor(private apiService: ApiService) { }

  ngOnInit(): void {
    // Supposons que le login a déjà été effectué et le token stocké
    this.chargerEtudiants();
  }

  chargerEtudiants(): void {
    this.apiService.getEtudiants().subscribe({
      next: (data: any) => this.etudiants = data,
      error: (err: any) => console.error('Erreur lors du chargement', err)
    });
  }

  voirMoyenne(id: number): void {
    this.apiService.getMoyenneEtudiant(id).subscribe({
      next: (data: any) => this.moyenneActuelle = data.moyenne,
      error: (err: any) => console.error('Erreur lors du calcul de la moyenne', err)
    });
  }
}
