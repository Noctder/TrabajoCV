import styles from './Skills.module.scss';

interface SkillsProps {
  habilidades: string[];
}

export function Skills({ habilidades }: SkillsProps) {
  return (
    <section className={styles.seccion}>
      <h2 className={styles.titulo}>Habilidades</h2>
      <p className={styles.lista}>{habilidades.join(', ')}</p>
    </section>
  );
}
