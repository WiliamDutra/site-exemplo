"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

interface FormData {
  name: string;
  company: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Formulário enviado:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", company: "", phone: "", message: "" });
    }, 4000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contato" className="py-16 md:py-24 bg-prodan-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Fale com a nossa equipe"
          subtitle="Nossa equipe responde diretamente. Sem robôs, sem formulários intermináveis. Conte o que você precisa."
        />

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-prodan-gray-300/30 p-6 md:p-8 shadow-sm">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle
                    size={48}
                    className="text-prodan-green mb-4"
                  />
                  <h3 className="font-heading font-bold text-xl text-prodan-dark mb-2">
                    Mensagem enviada!
                  </h3>
                  <p className="text-prodan-gray-600">
                    Nossa equipe entrará em contato em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-prodan-dark mb-1.5"
                    >
                      Nome
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome completo"
                      className="w-full px-4 py-3 border border-prodan-gray-300 rounded-lg text-prodan-dark placeholder:text-prodan-gray-600/50 focus:outline-none focus:ring-2 focus:ring-prodan-red/20 focus:border-prodan-red transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-prodan-dark mb-1.5"
                    >
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      placeholder="Nome da sua empresa"
                      className="w-full px-4 py-3 border border-prodan-gray-300 rounded-lg text-prodan-dark placeholder:text-prodan-gray-600/50 focus:outline-none focus:ring-2 focus:ring-prodan-red/20 focus:border-prodan-red transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-prodan-dark mb-1.5"
                    >
                      Telefone
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(00) 00000-0000"
                      className="w-full px-4 py-3 border border-prodan-gray-300 rounded-lg text-prodan-dark placeholder:text-prodan-gray-600/50 focus:outline-none focus:ring-2 focus:ring-prodan-red/20 focus:border-prodan-red transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-prodan-dark mb-1.5"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Como podemos ajudar sua empresa?"
                      className="w-full px-4 py-3 border border-prodan-gray-300 rounded-lg text-prodan-dark placeholder:text-prodan-gray-600/50 focus:outline-none focus:ring-2 focus:ring-prodan-red/20 focus:border-prodan-red transition-all duration-200 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    <Send size={18} className="mr-2" />
                    Enviar mensagem
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-prodan-dark text-lg mb-4">
                Informações de contato
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:+555533321234"
                  className="flex items-center gap-3 text-prodan-gray-600 hover:text-prodan-dark transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-prodan-red/10 flex items-center justify-center shrink-0 group-hover:bg-prodan-red/20 transition-colors duration-200">
                    <Phone size={18} className="text-prodan-red" />
                  </div>
                  <div>
                    <p className="text-xs text-prodan-gray-600">Telefone</p>
                    <p className="font-medium text-prodan-dark text-sm">
                      (55) 3332-1234
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:contato@prodan.com.br"
                  className="flex items-center gap-3 text-prodan-gray-600 hover:text-prodan-dark transition-colors duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-prodan-red/10 flex items-center justify-center shrink-0 group-hover:bg-prodan-red/20 transition-colors duration-200">
                    <Mail size={18} className="text-prodan-red" />
                  </div>
                  <div>
                    <p className="text-xs text-prodan-gray-600">E-mail</p>
                    <p className="font-medium text-prodan-dark text-sm">
                      contato@prodan.com.br
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-prodan-red/10 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-prodan-red" />
                  </div>
                  <div>
                    <p className="text-xs text-prodan-gray-600">Endereço</p>
                    <p className="font-medium text-prodan-dark text-sm">
                      Rua do Comércio, 1200
                    </p>
                    <p className="text-prodan-gray-600 text-sm">
                      Centro — Ijuí, RS
                    </p>
                    <p className="text-prodan-gray-600 text-sm">
                      CEP 98700-000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reinforcement */}
            <div className="bg-white rounded-xl border border-prodan-gray-300/30 p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-prodan-green" />
                <span className="font-heading font-semibold text-prodan-dark text-sm">
                  Atendimento humano
                </span>
              </div>
              <p className="text-prodan-gray-600 text-sm leading-relaxed">
                Ao entrar em contato, você será atendido por um de nossos
                consultores. Sem fila, sem menu eletrônico. Pessoas reais,
                respostas reais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
