import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  correo = signal('');
  contrasena = signal('');
  error = signal('');

  ingresar(): void {
    this.error.set('');
    this.auth.ingresar(this.correo(), this.contrasena()).subscribe({
      next: () => this.router.navigateByUrl(this.ruta.snapshot.queryParamMap.get('returnUrl') ?? '/mascotas'),
      error: (e: HttpErrorResponse) => this.error.set(e.error?.mensaje ?? 'No pudimos conectar con el servidor. Intenta más tarde.'),
    });
  }
}