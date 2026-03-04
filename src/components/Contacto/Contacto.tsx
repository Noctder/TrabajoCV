import type { DatosContacto } from '../../types/cv';
import styles from './Contacto.module.scss';

interface ContactoProps {
  datos: DatosContacto;
}

export function Contacto({ datos }: ContactoProps) {
  return (
    <header className={styles.contacto}>
      <h1 className={styles.nombre}>{datos.nombre}</h1>
      <hr className={styles.linea} />
      <p className={styles.titulo}>{datos.titulo}</p>
      <p className={styles.direccion}>{datos.direccion}</p>
      <p className={styles.telefono}>{datos.telefono}</p>
      <p className={styles.email}>{datos.email}</p>
    </header>
  );
}
