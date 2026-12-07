import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-base-cadastro',
  imports: [
    RouterOutlet,
    RouterLink
  ],
  templateUrl: 'base-cadastro.html'
})
export class BaseCadastroPage {}