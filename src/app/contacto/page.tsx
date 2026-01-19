import React from "react";
import { Navbar } from "@/components/ui/navbar";
import { IconMail, IconPhone, IconMapPin, IconBrandWhatsapp } from "@tabler/icons-react";

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-20">
      <Navbar />

      <div className="bg-slate-900 pt-32 pb-20 px-6 text-center">
         <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Contáctanos</h1>
         <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Estamos listos para ayudarte a encontrar la propiedad de tus sueños o gestionar tu inversión inmobiliaria en Ecuador.
         </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 components-center">
                
                {/* Info de contacto */}
                <div className="space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">Información</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-green-100 p-3 rounded-full text-green-600">
                                    <IconMapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">Oficina Principal</h3>
                                    <p className="text-slate-600">Av. Amazonas y Naciones Unidas, Quito - Ecuador</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <IconPhone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">Teléfono</h3>
                                    <p className="text-slate-600">+593 99 999 9999</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                                <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                                    <IconMail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">Correo Electrónico</h3>
                                    <p className="text-slate-600">contacto@businessit.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-slate-100">
                        <h3 className="font-bold text-slate-800 mb-4">Síguenos</h3>
                        {/* Placeholder sociales */}
                        <div className="flex gap-4">
                            <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-green-600 hover:text-white transition-all">
                                <IconBrandWhatsapp className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Formulario (Dummy) */}
                <div className="bg-slate-50 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Envíanos un mensaje</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Nombre Completo</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition" placeholder="Tu nombre" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Correo Electrónico</label>
                            <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition" placeholder="tucorreo@ejemplo.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Mensaje</label>
                            <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition h-32 resize-none" placeholder="¿En qué podemos ayudarte?"></textarea>
                        </div>
                        <button type="button" className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition shadow-lg">
                            Enviar Mensaje
                        </button>
                    </form>
                </div>

            </div>
        </div>
      </div>
    </main>
  );
}
