import { Contacto } from './components/Contacto/Contacto';
import { Educacion } from './components/Educacion/Educacion';
import { Experiencia } from './components/Experiencia/Experiencia';
import { Skills } from './components/Skills/Skills';
import { Enlaces } from './components/Enlaces/Enlaces';
import { datosCV } from './types/cv';
import './App.scss';

function App() {
  return (
    <div className="app">
      <main className="cv">
        <Contacto datos={datosCV.contacto} />
        <Skills habilidades={datosCV.habilidades} />
        <Educacion instituciones={datosCV.educacion} />
        <Experiencia experiencias={datosCV.experiencia} />
        <Enlaces enlaces={datosCV.enlaces} />
      </main>
    </div>
  );
}

export default App;
