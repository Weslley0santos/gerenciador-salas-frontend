import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <-- Importe ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Imports do Material
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';

// Nossos Imports
import { SalaService, Sala } from '../../../core/services/sala.service';
import { NavigationComponent } from '../../../shared/components/navigation/navigation.component';

@Component({
  selector: 'app-sala-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule,
    MatTooltipModule,
    RouterModule,
    NavigationComponent
  ],
  templateUrl: './sala-list.component.html',
  styleUrl: './sala-list.component.scss'
})
export class SalaListComponent implements OnInit {
  salas: Sala[] = [];
  displayedColumns: string[] = ['id', 'nome', 'capacidade', 'local', 'acoes'];

  constructor(
    private salaService: SalaService,
    private snackBar: MatSnackBar,
    private cd: ChangeDetectorRef // <-- Injeção para forçar atualização
  ) {}

  ngOnInit(): void {
    this.carregarSalas();
  }

  carregarSalas(): void {
    this.salaService.listar().subscribe({
      next: (dados) => {
        console.log('Salas carregadas:', dados); // Debug no Console

        // 1. Cria uma nova referência do array para a tabela perceber
        this.salas = [...dados];

        // 2. Força a detecção de mudanças na hora
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open('Erro ao carregar salas.', 'Fechar');
      }
    });
  }

  deletar(id: number): void {
    if (confirm('Tem certeza que deseja deletar esta sala?')) {
      this.salaService.deletar(id).subscribe({
        next: () => {
          this.snackBar.open('Sala deletada com sucesso!', 'OK', { duration: 3000 });
          this.carregarSalas();
        },
        error: (err) => {
          this.snackBar.open('Erro ao deletar sala.', 'Fechar');
        }
      });
    }
  }
}
