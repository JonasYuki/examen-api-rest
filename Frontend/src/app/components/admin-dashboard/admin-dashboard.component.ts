import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  title = 'Portail Académique Admin';
  activeTab = 'etudiants';

  etudiants: any[] = [];
  cours: any[] = [];
  promotions: any[] = [];
  notes: any[] = [];

  newEtudiant: any = { nom: '', promotion: '' };
  newCours: any = { code: '', intitule: '', promotion: '' };
  newPromotion: any = { nom: '', faculte: '', niveau: '' };
  newNote: any = { etudiant: '', cours: '', tp: '', td: '', interrogation: '', presence: '' };

  selectedNoteForDelib: any = {};
  examenValue: number = 0;

  selectedFaculte: string = '';
  selectedFiliere: string = '';

  selectedFaculteCours: string = '';
  selectedFiliereCours: string = '';

  get facultesUniques() {
    return [...new Set(this.promotions.map(p => p.faculte))];
  }

  getFilieres(faculte: string) {
    return [...new Set(this.promotions.filter(p => p.faculte === faculte).map(p => p.nom))];
  }

  getNiveaux(faculte: string, filiere: string) {
    return this.promotions.filter(p => p.faculte === faculte && p.nom === filiere);
  }

  getCoursPourEtudiantSelectionne() {
    if (!this.newNote.etudiant) return this.cours;
    const etudiant = this.etudiants.find(e => e.id == this.newNote.etudiant);
    if (!etudiant) return this.cours;
    return this.cours.filter(c => c.promotion === etudiant.promotion);
  }

  moyenneAffichee: any = null;
  loading = false;
  errorMsg = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    // Vérification basique de sécurité côté client
    if (!localStorage.getItem('access_token')) {
      this.router.navigate(['/']);
    } else {
      this.loadData();
    }
  }

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    this.router.navigate(['/']);
  }

  loadData() {
    this.loading = true;
    this.api.getAll('etudiants').subscribe({ next: data => this.etudiants = data, error: () => this.handleAuthError() });
    this.api.getAll('cours').subscribe(data => this.cours = data);
    this.api.getAll('promotions').subscribe(data => this.promotions = data);
    this.api.getAll('notes').subscribe(data => {
      this.notes = data;
      this.loading = false;
    });
  }

  handleAuthError() {
    this.logout(); // Si le token est expiré ou invalide
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.errorMsg = '';
  }

  creerEtudiant() {
    this.api.create('etudiants', this.newEtudiant).subscribe({
      next: () => { 
        this.loadData(); 
        this.newEtudiant = { nom: '', promotion: '' }; 
        this.selectedFaculte = '';
        this.selectedFiliere = '';
      },
      error: () => this.errorMsg = "Erreur création étudiant. Vérifiez la promotion ID."
    });
  }

  creerCours() {
    this.api.create('cours', this.newCours).subscribe({
      next: () => { 
        this.loadData(); 
        this.newCours = { code: '', intitule: '', promotion: '' }; 
        this.selectedFaculteCours = '';
        this.selectedFiliereCours = '';
      },
      error: () => this.errorMsg = "Erreur création cours."
    });
  }

  creerPromotion() {
    this.api.create('promotions', this.newPromotion).subscribe({
      next: () => { this.loadData(); this.newPromotion = { nom: '', annee: 2026 }; },
      error: () => this.errorMsg = "Erreur création promotion."
    });
  }

  creerNote() {
    const data = { ...this.newNote, examen: 0 };
    this.api.create('notes', data).subscribe({
      next: () => { 
        this.loadData(); 
        this.newNote = { etudiant: '', cours: '', tp: '', td: '', interrogation: '', presence: '' }; 
      },
      error: () => this.errorMsg = "Erreur ajout de note."
    });
  }

  getEtudiantNom(id: number) {
    const e = this.etudiants.find(x => x.id == id);
    return e ? e.nom : 'Inconnu';
  }

  getCoursNom(id: number) {
    const c = this.cours.find(x => x.id == id);
    return c ? c.intitule : 'Inconnu';
  }

  onNoteSelected() {
    this.examenValue = this.selectedNoteForDelib.examen || 0;
  }

  allerADeliberation(note: any) {
    this.selectedNoteForDelib = note;
    this.onNoteSelected();
    this.activeTab = 'deliberations';
  }

  enregistrerExamen() {
    this.api.patch('notes', this.selectedNoteForDelib.id, { examen: this.examenValue }).subscribe({
      next: () => {
        this.loadData();
        this.selectedNoteForDelib = {};
        this.examenValue = 0;
      },
      error: () => this.errorMsg = "Erreur lors de la délibération."
    });
  }

  supprimer(resource: string, id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet élément ?')) {
      this.api.delete(resource, id).subscribe(() => this.loadData());
    }
  }

  voirMoyenne(id: number) {
    this.api.getMoyenneEtudiant(id).subscribe(data => {
      this.moyenneAffichee = data;
    });
  }
}
