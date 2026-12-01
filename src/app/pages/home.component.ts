import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-image" role="img" aria-label="Estudiantes caminando por el campus universitario"></div>
      <div class="hero-shade"></div>
      <div class="hero-content">
        <div class="eyebrow eyebrow-light"><span class="eyebrow-line"></span> TU HISTORIA, TU HORIZONTE</div>
        <h1>El futuro no se<br>espera. <em>Se crea.</em></h1>
        <p>Un lugar para hacer las preguntas correctas,<br>encontrar tu camino y cambiarlo todo.</p>
        <a class="button button-light" routerLink="/programas">Descubre tu programa <span>↗</span></a>
      </div>
      <div class="hero-caption"><span class="caption-dot"></span> CAMPUS CENTRAL <span class="caption-divider">/</span> 19°25' N, 99°08' O</div>
      <div class="hero-pagination"><span class="page-current">01</span><span class="page-rule"></span><span>03</span></div>
    </section>

    <section class="welcome-section">
      <div class="welcome-copy">
        <div class="eyebrow"><span class="eyebrow-line"></span> UNA UNIVERSIDAD DISTINTA</div>
        <h2>Tu curiosidad<br>merece <em>espacio.</em></h2>
        <p>Creemos que aprender va mucho más allá del aula. Aquí vas a encontrar las herramientas, la comunidad y la libertad para construir una vida con propósito.</p>
        <a class="text-link" routerLink="/campus">Conoce nuestra comunidad <span>→</span></a>
      </div>
      <div class="stat-grid" aria-label="Universidad Horizonte en cifras">
        <article class="stat-card stat-card-dark"><span class="stat-number">28</span><span class="stat-label">PROGRAMAS<br>ACADÉMICOS</span><span class="stat-icon">↗</span></article>
        <article class="stat-card stat-card-sage"><span class="stat-number">94<span class="stat-unit">%</span></span><span class="stat-label">DE EGRESADOS<br>EMPLEADOS</span><span class="stat-icon">✳</span></article>
        <article class="stat-card stat-card-cream"><span class="stat-number">12<span class="stat-unit">:1</span></span><span class="stat-label">ESTUDIANTES POR<br>PROFESOR</span><span class="stat-icon">◎</span></article>
        <article class="stat-card stat-card-terracotta"><span class="stat-number">40<span class="stat-unit">+</span></span><span class="stat-label">PAÍSES EN NUESTRA<br>COMUNIDAD</span><span class="stat-icon">⌁</span></article>
      </div>
    </section>

    <section class="home-bottom">
      <div class="bottom-note"><span class="note-icon">✳</span><div><strong>Una educación que te mueve.</strong><small>Ideas grandes. Impacto real. Desde el primer día.</small></div></div>
      <a class="button button-dark" routerLink="/admision">Empieza tu camino <span>↗</span></a>
    </section>
  `
})
export class HomeComponent {}
