import type { EnlacesWeb } from '../../types/cv';
import styles from './Enlaces.module.scss';

interface EnlacesProps {
  enlaces: EnlacesWeb;
}

export function Enlaces({ enlaces }: EnlacesProps) {
  return (
    <section className={styles.seccion}>
      <h2 className={styles.titulo}>En la web</h2>
      <p className={styles.texto}>
        {enlaces.linkedin && (
          <>
            <a href={enlaces.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            {enlaces.github && ', '}
          </>
        )}
        {enlaces.github && (
          <a href={enlaces.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {!enlaces.linkedin && !enlaces.github && 'Añade tus enlaces de LinkedIn y GitHub'}
      </p>
    </section>
  );
}
