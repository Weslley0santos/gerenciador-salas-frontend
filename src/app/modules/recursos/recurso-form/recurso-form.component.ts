import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RecursoService } from '../../../core/services/recurso.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NavigationComponent } from '../../../shared/components/navigation/navigation.component';

@Component({
  selector: 'app-recurso-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule,
    MatButtonModule, MatSnackBarModule, NavigationComponent, RouterModule
  ],
  templateUrl: './recurso-form.component.html',
  styleUrl: './recurso-form.component.scss'
})
export class RecursoFormComponent implements OnInit {
  form: FormGroup;
  isEdicao = false;
  idRecurso: number | null = null;

  constructor(
    private fb: FormBuilder,
    private recursoService: RecursoService,
    private router: Router,
    private route: ActivatedRoute, // Para ler o ID da URL
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    // Verifica se existe um ID na URL (ex: /recursos/editar/1)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdicao = true;
      this.idRecurso = +id;
      // Busca os dados e preenche o formulário
      this.recursoService.buscarPorId(this.idRecurso).subscribe(dados => {
        this.form.patchValue(dados);
      });
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      if (this.isEdicao && this.idRecurso) {
        // MODO EDIÇÃO
        this.recursoService.atualizar(this.idRecurso, this.form.value).subscribe({
          next: () => this.sucesso('Recurso atualizado com sucesso!'),
          error: () => this.erro('Erro ao atualizar recurso.')
        });
      } else {
        // MODO CRIAÇÃO
        this.recursoService.criar(this.form.value).subscribe({
          next: () => this.sucesso('Recurso criado com sucesso!'),
          error: () => this.erro('Erro ao criar recurso.')
        });
      }
    }
  }

  sucesso(msg: string): void {
    this.snackBar.open(msg, 'OK', { duration: 3000 });
    this.router.navigate(['/recursos']);
  }

  erro(msg: string): void {
    this.snackBar.open(msg, 'Fechar');
  }

  cancelar(): void {
    this.router.navigate(['/recursos']);
  }
}
