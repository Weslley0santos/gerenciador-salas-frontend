import { Component } from '@angular/core';
import { NavigationComponent } from '../../shared/components/navigation/navigation.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  // Importante: Importar NavigationComponent e Módulos usados no HTML
  imports: [
    NavigationComponent,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './home.component.html', // Verifique se o nome bate com o arquivo
  styleUrl: './home.component.scss'     // Verifique se o nome bate com o arquivo
})
export class HomeComponent {

}
