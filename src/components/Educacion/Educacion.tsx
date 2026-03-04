import type { Institucion } from '../../types/cv';
import styles from './Educacion.module.scss';

interface EducacionProps {
  instituciones: Institucion[];
}

export function Educacion({ instituciones }: EducacionProps) {
  return (
    <section className={styles.seccion}>
      <h2 className={styles.titulo}>Educación</h2>
      {instituciones.map((inst, i) => (
        <article key={i} className={styles.entrada}>
          <h3 className={styles.nombre}>
            {inst.nombre}, {inst.ubicacion} - {inst.titulo}
          </h3>
          <p className={styles.fechas}>
            {inst.fechaInicio} to {inst.fechaFin}
          </p>
          <ul className={styles.logros}>
            {inst.logros.map((logro, j) => (
              <li key={j}>{logro}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
