
import { Injectable, signal } from '@angular/core';

export interface AuthUser {
  id: number;
  nome: string;
  email: string;
  perfil: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'access_token';
  private readonly usuarioKey = 'usuario';

  private readonly autenticado = signal(
    !!localStorage.getItem(this.tokenKey)
  );

  private readonly usuario = signal<AuthUser | null>(
    this.getUsuarioArmazenado()
  );

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    if (this.tokenExpirado(token)) {
      this.logout();
      return false;
    }

    return this.autenticado();
  }

  getToken(): string | null {
    const token = localStorage.getItem(this.tokenKey);
    if (!token) {
      return null;
    }

    if (this.tokenExpirado(token)) {
      this.logout();
      return null;
    }

    return token;
  }

  getUser(): AuthUser | null {
    return this.usuario();
  }

  login(token: string, usuario: AuthUser): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.usuarioKey, JSON.stringify(usuario));

    this.usuario.set(usuario);
    this.autenticado.set(true);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.usuarioKey);

    this.usuario.set(null);
    this.autenticado.set(false);
  }

  private getUsuarioArmazenado(): AuthUser | null {
    const usuario = localStorage.getItem(this.usuarioKey);
    if (!usuario) {
      return null;
    }

    try {
      return JSON.parse(usuario) as AuthUser;
    } catch {
      return null;
    }
  }

  private tokenExpirado(token: string): boolean {
    try {
      const partes = token.split('.');
      if (partes.length !== 3) {
        return true;
      }

      const payloadBase64 = partes[1].replace(/-/g, '+').replace(/_/g, '/');
      const payloadJson = atob(payloadBase64);
      const payload = JSON.parse(payloadJson) as { exp?: number };

      if (typeof payload.exp !== 'number') {
        return false;
      }

      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }
}
