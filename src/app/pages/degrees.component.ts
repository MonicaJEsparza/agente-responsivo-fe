import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-heading">
      <div class="eyebrow"><span class="eyebrow-line"></span> APRENDE HACIENDO</div>
      <div class="heading-row">
        <div><h1>Encuentra tu <em>norte.</em></h1><p>Programas pensados para lo que viene. Y para todo lo que puedes hacer con ello.</p></div>
        <span class="heading-index">01 — 03</span>
      </div>
    </section>

    <section class="programs-layout">
      <div class="programs-main">
        <div class="section-topline"><span>PROGRAMAS DE LICENCIATURA</span><span>07 PROGRAMAS</span></div>
        <div class="program-table-wrap">
          <table class="program-table">
            <thead><tr><th>ÁREA ACADÉMICA</th><th>PROGRAMA</th><th>DURACIÓN</th><th>MODALIDAD</th></tr></thead>
            <tbody>
              <tr><td><span class="area-chip area-design">01</span> Diseño e innovación</td><td>Diseño estratégico</td><td>8 semestres</td><td><span class="mode-dot"></span> Presencial</td></tr>
              <tr><td><span class="area-chip area-tech">02</span> Tecnología</td><td>Ciencia de datos</td><td>8 semestres</td><td><span class="mode-dot"></span> Presencial</td></tr>
              <tr><td><span class="area-chip area-business">03</span> Negocios</td><td>Innovación y negocios</td><td>8 semestres</td><td><span class="mode-dot"></span> Híbrida</td></tr>
              <tr><td><span class="area-chip area-social">04</span> Ciencias sociales</td><td>Psicología aplicada</td><td>9 semestres</td><td><span class="mode-dot"></span> Presencial</td></tr>
              <tr><td><span class="area-chip area-design">05</span> Diseño e innovación</td><td>Arquitectura sostenible</td><td>10 semestres</td><td><span class="mode-dot"></span> Presencial</td></tr>
              <tr><td><span class="area-chip area-tech">06</span> Tecnología</td><td>Ingeniería ambiental</td><td>9 semestres</td><td><span class="mode-dot"></span> Híbrida</td></tr>
              <tr><td><span class="area-chip area-business">07</span> Negocios</td><td>Economía circular</td><td>8 semestres</td><td><span class="mode-dot"></span> Presencial</td></tr>
            </tbody>
          </table>
        </div>
        <div class="table-footnote"><span>¿Buscas un programa específico?</span><a href="mailto:hola@universidadhorizonte.edu">Conversemos →</a></div>
      </div>
      <aside class="program-callout">
        <div class="callout-tag">TU SIGUIENTE PASO</div>
        <div class="callout-symbol">✳</div>
        <h2>No tienes que<br>tenerlo todo<br><em>resuelto.</em></h2>
        <p>Solo necesitas empezar. Nuestro equipo te acompaña a encontrar el programa que conecta con tu forma de ver el mundo.</p>
        <a class="button button-light" routerLink="/admision">Habla con admisiones <span>↗</span></a>
        <div class="callout-foot">CICLO OTOÑO 2026 <span>·</span> INSCRIPCIONES ABIERTAS</div>
      </aside>
    </section>
  `
})
export class DegreesComponent {}
