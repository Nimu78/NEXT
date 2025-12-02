import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Cpu, FlaskConical, Users, Microscope, CircuitBoard, Settings2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// Assets
import heroBg from "@assets/generated_images/abstract_medical_engineering_hero_background_with_precision_components.png";
import techImg from "@assets/generated_images/automated_medical_device_assembly_line_close_up.png";
import labImg from "@assets/generated_images/modern_engineering_laboratory_with_prototyping_equipment.png";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemFade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-foreground font-sans selection:bg-primary selection:text-white">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full overflow-hidden flex items-center">
        {/* Background Asset - Simulating Video with Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Engineering Background" 
            className="w-full h-full object-cover opacity-90 scale-105 animate-pulse-slow" // subtle movement
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/50 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
        </div>

        <div className="container relative z-20 mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-black text-white px-3 py-1 text-xs font-bold tracking-widest uppercase">New Business Unit</span>
              <div className="h-px w-12 bg-primary"></div>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] tracking-tight mb-8 text-black">
              Diamo forma <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black/60">all’ingegneria</span> <br />
              <span className="italic font-serif font-light">che verrà.</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed mb-8 max-w-2xl">
              <span className="font-semibold text-primary">NEXT</span> è la nuova business unit di Prometheus dedicata all’automazione per dispositivi medici. 
              Progettiamo, costruiamo e testiamo soluzioni meccatroniche di nuova generazione.
            </p>

            <p className="text-base md:text-lg text-gray-500 mb-10 max-w-xl border-l-2 border-primary pl-4">
              Qui l’ingegneria non è teoria: è un banco di lavoro, un prototipo, un meccanismo che prende vita. 
              Cerchiamo persone con visione, talento e voglia di crescere.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white rounded-none px-8 h-14 text-lg group">
                Scopri NEXT <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-black text-black hover:bg-black hover:text-white rounded-none px-8 h-14 text-lg">
                Lavora con noi
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest text-gray-400">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-400 to-transparent"></div>
        </motion.div>
      </section>

      {/* INTRO PROMETHEUS */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            {...fadeIn}
            className="max-w-4xl mx-auto text-center"
          >
            <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-primary mb-4">About Prometheus</h3>
            <p className="text-2xl md:text-3xl font-light leading-normal text-gray-800">
              Prometheus sviluppa tecnologie innovative per la medicina rigenerativa, dalla produzione di PRP all’ozonoterapia. 
              <span className="font-medium text-black"> NEXT nasce per portare la stessa qualità ingegneristica anche nell’automazione medicale.</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* COSA FA NEXT */}
      <section className="py-32 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 text-black leading-tight">
                Automazione per <br />
                <span className="text-gray-400">dispositivi medici.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600 font-light">
                <p>
                  Progettiamo sistemi automatizzati per l’assemblaggio, la movimentazione e il controllo di dispositivi medicali.
                </p>
                <p>
                  Integriamo <span className="text-black font-medium">meccanica, elettronica, firmware e software</span> in un’unica piattaforma tecnologica. 
                  Ogni soluzione nasce da un’esigenza reale e viene sviluppata internamente, dalla progettazione al test.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="bg-white p-6 shadow-sm border border-gray-100">
                  <Settings2 className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-1">Custom Design</h4>
                  <p className="text-sm text-gray-500">Soluzioni su misura</p>
                </div>
                <div className="bg-white p-6 shadow-sm border border-gray-100">
                  <CircuitBoard className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-1">Full Integration</h4>
                  <p className="text-sm text-gray-500">Meccatronica avanzata</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl"></div>
              <img 
                src={techImg} 
                alt="Automazione Medicale" 
                className="relative z-10 w-full h-[600px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute bottom-8 right-8 z-20 bg-white p-4 shadow-lg max-w-xs hidden md:block">
                <p className="text-xs font-mono text-gray-500 uppercase mb-1">System Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="font-bold text-sm">Operational / Testing Phase</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="py-32 bg-black text-white relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>

        <div className="container relative z-10 mx-auto px-6 md:px-12">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold">Perché NEXT?</h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12"
          >
            {/* Value 1 */}
            <motion.div variants={itemFade} className="group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors duration-300">
                <Cpu className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Crescita reale</h3>
              <p className="text-gray-400 leading-relaxed">
                In NEXT lavori su progetti concreti: macchine, moduli, componenti e prototipi. Ogni giorno impari e contribuisci tangibilmente allo sviluppo tecnologico.
              </p>
            </motion.div>

            {/* Value 2 */}
            <motion.div variants={itemFade} className="group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors duration-300">
                <FlaskConical className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Impatto diretto</h3>
              <p className="text-gray-400 leading-relaxed">
                Ogni idea può diventare un sistema reale. Qui non sei un numero: puoi lasciare un segno nell’azienda e innovare il settore medicale.
              </p>
            </motion.div>

            {/* Value 3 */}
            <motion.div variants={itemFade} className="group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/50 transition-colors duration-300">
                <Users className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Team giovane</h3>
              <p className="text-gray-400 leading-relaxed">
                NEXT è guidata da ingegneri under 35 con voglia di innovare. Un ambiente dinamico, tecnico e collaborativo dove le gerarchie lasciano spazio alle idee.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* LAB SECTION */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-gray-900">
        <img 
          src={labImg} 
          alt="Laboratorio" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
        
        <div className="relative z-20 container mx-auto px-6 md:px-12 text-center text-white">
          <motion.div {...fadeIn} className="max-w-4xl mx-auto">
            <Microscope className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
              Un laboratorio che costruisce, <br /> non solo progetta.
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 font-light mb-10">
              Qui non ci fermiamo ai file CAD: diamo vita ai progetti. Abbiamo strumenti, componenti, stampanti 3D, banchi di test e spazi dedicati alla prototipazione rapida.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-black font-bold rounded-none px-10 h-14">
              Esplora il Lab
            </Button>
          </motion.div>
        </div>
      </section>

      {/* RECRUITING SECTION */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-20">
            
            <div className="lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Hiring Now</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-black">
                  Cerchiamo progettisti <br /> con voglia di crescere.
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Stiamo ampliando il nostro team. Cerchiamo professionisti e giovani talenti con passione per l’automazione e la meccatronica.
                  Se vuoi contribuire alla crescita di una nuova business unit e lavorare su progetti che cambiano davvero le cose, NEXT è il posto giusto.
                </p>
                <Button size="lg" className="bg-black text-white rounded-none px-8 h-14 hover:bg-primary hover:text-black transition-colors">
                  Invia la tua candidatura
                </Button>
              </motion.div>
            </div>

            <div className="lg:w-1/2">
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  "Progettisti meccanici",
                  "Ingegneri meccatronici",
                  "Sviluppatori software / firmware",
                  "Tecnici con visione e attitudine pratica"
                ].map((role, index) => (
                  <motion.div 
                    key={index}
                    variants={itemFade}
                    className="group flex items-center justify-between p-6 border border-gray-200 hover:border-black transition-all cursor-pointer bg-gray-50 hover:bg-white"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-xl font-medium group-hover:translate-x-2 transition-transform duration-300">{role}</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors" />
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* PROMETHEUS FOOTER SECTION */}
      <section className="py-24 bg-gray-100 border-t border-gray-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Un gruppo che crea tecnologia.</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl">
              NEXT nasce all’interno di Prometheus, azienda italiana che sviluppa dispositivi per la medicina rigenerativa. 
              La nostra esperienza in PRP, ozonoterapia e dispositivi medici ci permette di progettare soluzioni automatiche affidabili, sicure e conformi agli standard del settore biomedicale.
            </p>
            <Button variant="link" className="text-black p-0 text-lg font-bold hover:text-primary underline-offset-4">
              Scopri tutte le business unit <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-black text-white text-center">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-12">
              Costruiamo tecnologia. <span className="text-primary italic font-serif">Insieme.</span>
            </h2>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-none px-10 h-16 text-lg font-bold">
                Scopri NEXT
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-none px-10 h-16 text-lg font-bold">
                Lavora con noi
              </Button>
              <Button size="lg" variant="ghost" className="text-gray-400 hover:text-white h-16 text-lg">
                Visita le altre business unit
              </Button>
            </div>
          </motion.div>
          
          <div className="mt-32 pt-8 border-t border-white/10 text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
            <p>&copy; 2025 Prometheus SRL. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
