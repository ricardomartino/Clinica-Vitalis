import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  User, 
  Stethoscope, 
  ChevronRight, 
  Plus, 
  CheckCircle2, 
  Phone, 
  MapPin, 
  Menu, 
  X,
  Activity,
  HeartPulse,
  Users
} from 'lucide-react';
import { Appointment, DOCTOR_TYPES } from './types';

export default function App() {
  const [view, setView] = useState<'home' | 'register' | 'appointments'>('home');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    patient_name: '',
    doctor_type: DOCTOR_TYPES[0],
    appointment_date: '',
    appointment_time: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (view === 'appointments') {
      fetchAppointments();
    }
  }, [view]);

  const fetchAppointments = async () => {
    try {
      const res = await fetch('/api/appointments');
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      console.error("Error fetching appointments:", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setMessage({ type: 'success', text: 'Consulta agendada com sucesso!' });
        setFormData({
          patient_name: '',
          doctor_type: DOCTOR_TYPES[0],
          appointment_date: '',
          appointment_time: ''
        });
        setTimeout(() => setView('appointments'), 1500);
      } else {
        setMessage({ type: 'error', text: 'Erro ao agendar. Tente novamente.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erro de conexão.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const NavItem = ({ id, label, icon: Icon }: { id: typeof view, label: string, icon: any }) => (
    <button
      onClick={() => { setView(id); setIsMenuOpen(false); }}
      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
        view === id 
          ? 'bg-clinic-primary text-white shadow-md' 
          : 'text-slate-600 hover:bg-clinic-secondary hover:text-clinic-primary'
      }`}
    >
      <Icon size={18} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="bg-clinic-primary p-2 rounded-xl">
                <HeartPulse className="text-white" size={24} />
              </div>
              <span className="text-2xl font-serif font-bold text-clinic-primary tracking-tight">Vitalis</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4">
              <NavItem id="home" label="Início" icon={Activity} />
              <NavItem id="register" label="Agendar" icon={Plus} />
              <NavItem id="appointments" label="Minhas Consultas" icon={Calendar} />
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                <NavItem id="home" label="Início" icon={Activity} />
                <NavItem id="register" label="Agendar" icon={Plus} />
                <NavItem id="appointments" label="Minhas Consultas" icon={Calendar} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8"
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h1 className="text-5xl md:text-6xl font-serif font-bold text-slate-900 leading-tight mb-6">
                    Cuidando da sua <span className="text-clinic-primary italic">saúde</span> com excelência.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    A Clínica Vitalis oferece atendimento humanizado e tecnologia de ponta para você e sua família. 
                    Agende sua consulta online de forma rápida e segura.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setView('register')}
                      className="bg-clinic-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-clinic-primary/90 transition-all shadow-lg shadow-clinic-primary/20"
                    >
                      Agendar Agora <ChevronRight size={20} />
                    </button>
                    <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-slate-200 bg-white">
                      <Phone className="text-clinic-primary" size={20} />
                      <span className="font-semibold text-slate-700">(11) 4002-8922</span>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-clinic-primary/10 rounded-3xl blur-2xl -z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                    alt="Medical Team" 
                    className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100">
                    <div className="bg-emerald-100 p-3 rounded-full">
                      <Users className="text-emerald-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Pacientes Felizes</p>
                      <p className="text-xl font-bold text-slate-900">+15.000</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats/Features */}
              <div className="grid md:grid-cols-3 gap-8 mt-24">
                {[
                  { icon: Stethoscope, title: "Especialistas", desc: "Corpo clínico altamente qualificado em diversas áreas." },
                  { icon: Clock, title: "Atendimento Rápido", desc: "Respeito ao seu tempo com agendamentos precisos." },
                  { icon: MapPin, title: "Localização", desc: "Unidades modernas e de fácil acesso para você." }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="bg-clinic-secondary w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                      <item.icon className="text-clinic-primary" size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'register' && (
            <motion.div
              key="register"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto px-4 py-12"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="bg-clinic-primary p-8 text-white">
                  <h2 className="text-3xl font-serif font-bold mb-2">Novo Agendamento</h2>
                  <p className="text-clinic-secondary/80">Preencha os dados abaixo para reservar seu horário.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <User size={16} className="text-clinic-primary" /> Nome Completo
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.patient_name}
                      onChange={e => setFormData({...formData, patient_name: e.target.value})}
                      placeholder="Ex: João Silva"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-clinic-primary focus:border-transparent outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      <Stethoscope size={16} className="text-clinic-primary" /> Especialidade
                    </label>
                    <select
                      value={formData.doctor_type}
                      onChange={e => setFormData({...formData, doctor_type: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-clinic-primary focus:border-transparent outline-none transition-all appearance-none bg-white"
                    >
                      {DOCTOR_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <Calendar size={16} className="text-clinic-primary" /> Data
                      </label>
                      <input
                        required
                        type="date"
                        value={formData.appointment_date}
                        onChange={e => setFormData({...formData, appointment_date: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-clinic-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <Clock size={16} className="text-clinic-primary" /> Horário
                      </label>
                      <input
                        required
                        type="time"
                        value={formData.appointment_time}
                        onChange={e => setFormData({...formData, appointment_time: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-clinic-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  {message && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl flex items-center gap-3 ${
                        message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
                      }`}
                    >
                      {message.type === 'success' ? <CheckCircle2 size={20} /> : <X size={20} />}
                      <span className="font-medium">{message.text}</span>
                    </motion.div>
                  )}

                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full bg-clinic-primary text-white py-4 rounded-xl font-bold hover:bg-clinic-primary/90 transition-all shadow-lg shadow-clinic-primary/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Agendando...' : 'Confirmar Agendamento'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {view === 'appointments' && (
            <motion.div
              key="appointments"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto px-4 py-12"
            >
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-4xl font-serif font-bold text-slate-900">Consultas Agendadas</h2>
                  <p className="text-slate-500 mt-2">Lista de todos os atendimentos marcados no sistema.</p>
                </div>
                <button 
                  onClick={() => setView('register')}
                  className="bg-clinic-secondary text-clinic-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-clinic-primary hover:text-white transition-all"
                >
                  <Plus size={20} /> Novo Agendamento
                </button>
              </div>

              {appointments.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm">
                  <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Calendar className="text-slate-300" size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Nenhuma consulta encontrada</h3>
                  <p className="text-slate-500 mb-8">Você ainda não possui agendamentos registrados.</p>
                  <button 
                    onClick={() => setView('register')}
                    className="bg-clinic-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-clinic-primary/90 transition-all"
                  >
                    Agendar Primeira Consulta
                  </button>
                </div>
              ) : (
                <div className="grid gap-4">
                  {appointments.map((apt) => (
                    <motion.div
                      layout
                      key={apt.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-clinic-secondary p-4 rounded-xl">
                          <User className="text-clinic-primary" size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-lg">{apt.patient_name}</h4>
                          <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                            <Stethoscope size={14} />
                            <span>{apt.doctor_type}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 md:gap-8">
                        <div className="flex items-center gap-2 text-slate-700">
                          <Calendar size={18} className="text-clinic-primary" />
                          <span className="font-medium">
                            {new Date(apt.appointment_date + 'T00:00:00').toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-700">
                          <Clock size={18} className="text-clinic-primary" />
                          <span className="font-medium">{apt.appointment_time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wider">
                            Confirmado
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-clinic-primary p-2 rounded-lg">
                  <HeartPulse className="text-white" size={20} />
                </div>
                <span className="text-2xl font-serif font-bold text-white tracking-tight">Vitalis</span>
              </div>
              <p className="max-w-md leading-relaxed">
                Referência em saúde e bem-estar. Nossa missão é oferecer um atendimento de qualidade, 
                com ética e compromisso com a vida de nossos pacientes.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
              <ul className="space-y-4">
                <li><button onClick={() => setView('home')} className="hover:text-clinic-primary transition-colors">Início</button></li>
                <li><button onClick={() => setView('register')} className="hover:text-clinic-primary transition-colors">Agendar Consulta</button></li>
                <li><button onClick={() => setView('appointments')} className="hover:text-clinic-primary transition-colors">Ver Consultas</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3"><Phone size={16} /> (11) 4002-8922</li>
                <li className="flex items-center gap-3"><MapPin size={16} /> Av. Paulista, 1000 - SP</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 text-sm text-center">
            &copy; {new Date().getFullYear()} Clínica Vitalis. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
