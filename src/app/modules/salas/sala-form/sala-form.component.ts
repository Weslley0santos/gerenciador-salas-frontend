import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { NavigationComponent } from '../../../shared/components/navigation/navigation.component';
import { SalaService } from '../../../core/services/sala.service';
import { RecursoService, Recurso } from '../../../core/services/recurso.service';

@Component({
  selector: 'app-sala-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatSnackBarModule, NavigationComponent, RouterModule
  ],
  templateUrl: './sala-form.component.html',
  styleUrl: './sala-form.component.scss'
})
export class SalaFormComponent implements OnInit {
  form: FormGroup;
  listaRecursos: Recurso[] = [];
  isEdicao = false;
  idSala: number | null = null;

  constructor(
    private fb: FormBuilder,
    private salaService: SalaService,
    private recursoService: RecursoService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      capacidade: [null, [Validators.required, Validators.min(1)]],
      local: [''],
      recursosIds: [[]]
    });
  }

  ngOnInit(): void {
    // 1. Carrega a lista de todos os recursos (para o Select)
    this.recursoService.listar().subscribe(dados => this.listaRecursos = dados);

    // 2. Verifica se é edição
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdicao = true;
      this.idSala = +id;

      this.salaService.buscarPorId(this.idSala).subscribe(sala => {
        // TRUQUE N:N: O backend manda objetos (sala.recursos), mas o Select quer IDs.
        // Convertemos os objetos para um array de IDs [1, 2, 5]
        const ids = sala.recursos?.map(r => r.id) || [];

        this.form.patchValue({
          nome: sala.nome,
          capacidade: sala.capacidade,
          local: sala.local,
          recursosIds: ids // O Select Multiple entende isso e marca os itens
        });
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      if (this.isEdicao && this.idSala) {
        // EDITAR
        this.salaService.atualizar(this.idSala, this.form.value).subscribe({
          next: () => this.sucesso('Sala atualizada!'),
          error: () => this.erro('Erro ao atualizar sala.')
        });
      } else {
        // CRIAR
        this.salaService.criar(this.form.value).subscribe({
          next: () => this.sucesso('Sala criada!'),
          error: () => this.erro('Erro ao criar sala.')
        });
      }
    }
  }

  sucesso(msg: string): void {
    this.snackBar.open(msg, 'OK', { duration: 3000 });
    this.router.navigate(['/salas']);
  }

  erro(msg: string): void {
    this.snackBar.open(msg, 'Fechar');
  }

  cancelar(): void {
    this.router.navigate(['/salas']);
  }
}
