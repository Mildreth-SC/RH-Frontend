import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Empleado } from '../../empleado';
import { EmpleadoService } from '../empleado.service';

@Component({
  selector: 'app-agregar',
  imports: [FormsModule, RouterModule],
  templateUrl: './agregar.html'
})
export class AgregarComponent {
  private empleadoService = inject(EmpleadoService);
  private router = inject(Router);

  // Modelo del formulario (template-driven)
  empleado: Empleado = {
    idEmpleado: 0,
    nombre: '',
    departamento: '',
    sueldo: 0
  };

  guardando = false;
  error = '';

  onSubmit() {
    if (this.guardando) return;
    this.guardando = true;
    this.error = '';

    // Regla: quitar idEmpleado antes de enviar
    const { idEmpleado, ...payload } = this.empleado;

    this.empleadoService.agregarEmpleado(payload as Empleado).subscribe({
      next: () => this.router.navigate(['/empleados']),
      error: (e) => {
        console.error('Error completo:', e);
        if (e.status === 0) {
          this.error = 'No se puede conectar al backend. Verifica que esté corriendo en http://localhost:5050';
        } else if (e.status === 404) {
          this.error = `Error 404: La URL ${e.url} no existe en el backend`;
        } else if (e.status === 500) {
          this.error = `Error del servidor: ${e.error?.message || e.message}`;
        } else {
          this.error = `Error ${e.status}: ${e.error?.message || e.message || 'Verifica el backend'}`;
        }
        this.guardando = false;
      }
    });
  }
}
