
import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { CategoriaListPage } from './features/categorias/pages/list.page';
import { CategoriaCreatePage } from './features/categorias/pages/create.page';
import { CategoriaUpdatePage } from './features/categorias/pages/update.page';
import { CadastrarProjetoPage } from './pages/cadastrar-projeto/cadastrar-projeto.page';
import { GerenciarProjetoPage } from './pages/gerenciar-projeto/gerenciar-projeto.page';
import { ProjetoDetailPage } from './features/projetos/pages/detail.page';
import { ProjetoSearchPage } from './features/projetos/pages/search.page';
import { ProjetosPertencentesPage } from './features/usuario/pages/projetos-pertencentes.page';
import { UsuarioLayout } from './features/usuario/usuario.layout';
import { MainLayout } from './layout/main-layout';
import { CadastraContaCreatePage } from './features/cadastra-conta/pages/create.page';
import { RecuperarSenhaUpdatePage } from './features/recuperar-senha/pages/update.page';
import { LoginCreate } from './features/login/pages/create.page';
import { BaseCadastroPage } from './pages/layouts/conta/base-cadastro.page';
import { authGuard } from './core/auth.guard';
import { AdminLayoutComponent } from './pages/layouts/admin-layout/admin-layout.component';
import { adminGuard } from './core/admin.guard';
import { GerenciarEtapaPage } from './pages/gerenciar-etapa/gerenciar-etapa.page';
import { orientadorGuard } from './core/orientador.guard';
import { AjudaPage } from './pages/layouts/ajuda/ajuda.page';
import { ContatoPage } from './pages/layouts/contato/contato.page';
import { MeuPerfilPage } from './pages/layouts/meu-perfil/meu-perfil.page';
import { TransferirOrientacaoPage } from './pages/layouts/transferir-orientacao/transferir-orientacao.page';
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './core/auth.service';

//-----------
const orientadorOuAdminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Verifica se o usuário está autenticado
  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  // Obtém o perfil do usuário logado
  const perfil = authService.getUser()?.perfil;

  // Permite acesso para orientadores e administradores
  if (perfil === 'orientador' || perfil === 'administrador') {
    return true;
  }

  // Bloqueia os demais perfis
  return router.createUrlTree(['/login'], {
    queryParams: {
      mensagem: 'Apenas orientadores e administradores podem acessar esta página.'
    }
  });
};
//---------------------

export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [adminGuard],
    canActivateChild: [adminGuard],
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard',
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/components/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
        title: 'Dashboard Administrativo | TADSxandria',
      },
      {
        path: 'usuarios',
        loadComponent: () =>
          import('./features/admin/components/usuarios/usuario-lista.component').then(
            (m) => m.UsuarioListaComponent,
          ),
        title: 'Gerenciar Usuários | TADSxandria',
      },
      {
        path: 'projetos',
        loadComponent: () =>
          import('./features/admin/components/projetos/projeto-lista.component').then(
            (m) => m.ProjetoListaComponent,
          ),
        title: 'Gerenciar Projetos | TADSxandria',
      },
      {
        path: 'categorias',
        loadComponent: () =>
          import('./features/admin/components/categorias/categoria-lista.component').then(
            (m) => m.CategoriaListaComponent,
          ),
        title: 'Gerenciar Categorias | TADSxandria',
      },
      {
        path: 'tecnologias',
        loadComponent: () =>
          import('./features/admin/components/tecnologias/tecnologia-lista.component').then(
            (m) => m.TecnologiaListaComponent,
          ),
        title: 'Gerenciar Tecnologias | TADSxandria',
      },
      {
        path: 'validar-orientador',
        loadComponent: () =>
          import('./features/admin/components/orientadores/orientador-validacao.component').then(
            (m) => m.OrientadorValidacaoComponent,
          ),
        title: 'Validar Orientador | TADSxandria',
      },
    ],
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomePage,
      },
      {
        path: 'pesquisa',
        component: ProjetoSearchPage,
      },
      {
        path: 'projetos/:id',
        component: ProjetoDetailPage,
      },
      {
        path: 'usuario',
        canActivate: [authGuard],
        canActivateChild: [authGuard],
        component: UsuarioLayout,
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: 'projetos',
          },
          {
            path: 'projetos',
            component: ProjetosPertencentesPage,
          },
        ],
      },
      // Telas desenvolvidas na branch 279-304
      {
        path: 'ajuda',
        component: AjudaPage,
      },
      {
        path: 'contato',
        component: ContatoPage,
      },
      {
        path: 'meu-perfil',
        canActivate: [authGuard],
        component: MeuPerfilPage,
      },
      {
        path: 'transferir-orientacao',
        canActivate: [orientadorOuAdminGuard],
        component: TransferirOrientacaoPage,
      },
    ],
  },

  {
    path: '',
    component: BaseCadastroPage,
    children: [
      {
        path: 'login',
        component: LoginCreate
      },
      {
        path: 'cadastra-conta',
        component: CadastraContaCreatePage
      },
      {
        path: 'recuperar-senha',
        component: RecuperarSenhaUpdatePage
      },
    ]
  },
  {
    path: 'submissoes',
    canActivate: [orientadorGuard],
    component: CadastrarProjetoPage
  },
  {
    path: 'gerencia/:projetoId',
    canActivate: [authGuard],
    component: GerenciarProjetoPage
  },
  {
    path: 'gerencia2/:projetoId/:etapaId',
    canActivate: [authGuard],
    component: GerenciarEtapaPage
  },

  {
    path: '**',
    redirectTo: '',
  },
];
