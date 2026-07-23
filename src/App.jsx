import './App.css'
import Card from './components/Card.jsx'
import Section from './components/Section.jsx'
import { cursos } from './API/cursos.js'

function App() {
  console.log("Executando a partir da lógica do componente.")

  function btnComprar(curso) {
    confirm(`Deseja comprar o curso de ${curso}?`)
  }

  return (
    <>
      <Section titulo="Cursos de duração">
        {cursos.map((curso) => (
          <Card
            titulo={curso.curso}
            desc="Comprar"
            onclick={() => btnComprar(curso.curso)}
            professor={curso.professor || undefined} />
        ))}

      </Section>
      <Section titulo="Cursos de curta duração" titleAlign="left">

      </Section>
    </>
  )
}

export default App
