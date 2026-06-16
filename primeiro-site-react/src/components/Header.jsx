import Logo from './Logo.jsx'
 import Menu from './menu.jsx'

 function Header({ paginaAtiva, aoMudarPagina }) {
 // Header combina Logo e Menu para formar o topo fixo do layout.
 return (
 <header className="header">
 <Logo />
 <Menu paginaAtiva={paginaAtiva} aoMudarPagina={aoMudarPagina} />
 </header>
 )
 }

 export default Header