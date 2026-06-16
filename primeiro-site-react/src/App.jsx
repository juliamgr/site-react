import { useState } from 'react'
 import Header from './components/header.jsx'
 import Footer from './components/footer.jsx'
 import Home from './pages/home.jsx'
 import Empresa from './pages/empresa.jsx'
 import Produtos from './pages/produtos.jsx'
 import Contato from './pages/contato.jsx'
 import './App.css'

 function App() {
 // Estado que controla qual página aparece no conteúdo principal.
 const [paginaAtiva, setPaginaAtiva] = useState('Home')

 // Esta função escolhe a página com base no valor de paginaAtiva.
 function renderizarPagina() {
 if (paginaAtiva === 'Empresa') return <Empresa />
 if (paginaAtiva === 'Produtos') return <Produtos />
 if (paginaAtiva === 'Contato') return <Contato />

 // Home é o retorno padrão para manter o projeto previsível.
 return <Home />
 }

 return (
 <>
 <Header paginaAtiva={paginaAtiva} aoMudarPagina={setPaginaAtiva} />
 <main className="conteudo-principal">
 {renderizarPagina()}
 </main>

 <Footer />
 </>
 )
 }

 export default App