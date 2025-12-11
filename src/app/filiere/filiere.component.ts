import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FiliereService } from './../service/filiere.service';
import { Filiere } from '../models/filiere';

@Component({
  selector: 'app-filiere',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './filiere.component.html',
  styleUrls: ['./filiere.component.css']
})
export class FiliereComponent implements OnInit {
  filieres: Filiere[] = [];
  selectedFiliere: Filiere | null = null;
  showEditModal: boolean = false;
  showDeleteModal: boolean = false;

  // Variables pour la pagination
  pagination: any = {
    current_page: 1,
    last_page: 1,
    per_page: 3,
    total: 0
  };

  constructor(private filiereService: FiliereService) {}

  ngOnInit(): void {
    this.loadFilieres();
  }

  // Chargement des filières avec pagination
  loadFilieres(page: number = 1): void {
    this.filiereService.get(page, this.pagination.per_page).subscribe({
      next: (data) => {
        this.filieres = data.filieres;
        this.pagination = data.pagination;
      },
      error: (err) => console.error(err)
    });
  }

  // Ajout d'une nouvelle filière
  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    const newFiliere: Filiere = {
      code_filiere: form.value.code_filiere,
      label_filiere: form.value.label_filiere,
      desc_filiere: form.value.desc_filiere
    };

    this.filiereService.save(newFiliere).subscribe({
      next: () => {
        this.loadFilieres(1); // retourne à la première page après ajout
        form.resetForm();
      },
      error: (err) => console.error(err)
    });
  }

  // Ouverture modal modification
  openEditModal(filiere: Filiere) {
    this.selectedFiliere = { ...filiere };
    this.showEditModal = true;
  }

  closeEditModal() {
    this.showEditModal = false;
    this.selectedFiliere = null;
  }

  // Sauvegarde modification
  saveEdit() {
    if (!this.selectedFiliere) return;

    this.filiereService.update(this.selectedFiliere).subscribe({
      next: () => {
        this.loadFilieres(this.pagination.current_page); // recharge la page courante
        this.closeEditModal();
      },
      error: (err) => console.error(err)
    });
  }

  // Ouverture modal suppression
  openDeleteModal(filiere: Filiere) {
    this.selectedFiliere = filiere;
    this.showDeleteModal = true;
  }

  confirmDelete() {
    const code = this.selectedFiliere?.code_filiere;
    if (!code) return;

    this.filiereService.delete(code).subscribe({
      next: () => {
        this.loadFilieres(this.pagination.current_page); // recharge la page courante
        this.showDeleteModal = false;
        this.selectedFiliere = null;
      },
      error: (err) => console.error(err)
    });
  }

  closeDeleteModal() {
    this.showDeleteModal = false;
    this.selectedFiliere = null;
  }

  // Navigation pagination
  prevPage() {
    if (this.pagination.current_page > 1) {
      this.loadFilieres(this.pagination.current_page - 1);
    }
  }

  nextPage() {
    if (this.pagination.current_page < this.pagination.last_page) {
      this.loadFilieres(this.pagination.current_page + 1);
    }
  }
}
