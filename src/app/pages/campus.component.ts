import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="page-heading campus-heading">
      <div class="eyebrow"><span class="eyebrow-line"></span> MÁS QUE UN CAMPUS</div>
      <div class="heading-row">
        <div><h1>Aquí pasan <em>cosas.</em></h1><p>Un vistazo a la gente, las ideas y los lugares que hacen de Horizonte algo único.</p></div>
        <span class="heading-index">02 — 03</span>
      </div>
    </section>

    <section class="campus-feature">
      <div class="video-frame">
        <iframe src="https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0" title="Conoce la vida universitaria y las actividades del campus" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
      <div class="feature-caption"><div><span class="caption-kicker">UN DÍA EN HORIZONTE</span><h2>La vida también<br>es parte del <em>plan.</em></h2></div><p>Laboratorios abiertos, talleres compartidos, sobremesas largas y proyectos que conectan lo que aprendes con el mundo real.</p></div>
    </section>

    <section class="campus-gallery">
      <div class="section-topline"><span>UN LUGAR PARA ENCONTRARTE</span><span>01 — 03</span></div>
      <div class="gallery-grid">
        <article class="gallery-card gallery-card-large"><img src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85" alt="Arquitectura y espacios de un campus universitario"><div class="gallery-overlay"><span>01 / ESPACIOS</span><strong>Ideas en cada rincón.</strong></div></article>
        <article class="gallery-card gallery-card-small"><img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=85" alt="Estudiantes compartiendo y colaborando en el campus"><div class="gallery-overlay"><span>02 / COMUNIDAD</span><strong>Crecer en compañía.</strong></div></article>
        <article class="gallery-card gallery-card-wide"><img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=85" alt="Grupo universitario participando en una actividad conjunta"><div class="gallery-overlay"><span>03 / VIDA UNIVERSITARIA</span><strong>Lo mejor sucede en equipo.</strong></div></article>
      </div>
    </section>
  `
})
export class CampusComponent {}
