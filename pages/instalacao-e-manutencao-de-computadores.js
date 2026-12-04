import Head from "next/head";
import Link from "next/link";
import { Footer, Header } from "../components/StudyUI";

const title = "Instalação e Manutenção de computadores";
const simulatorUrl = "/simuladores/simulador3d.html";
const diagramUrl = "/simuladores/diagrama_de_interdependencia.html";
const thermoLabTitle = "ThermoLab — Energia e refrigeração";
const thermoLabUrl = "/simuladores/thermolab/index.html";

export default function ComputerMaintenancePage() {
  return (
    <>
      <Head>
        <title>{title} — Conexões</title>
      </Head>
      <Header />
      <main className="detail-main">
        <Link href="/" className="back-link">
          ← Todas as conexões
        </Link>
        <section className="detail-hero">
          <div>
            <h1>{title}</h1>
            <p>
              Pratique montagem de computadores, configuração de BIOS/UEFI,
              instalação de sistemas operacionais e diagnóstico de falhas.
            </p>
            <Link href={simulatorUrl}>
              Abrir simulador 3D em página inteira
            </Link>
            <a className="computer-jump" href="#diagrama-de-interdependencia">
              Ir para o diagrama de interdependência
            </a>
            <a className="computer-jump" href="#thermolab">
              Ir para o ThermoLab
            </a>
          </div>
        </section>
        <iframe
          className="computer-embed"
          src={simulatorUrl}
          title="Simulador 3D de instalação e manutenção de computadores"
          allowFullScreen
        />
        <section
          className="computer-resource"
          aria-labelledby="diagrama-de-interdependencia"
        >
          <h2 id="diagrama-de-interdependencia">
            Diagrama de interdependência
          </h2>
          <p>Explore como CPU, RAM, SSD e sistema operacional interagem.</p>
          <Link href={diagramUrl}>Abrir diagrama em página inteira</Link>
          <iframe
            className="computer-embed"
            src={diagramUrl}
            title="Diagrama de interdependência entre CPU, RAM, SSD e sistema operacional"
            loading="lazy"
          />
        </section>
        <section className="computer-resource" aria-labelledby="thermolab">
          <h2 id="thermolab">{thermoLabTitle}</h2>
          <p>
            Explore os componentes de refrigeração e simule o consumo de energia
            e a temperatura da CPU.
          </p>
          <Link href={thermoLabUrl}>Abrir ThermoLab em página inteira</Link>
          <iframe
            className="computer-embed"
            src={thermoLabUrl}
            title={thermoLabTitle}
            loading="lazy"
            allowFullScreen
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
