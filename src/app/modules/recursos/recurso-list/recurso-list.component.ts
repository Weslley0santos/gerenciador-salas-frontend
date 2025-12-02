import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <-- Importe ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { Recurso, RecursoService } from '../../../core/services/recurso.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { NavigationComponent } from '../../../shared/components/navigation/navigation.component';

@Component({
  selector: 'app-recurso-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule,
    RouterModule,
    NavigationComponent
  ],
  templateUrl: './recurso-list.component.html',
  styleUrl: './recurso-list.component.scss'
})
export class RecursoListComponent implements OnInit {
  recursos: Recurso[] = [];
  displayedColumns: string[] = ['id', 'nome', 'acoes'];

  constructor(
    private recursoService: RecursoService,
    private snackBar: MatSnackBar,
    private cd: ChangeDetectorRef // <-- Injeção do Detector de Mudanças
  ) {}

  ngOnInit(): void {
    console.log('Iniciando o componente de lista...'); // Debug
    this.carregarRecursos();
  }

  carregarRecursos(): void {
    this.recursoService.listar().subscribe({
      next: (dados) => {
        console.log('Dados recebidos da API:', dados); // Debug: Veja se aparece no F12

        // 1. Atualiza os dados
        this.recursos = dados;

        // 2. Força o Angular a verificar e atualizar a tela AGORA
        this.cd.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao buscar:', erro);
        this.snackBar.open('Erro ao carregar recursos', 'Fechar');
      }
    });
  }

  deletar(id: number): void {
    if(confirm('Deseja realmente deletar este recurso?')) {
      this.recursoService.deletar(id).subscribe({
        next: () => {
          this.snackBar.open('Recurso deletado!', 'OK', { duration: 3000 });
          this.carregarRecursos();
        },
        error: () => this.snackBar.open('Erro ao deletar.', 'Fechar')
      });
    }
  }
}
