import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="topbar">
      <a class="brand" routerLink="/" aria-label="Universidad Horizonte, inicio">
        <span class="brand-mark" aria-hidden="true">H</span>
        <span class="brand-copy"><strong>HORIZONTE</strong><small>UNIVERSIDAD</small></span>
      </a>
      <div class="topbar-right">
        <span class="topbar-note">Un futuro que empieza contigo</span>
        <a class="topbar-cta" routerLink="/admision">Solicita información <span aria-hidden="true">↗</span></a>
      </div>
    </header>

    <div class="site-layout">
      <aside class="sidebar">
        <div class="sidebar-label">EXPLORA HORIZONTE</div>
        <nav class="main-nav" aria-label="Navegación principal">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
            <span class="nav-icon" aria-hidden="true">⌂</span> Inicio
          </a>
          <a routerLink="/programas" routerLinkActive="active">
            <span class="nav-icon" aria-hidden="true">▤</span> Programas
          </a>
          <a routerLink="/campus" routerLinkActive="active">
            <span class="nav-icon" aria-hidden="true">✳</span> Vida universitaria
          </a>
          <a routerLink="/admision" routerLinkActive="active">
            <span class="nav-icon" aria-hidden="true">↗</span> Admisiones
          </a>
        </nav>

        <div class="sidebar-divider"></div>
        <div class="sidebar-label">ENCUÉNTRANOS</div>
        <div class="contact-card">
          <span class="contact-dot"></span>
          <div><strong>Campus central</strong><small>Av. de la Innovación 1200<br>Ciudad Universitaria</small></div>
        </div>
        <div class="sidebar-bottom">
          <span class="open-indicator"></span>
          <span>Admisiones abiertas</span>
          <a routerLink="/admision" aria-label="Más información sobre admisiones">→</a>
        </div>
      </aside>

      <main class="page-content">
        <router-outlet></router-outlet>
        <footer class="site-footer">
          <span>© 2026 Universidad Horizonte</span>
          <span>Aprende a transformar.</span>
          <a href="mailto:hola@universidadhorizonte.edu">hola&#64;universidadhorizonte.edu</a>
        </footer>
      </main>
    </div>
  `
})
export class AppComponent {}
