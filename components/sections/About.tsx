import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <SectionHeading eyebrow="Sobre mí" title="Analista con mentalidad de ingeniero de datos" />
      <p className="max-w-3xl leading-relaxed text-slate">
        Soy egresado de Desarrollo de Sistemas Informáticos con experiencia en
        análisis de datos, Business Intelligence y Machine Learning aplicado
        mediante SQL, Python y Power BI. No me quedo en el análisis: construyo
        el pipeline que alimenta el dashboard. He trabajado con arquitecturas
        lakehouse (bronze/silver/gold), orquestación con Apache Airflow y
        transformaciones con dbt, aplicadas a modelos predictivos de fraude,
        riesgo crediticio y fuga de clientes. Estoy certificado en Microsoft
        Azure Data Fundamentals (DP-900) y sigo desarrollando soluciones
        analíticas orientadas a resolver problemas reales de negocio.
      </p>
    </section>
  );
}
