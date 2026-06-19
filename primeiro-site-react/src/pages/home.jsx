import Container from '../components/container.jsx'
import Hero from '../components/Hero.jsx'
import SecaoTexto from '../components/SecaoTexto.jsx'
import Galeria from '../components/galeria.jsx'

 function Home() {
 return (
 <Container>
 <Hero />
 <SecaoTexto
        titulo="uhuhde"
        texto="Nesta página, os componentes são combinados para formar uma tela completa. A Home usa
        Hero, seção de texto e galeria para demonstrar composição em React."
        />
 <Galeria />
 </Container>
 )
 }

 export default Home