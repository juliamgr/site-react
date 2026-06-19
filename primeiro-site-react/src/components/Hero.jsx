import Botao from './botao.jsx'

 function Hero() {
 // Hero é a primeira área visual da Home e apresenta a ideia do projeto.
 return (
 <section className="hero">
    <div className="hero-conteudo">
        <span className="etiqueta">Projeto Xulheta</span>
        <h1>hamburguer</h1>
        <p>hamburguer</p>
        <Botao texto="Começar agora" />
    </div>

    <div className="painel-projeto" aria-label="Resumo do projeto">
        <strong>Componentes do site</strong>
        <span>oi</span>
        <span>Hero</span>
        <span>Galeria</span>
        <span>Footer</span>
    </div>
 </section>
 )
 }

 export default Hero