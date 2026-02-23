import './App.css';
import {Footer} from './components/Footer/Footer'
import {Header} from './components/Header/Header'
import {Layout} from './components/Layout/Layout'
import {Nav} from './components/Nav/Nav'
import {Sidebar} from './components/Sidebar/Sidebar'
import {Main} from './components/Main/Main'

      const navItems = [
        { label: "Домой", href: "#" },
        { label: "Компоненты", href: "#components" },
        { label: "Контакты", href: "#contacts" }
      ];

            const sidebarLinks = [
        { label: "Документация", href: "#docs" },
        { label: "Быстрый старт", href: "#start" },
        { label: "О проекте", href: "#about" }
      ];

function App() {
  return (
    <div className="App">
 <Header version="v1.0" subtitle="Макет страницы на React (JSX)" />
          <Nav items={navItems} />
          <div className="layout">
            <Layout/>
            <Main/>
            <Sidebar sections={sidebarLinks} />
          </div>
          <Footer />
    </div>
  );
}



export default App;
