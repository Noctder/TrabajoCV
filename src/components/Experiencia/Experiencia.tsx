import type { ExperienciaLaboral } from '../../types/cv';
import styles from './Experiencia.module.scss';

interface ExperienciaProps {
  experiencias: ExperienciaLaboral[];
}

export function Experiencia({ experiencias }: ExperienciaProps) {
  return (
    <section className={styles.seccion}>
      <h2 className={styles.titulo}>Experiencia</h2>
      {experiencias.map((exp, i) => (
        <article key={i} className={styles.entrada}>
          <h3 className={styles.nombre}>
            {exp.empresa}, {exp.ubicacion} - {exp.puesto}
          </h3>
          <p className={styles.fechas}>
            {exp.fechaInicio} to {exp.fechaFin}
          </p>
          <ul className={styles.actividades}>
            {exp.actividades.map((act, j) => (
              <li key={j}>{act}</li>
            ))}
          </ul>
          <p className={styles.habilidades}>
            <strong>Habilidades:</strong> {exp.habilidades}
          </p>
        </article>
      ))}
    </section>
  );
}
