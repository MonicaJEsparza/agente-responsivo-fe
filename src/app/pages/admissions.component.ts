import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-heading admissions-heading">
      <div class="eyebrow"><span class="eyebrow-line"></span> CADA CAMINO EMPIEZA EN ALGÚN LUGAR</div>
      <div class="heading-row">
        <div><h1>Hagamos que <em>pase.</em></h1><p>Déjanos tus datos. Nuestro equipo de admisiones te ayudará a dar el siguiente paso.</p></div>
        <span class="heading-index">03 — 03</span>
      </div>
    </section>

    <section class="admissions-layout">
      <div class="admissions-form-card">
        <div class="form-intro"><span class="form-step">01 <span>/ 02</span></span><div><h2>Empecemos por conocerte.</h2><p>Completa el formulario y nos pondremos en contacto contigo.</p></div></div>
        @if (submitted) {
          <div class="success-message" role="status"><span>✳</span><div><strong>¡Gracias por escribirnos!</strong><p>Recibimos tu solicitud. El equipo de admisiones se pondrá en contacto contigo pronto.</p></div></div>
          <button type="button" class="text-link reset-link" (click)="submitted = false">Enviar otra solicitud →</button>
        } @else {
          <form [formGroup]="admissionsForm" (ngSubmit)="onSubmit()" novalidate>
            <div class="form-grid">
              <label class="form-field"><span>Nombre</span><input type="text" formControlName="firstName" placeholder="Tu nombre"><small [class.visible]="isInvalid('firstName')">Escribe tu nombre.</small></label>
              <label class="form-field"><span>Apellido</span><input type="text" formControlName="lastName" placeholder="Tu apellido"><small [class.visible]="isInvalid('lastName')">Escribe tu apellido.</small></label>
              <label class="form-field"><span>Correo electrónico</span><input type="email" formControlName="email" placeholder="nombre&#64;correo.com"><small [class.visible]="isInvalid('email')">Ingresa un correo válido.</small></label>
              <label class="form-field"><span>Teléfono</span><input type="tel" formControlName="phone" placeholder="+52 55 1234 5678"><small [class.visible]="isInvalid('phone')">Ingresa tu teléfono.</small></label>
              <label class="form-field form-field-wide"><span>Programa de interés</span><select formControlName="program"><option value="" disabled>Elige un área o programa</option><option>Diseño e innovación</option><option>Tecnología</option><option>Negocios</option><option>Ciencias sociales</option><option>Aún estoy explorando</option></select><small [class.visible]="isInvalid('program')">Selecciona una opción.</small></label>
            </div>
            <label class="consent"><input type="checkbox" formControlName="consent"><span>Autorizo a Universidad Horizonte a contactarme acerca de sus programas académicos.</span></label>
            <button type="submit" class="button button-dark submit-button">Enviar solicitud <span>↗</span></button>
            <p class="form-privacy">Tus datos se usan únicamente para atender tu solicitud.</p>
          </form>
        }
      </div>
      <aside class="admissions-aside">
        <div class="aside-photo"><img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85" alt="Estudiantes celebrando su graduación universitaria"><span>TU FUTURO TIENE LUGAR AQUÍ</span></div>
        <div class="aside-note"><span class="note-icon">✳</span><div><strong>¿Prefieres hablar?</strong><small>Estamos para resolver tus dudas.</small><a href="mailto:hola@universidadhorizonte.edu">hola&#64;universidadhorizonte.edu →</a></div></div>
      </aside>
    </section>
  `
})
export class AdmissionsComponent {
  private readonly formBuilder = inject(FormBuilder);
  protected submitted = false;
  protected readonly admissionsForm = this.formBuilder.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    program: ['', Validators.required],
    consent: [false, Validators.requiredTrue]
  });

  protected isInvalid(controlName: string): boolean {
    const control = this.admissionsForm.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched || this.submitted);
  }

  protected onSubmit(): void {
    if (this.admissionsForm.invalid) {
      this.admissionsForm.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }
}
