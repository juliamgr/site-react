import Container from '../components/container.jsx'
 import Hero from '../components/hero.jsx'
 import SecaoTexto from '../components/SecaoTexto.jsx'
 import Galeria from '../components/galeria.jsx'

 function Home() {
 return (
 <Container>
 <Hero />
 <SecaoTexto
 titulo="Aprendizado por construção"
 texto="Nesta página, os componentes são combinados para formar uma tela completa. A Home usa
 Hero, seção de texto e galeria para demonstrar composição em React."
 />
 <Galeria />
 </Container>
 )
 }

 export default Home