import '../App.css'
import Depoimentos from '../components/Depoimentos'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Hero from '../components/Hero'
import News from '../components/News'
import Vagas from '../components/Vagas'



function Home() {

  return (
    <div>
      <Header />
      


      <Hero
        title="As melhores vagas na área da saúde"
        subtitle="Encontre oportunidades reais em instituições selecionadas. Sem cadastro, sem barreiras."
      >
      </Hero>
 
      <div className="conteudo">
        <Vagas />
      </div>

      <Hero
        title="Vagas novas todos os dias"
        subtitle="cadastre-se para receber notificações no seu e-mail."
      >
        <News />
      </Hero>

      
      <Footer />

    </div >
  )
}

export default Home;
