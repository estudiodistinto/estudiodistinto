import { redirect } from 'next/navigation';

// La vista de prueba ya es la sección Proyectos.
export default function ProyectosPrueba() {
  redirect('/proyectos');
}
