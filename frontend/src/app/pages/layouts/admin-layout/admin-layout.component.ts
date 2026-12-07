import { Component, inject, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@openng/optimus-ui/button';
import { ConfirmDialogModule } from '@openng/optimus-ui/confirmdialog';
import { DrawerModule } from '@openng/optimus-ui/drawer';
import { ToastModule } from '@openng/optimus-ui/toast';
import { AuthService } from '../../../core/auth.service';

interface MenuItemAdmin {
  rotulo: string;
  rota: string;
  icone: string;
  exato?: boolean;
}

@Component({
  selector: 'app-admin-layout',
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    ButtonModule,
    ConfirmDialogModule,
    DrawerModule,
    ToastModule,
  ],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  private readonly router = inject(Router);

  protected readonly sidebarMobileAberta = signal(false);
  protected readonly sidebarDesktopVisivel = signal(true);

  protected readonly authService = inject(AuthService);

  protected readonly itensMenu: readonly MenuItemAdmin[] = [
    { rotulo: 'Dashboard', rota: '/admin/dashboard', icone: 'pi pi-home', exato: true },
    { rotulo: 'Gerenciar Usuários Cadastrados', rota: '/admin/usuarios', icone: 'pi pi-users' },
    { rotulo: 'Gerenciar Projetos', rota: '/admin/projetos', icone: 'pi pi-box' },
    { rotulo: 'Gerenciar Categorias', rota: '/admin/categorias', icone: 'pi pi-tags' },
    { rotulo: 'Gerenciar Tecnologias', rota: '/admin/tecnologias', icone: 'pi pi-code' },
    { rotulo: 'Validar Orientador', rota: '/admin/validar-orientador', icone: 'pi pi-shield' },
  ];

  constructor() {
    this.router.events
      .pipe(
        filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.sidebarMobileAberta.set(false);
      });
  }

  protected alternarSidebarMobile(): void {
    this.sidebarMobileAberta.update((aberta) => !aberta);
  }

  protected aoAlterarDrawerMobile(visivel: boolean): void {
    this.sidebarMobileAberta.set(visivel);
  }

  protected alternarSidebarDesktop(): void {
    this.sidebarDesktopVisivel.update((visivel) => !visivel);
  }

  protected sair(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
