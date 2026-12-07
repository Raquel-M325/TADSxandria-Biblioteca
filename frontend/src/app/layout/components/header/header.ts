import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-header',
  host: { class: 'block' },
  imports: [FormsModule, RouterLink],
  templateUrl: './header.html',
})
export class Header {
  protected readonly authService = inject(AuthService);
  protected readonly router = inject(Router);
  protected searchTerm = '';

  protected search(): void {
    void this.router.navigate(['/pesquisa'], {
      queryParams: { termos: this.searchTerm.trim() || null },
    });
  }

  protected logout(): void {
    this.authService.logout();
    void this.router.navigateByUrl('/');
  }
}