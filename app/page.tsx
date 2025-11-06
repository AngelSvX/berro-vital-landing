"use client";

import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabaseClient";
import { Heart, Leaf, Users, Zap } from "lucide-react"
import React, { ReactElement, useState } from "react"

export default function Home() {

  const [name, setName] = useState<string>("")
  const [lastName, setLastName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [message, setMessage] = useState<string>("")
  const [enviado, setEnviado] = useState<boolean>(false)


  const handleSubmit = async () => {
    const { data, error } = await supabase
      .from("contacts")
      .insert([{ nombres: name, apellidos: lastName, email: email, message: message }])

    if (error) {
      alert("Error al enviar el mensaje: " + error.message)
    } else {
      clearData()
      setEnviado(true)
    }

  }

  const clearData = () => {
    setName("")
    setLastName("")
    setEmail("")
    setMessage("")
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Berro Vital</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#beneficios" className="text-foreground hover:text-primary transition">
              Beneficios
            </a>
            <a href="#producto" className="text-foreground hover:text-primary transition">
              Producto
            </a>
            <a href="#contacto" className="text-foreground hover:text-primary transition">
              Contacto
            </a>
          </div>
          <Button className="bg-primary hover:bg-primary/90">Comprar Ahora</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-accent/20 rounded-full">
                <span className="text-sm font-semibold text-primary">Nutrición Natural para Niños</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Combate la Anemia con <span className="text-primary">Berro Vital</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Leche de almendras enriquecida con berro. Diseñada especialmente para niños de 0-9 años en zonas rurales
                del Perú. Nutrición completa, sabor delicioso, accesible para todos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Conocer Más
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  Ver Testimonios
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <img
                src="/leche-de-almendras-con-berro-en-vaso-transparente.jpg"
                alt="Berro Vital - Leche de almendras con berro"
                className="relative w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios Section */}
      <section id="beneficios" className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Beneficios Comprobados</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Berro Vital combina ingredientes naturales para proporcionar la nutrición que los niños necesitan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: "Combate la Anemia",
                description: "Rico en hierro y vitaminas esenciales para aumentar hemoglobina",
              },
              {
                icon: Zap,
                title: "Energía Natural",
                description: "Proporciona energía sostenida para el desarrollo y actividades diarias",
              },
              {
                icon: Leaf,
                title: "100% Natural",
                description: "Sin aditivos artificiales, solo ingredientes puros y orgánicos",
              },
              {
                icon: Users,
                title: "Para Toda la Familia",
                description: "Beneficioso para niños y adultos de cualquier edad",
              },
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Producto Section */}
      <section id="producto" className="py-20 md:py-32 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 md:h-full order-2 md:order-1">
              <img
                src="/botella-de-berro-vital-leche-de-almendras-con-berr.jpg"
                alt="Botella de Berro Vital"
                className="w-full h-full object-cover rounded-3xl shadow-2xl"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Nutrición Completa en Cada Sorbo
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Berro Vital es una bebida nutritiva que combina la suavidad de la leche de almendras con los beneficios
                del berro, una planta rica en hierro, calcio y vitaminas.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Alto en Hierro</h4>
                    <p className="text-muted-foreground text-sm">Combate la anemia de forma natural</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Calcio Biodisponible</h4>
                    <p className="text-muted-foreground text-sm">Fortalece huesos y dientes en desarrollo</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 bg-primary rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Vitaminas Esenciales</h4>
                    <p className="text-muted-foreground text-sm">
                      Apoya el sistema inmunológico y desarrollo cognitivo
                    </p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground mt-6">
                Comprar Berro Vital
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Zonas de Impacto */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Llegando a Comunidades Rurales
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nuestro compromiso es llevar nutrición de calidad a las zonas más necesitadas del Perú
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { region: "Huancavelica", description: "Nutrición para familias de la sierra central" },
              { region: "Ayacucho", description: "Combatiendo la anemia en comunidades andinas" },
              { region: "Puno", description: "Salud integral para niños de altura" },
            ].map((zone, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 text-center"
              >
                <h3 className="text-2xl font-bold text-primary mb-2">{zone.region}</h3>
                <p className="text-muted-foreground">{zone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacto" className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">
            Contáctanos
          </h2>
          <p className="text-lg mb-10 opacity-90 max-w-2xl mx-auto">
            ¿Tienes preguntas o deseas más información sobre Berro Vital?
            Envíanos un mensaje y te responderemos lo antes posible.
          </p>

          {/* Formulario de contacto */}
          <form className="space-y-6 text-left bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-2xl shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium mb-2">
                  Nombres
                </label>
                <input
                  type="text"
                  id="nombre"
                  placeholder="Ingresa tus nombres"
                  value={name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                  className="w-full rounded-lg border border-primary-foreground/30 bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/70"
                />
              </div>

              <div>
                <label htmlFor="apellido" className="block text-sm font-medium mb-2">
                  Apellidos
                </label>
                <input
                  type="text"
                  id="apellido"
                  placeholder="Ingresa tus apellidos"
                  value={lastName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
                  className="w-full rounded-lg border border-primary-foreground/30 bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/70"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-primary-foreground/30 bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/70"
              />
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm font-medium mb-2">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                rows={4}
                placeholder="Escribe tu mensaje aquí..."
                value={message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-primary-foreground/30 bg-transparent px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/70 resize-none"
              />
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                className="px-8 py-3 bg-primary-foreground text-primary font-medium rounded-xl hover:bg-primary-foreground/90 transition-colors duration-200"
                onClick={() => {
                  handleSubmit()
                }}
              >
                Enviar Mensaje
              </button>
            </div>
            {enviado && <p className="text-green-500">¡Mensaje enviado!</p>}
          </form>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">Berro Vital</span>
              </div>
              <p className="text-sm text-muted-foreground">Nutrición natural para niños del Perú</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Beneficios
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Ingredientes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Presentaciones
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Misión
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2025 Berro Vital. Todos los derechos reservados. Hecho con ❤️ para la salud de los niños peruanos.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
