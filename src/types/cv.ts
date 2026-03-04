export interface DatosContacto {
  nombre: string;
  titulo: string;
  direccion: string;
  telefono: string;
  email: string;
}

export interface Institucion {
  nombre: string;
  ubicacion: string;
  titulo: string;
  fechaInicio: string;
  fechaFin: string;
  logros: string[];
}

export interface ExperienciaLaboral {
  empresa: string;
  ubicacion: string;
  puesto: string;
  fechaInicio: string;
  fechaFin: string;
  actividades: string[];
  habilidades: string;
}

export interface EnlacesWeb {
  linkedin?: string;
  github?: string;
}

export interface DatosCV {
  contacto: DatosContacto;
  habilidades: string[];
  educacion: Institucion[];
  experiencia: ExperienciaLaboral[];
  enlaces: EnlacesWeb;
}

export const datosCV: DatosCV = {
  contacto: {
    nombre: 'Francisco Javier Zuñiga Milanez',
    titulo: 'Junior Frontend Developer',
    direccion: 'Paseo de los Abedules 77, Villa de Alvarez, 28978',
    telefono: '312-124-5058',
    email: 'pacojavzm@gmail.com',
  },
  habilidades: [
    'HTML',
    'CSS',
    'JavaScript',
    'Typescript',
    'React',
    'Node.js',
    'MySQL',
    'PostgreSQL',
    'C#',
    'Git',
    'Diseñador de Figma',
    'Diseñador de paginas web responsivas',
  ],
  educacion: [
    {
      nombre: 'INSTITUTO TECNOLOGICO DE Colima',
      ubicacion: 'Colima, Colima',
      titulo: 'Ingenieria en Informatica',
      fechaInicio: 'Agosto 2016',
      fechaFin: 'Mayo 2021',
      logros: ['Premio al mejor alumno del semestre'],
    },
  ],
  experiencia: [
    {
      empresa: 'Zona Zero',
      ubicacion: 'Colima, Colima',
      puesto: 'Desarrollador Frontend',
      fechaInicio: 'Enero 2019',
      fechaFin: 'Diciembre 2020',
      actividades: [
        'Desarrollo de paginas web responsivas',
        'Desarrollo de aplicaciones web',
        'Desarrollo de mockups de paginas web',
      ],
      habilidades: 'Desarrollo de sistemas web',
    },
    {
      empresa: 'MSW (Maldonado Software)',
      ubicacion: 'Colima, Colima',
      puesto: 'Desarrollador Full Stack',
      fechaInicio: 'Enero 2022',
      fechaFin: 'Diciembre 2023',
      actividades: [
        'Desarrollo de paginas web responsivas',
      ],
      habilidades: "Desarrollo de sistemas web",
    },
  ],
  enlaces: {
    linkedin: 'www.linkedin.com/in/francisco-javier-zuniga',
    github: 'https://github.com/Noctder',
  },
};
