import Container from '../components/container.jsx'
 import SecaoTexto from '../components/SecaoTexto.jsx'
 import Botao from '../components/botao.jsx'

 function Produtos() {
 return (
 <Container>
 <SecaoTexto
 titulo="Produtos"
 texto="A página de produtos apresenta uma chamada simples e reaproveita o componente Botao
para manter consistência visual."
 />
 <Botao texto="Ver detalhes" />
 </Container>
 )
 }

 export default Produtos