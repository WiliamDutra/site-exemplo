import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #1A1A1A 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-xl">
            <Badge variant="red" className="mb-6">
              Desde 1986 ao seu lado
            </Badge>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-prodan-dark leading-[1.1] tracking-tight">
              Software com história.
              <br />
              <span className="text-prodan-red">
                Atendimento com nome
              </span>{" "}
              e sobrenome.
            </h1>

            <p className="mt-6 text-lg text-prodan-gray-600 leading-relaxed">
              Há mais de 38 anos, a Prodan desenvolve soluções em gestão
              empresarial para o agronegócio e o comércio. Mais de 300 empresas
              confiam no nosso trabalho — e no nosso time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" href="#solucoes">
                Conheça nossas soluções
              </Button>
              <Button variant="outline" size="lg" href="#contato">
                Fale com nossa equipe
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex items-center gap-8 text-sm text-prodan-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-prodan-green" />
                <span>+300 clientes ativos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-prodan-green" />
                <span>Múltiplos estados</span>
              </div>
            </div>
          </div>

          {/* Visual element */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Decorative background shapes */}
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-prodan-red/5 rounded-3xl rotate-3" />
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-prodan-green/5 rounded-3xl -rotate-3" />

              {/* Main visual card */}
              <div className="relative bg-white rounded-2xl shadow-xl border border-prodan-gray-300/30 p-8 w-[420px]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-prodan-red rounded-xl flex items-center justify-center">
                    <span className="text-white font-heading font-bold text-2xl">
                      P
                    </span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-prodan-dark">
                      Prodan Software
                    </p>
                    <p className="text-sm text-prodan-gray-600">
                      Ijuí, RS — Desde 1986
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-prodan-gray-100">
                    <span className="text-sm text-prodan-gray-600">
                      Anos de mercado
                    </span>
                    <span className="font-heading font-bold text-prodan-dark text-lg">
                      +38
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-prodan-gray-100">
                    <span className="text-sm text-prodan-gray-600">
                      Clientes ativos
                    </span>
                    <span className="font-heading font-bold text-prodan-dark text-lg">
                      +300
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-sm text-prodan-gray-600">
                      Estados atendidos
                    </span>
                    <span className="font-heading font-bold text-prodan-green text-lg">
                      Diversos
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-prodan-gray-100">
                  <p className="text-xs text-prodan-gray-600 text-center">
                    Atendimento humano e próximo, sempre.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
