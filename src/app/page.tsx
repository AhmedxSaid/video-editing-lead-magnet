'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  MessageCircle, 
  Check, 
  ChevronLeft,
  Clock,
  Zap,
  MonitorPlay
} from 'lucide-react'
import { Button } from '@/components/ui/button'

// WhatsApp number
const WHATSAPP_NUMBER = "21624140724"
const WHATSAPP_MESSAGE = "Bienvenue dans le Challenge 7 jours 🎬🔥\n\nCe challenge est 100% gratuit\nObjectif : t'aider à décrocher ton premier client en montage\n\nMême si tu n'as aucune expérience\n\nJe vais t'accompagner chaque jour étape par étape\n\n📌 Première question :\nQuel est ton niveau en montage ? (0 / débutant / intermédiaire)"

// Navbar Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full px-4 sm:px-6 py-4 flex items-center justify-between"
    >
      {/* Title */}
      <div className="flex items-center gap-2">
        <MonitorPlay className="w-6 h-6 text-[#ff6b2c]" />
        <span className="text-xl font-bold text-[#111]">Challenge <span className="text-[#ff6b2c]">7 jours</span></span>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="p-2 text-gray-600 hover:text-[#111] md:hidden"
      >
        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Desktop CTA */}
      <div className="hidden md:block">
        <Button
          onClick={() => {
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, '_blank')
          }}
          className="bg-[#25D366] hover:bg-[#22c55e] text-white font-bold px-6 py-2.5 rounded-xl transition-all duration-200 hover:scale-105"
        >
          Commencer
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-lg rounded-b-3xl z-40"
        >
          <Button
            onClick={() => {
              setIsMenuOpen(false)
              window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, '_blank')
            }}
            className="w-full bg-[#25D366] hover:bg-[#22c55e] text-white font-bold py-3 rounded-xl"
          >
            Commencer le challenge
          </Button>
        </motion.div>
      )}
    </motion.nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 sm:px-6 pt-4 pb-6 text-center"
    >
      {/* Urgency Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="inline-flex items-center gap-2 bg-[#ff6b2c]/10 text-[#ff6b2c] px-4 py-2 rounded-full text-sm font-medium mb-6"
      >
        <Zap className="w-4 h-4" />
        Challenge 100% gratuit
      </motion.div>
    </motion.section>
  )
}

// Main Hook Section
function HookSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10 px-4 text-center"
    >
      <div className="max-w-lg mx-auto">
        
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold text-[#111] leading-relaxed mb-3"
        >
          Tu sais monter… mais tu n'as aucun client ?
        </motion.h1>

        {/* Pattern Break */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-500 mb-6"
        >
          Le problème, ce n'est pas toi… c'est la méthode.
        </motion.p>

        {/* Solution */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl sm:text-2xl font-bold text-[#111] mb-1"
        >
          Challenge 7 jours gratuit
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-lg text-gray-600 mb-8"
        >
          Pour décrocher ton premier client en montage 💻💸
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={() => {
              window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, '_blank')
            }}
            className="h-16 px-10 bg-[#25D366] hover:bg-[#22c55e] text-white font-bold rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg shadow-[#25D366]/30 flex items-center justify-center gap-3 text-lg mx-auto"
          >
            <MessageCircle className="w-6 h-6" />
            Commencer le challenge maintenant
          </Button>
        </motion.div>

        {/* Trust Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-gray-400 mt-4"
        >
          100% gratuit — aucun engagement
        </motion.p>

      </div>
    </motion.section>
  )
}

// What You Get - Bullets
function WhatYouGetSection() {
  const items = [
    "✅ Chaque jour, je te dis EXACTEMENT quoi faire (étape par étape)",
    "✅ Messages d'outreach prêts à copier-coller",
    "✅ Où trouver des clients rapidement",
    "✅ Comment te présenter comme un pro (même débutant)",
    "✅ Ton premier client possible en 3 à 7 jours",
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10 px-4 bg-gray-50"
    >
      <div className="max-w-md mx-auto text-center">
        <h2 className="text-xl font-bold text-[#111] mb-6">
          Ce que tu vas obtenir :
        </h2>
        
        <div className="space-y-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-4 shadow-sm text-left"
            >
              <span className="text-gray-700 font-medium">{item}</span>
            </motion.div>
          ))}
        </div>

        {/* Second CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Button
            onClick={() => {
              window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, '_blank')
            }}
            className="h-14 px-8 bg-[#25D366] hover:bg-[#22c55e] text-white font-bold rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg shadow-[#25D366]/30 flex items-center justify-center gap-2 text-lg mx-auto"
          >
            <MessageCircle className="w-5 h-5" />
            Commencer maintenant
          </Button>
        </motion.div>
      </div>
    </motion.section>
  )
}

// Social Proof - FIRST THING THEY SEE
function ProofSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="py-6 px-4"
    >
      <div className="max-w-3xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-lg font-bold text-[#111] mb-4">
          On a travaillé avec eux 🎬
        </h2>

        {/* Creators Image - BIGGER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-xl mb-4"
        >
          <img 
            src="/creators-worked-with.png" 
            alt="Créateurs de contenu - Amine Editing"
            className="w-full h-auto"
          />
        </motion.div>

        {/* Portfolio Link */}
        <motion.a
          href="https://amineediting.com/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 text-[#ff6b2c] font-bold hover:underline text-sm"
        >
          <MonitorPlay className="w-4 h-4" />
          Voir notre portfolio →
        </motion.a>

      </div>
    </motion.section>
  )
}

// How It Works
function HowItWorksSection() {
  const steps = [
    { step: 1, text: "Clique et rejoins le WhatsApp" },
    { step: 2, text: "Dis-moi ton niveau en montage" },
    { step: 3, text: "Reçois ton plan jour par jour" },
    { step: 4, text: "Commence à trouver des clients" },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10 px-4 bg-[#ff6b2c]/5"
    >
      <div className="max-w-md mx-auto text-center">
        <h2 className="text-xl font-bold text-[#111] mb-2">
          Comment ça marche ?
        </h2>
        <p className="text-gray-500 mb-6">
          Moins d'une minute
        </p>
        
        <div className="space-y-3">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-[#ff6b2c] text-white font-bold flex items-center justify-center flex-shrink-0">
                {item.step}
              </div>
              <span className="text-gray-700 font-medium text-left flex-1">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

// Hormozi Section
function HormoziSection() {
  const items = [
    { emoji: "🎯", text: "90% des participants trouvent leur premier client ou une opportunité" },
    { emoji: "📋", text: "Je te donne tout : messages, plan, et où trouver des clients" },
    { emoji: "⚡", text: "Tu peux envoyer tes premiers messages dès aujourd'hui" },
    { emoji: "🛡️", text: "Même si tu n'oses pas contacter, je te montre comment faire" },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10 px-4"
    >
      <div className="max-w-md mx-auto">
        <div className="space-y-3">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 bg-gray-50 rounded-xl p-4"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="text-gray-700 font-medium text-left">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

// Final CTA
function FinalCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-12 px-4 bg-gradient-to-b from-white to-[#25D366]/5"
    >
      <div className="max-w-md mx-auto text-center">
        <h2 className="text-2xl font-bold text-[#111] mb-4">
          Tu pars de 0 ? Pas de problème.
        </h2>
        
        <p className="text-lg text-gray-600 mb-6">
          Ce challenge est fait pour t'aider à décrocher ton premier client en montage, même si tu n'as jamais travaillé avec personne.
        </p>

        <Button
          onClick={() => {
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`, '_blank')
          }}
          className="w-full sm:w-auto h-16 px-10 bg-[#25D366] hover:bg-[#22c55e] text-white font-bold rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg shadow-[#25D366]/30 flex items-center justify-center gap-3 text-lg mx-auto"
        >
          <MessageCircle className="w-6 h-6" />
          Commencer le challenge (gratuit)
        </Button>

        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-[#ff6b2c] font-medium">
          <Clock className="w-4 h-4" />
          <span>Tu peux envoyer tes premiers messages dès aujourd'hui</span>
        </p>
      </div>
    </motion.section>
  )
}

// FAQ
function FAQSection() {
  const faqs = [
    { q: "Je n'ai aucun client, c'est pour moi ?", a: "Oui. Ce challenge est exactement fait pour ça." },
    { q: "Je n'ai pas de portfolio ?", a: "Pas de problème. Je te montre comment faire sans." },
    { q: "C'est vraiment gratuit ?", a: "Oui, 100% gratuit. Aucun engagement." },
    { q: "Je débute en montage ?", a: "Parfait. Ce challenge s'adapte à ton niveau." },
  ]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-10 px-4 bg-gray-50"
    >
      <div className="max-w-md mx-auto">
        <h2 className="text-xl font-bold text-[#111] text-center mb-6">
          Questions fréquentes
        </h2>
        
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.details
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm"
            >
              <summary className="p-4 cursor-pointer font-medium text-[#111] flex items-center justify-between">
                <span>{faq.q}</span>
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              </summary>
              <div className="px-4 pb-4 text-gray-600 text-left">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

// WhatsApp Sticky Button
function WhatsAppSticky() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg shadow-[#25D366]/30 hover:scale-105 transition-transform"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-bold hidden sm:inline">Commencer</span>
    </motion.a>
  )
}

// Main Page Component
export default function FitnessLandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Container */}
      <div className="max-w-5xl mx-auto">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white"
        >
          {/* Navbar */}
          <Navbar />

          {/* SOCIAL PROOF - FIRST THING THEY SEE */}
          <ProofSection />
          
          {/* Hero Section */}
          <HeroSection />
          
          {/* Main Hook */}
          <HookSection />
        </motion.div>

        {/* What You Get */}
        <WhatYouGetSection />
        
        {/* Hormozi Optimizations */}
        <HormoziSection />
        
        {/* How It Works */}
        <HowItWorksSection />
        
        {/* Final CTA */}
        <FinalCTA />
        
        {/* FAQ */}
        <FAQSection />

        {/* Footer */}
        <footer className="text-center py-6 text-sm text-gray-400 border-t border-gray-100">
          <p>© 2024 Challenge 7 jours 🎬</p>
        </footer>
      </div>

      {/* WhatsApp Sticky Button */}
      <WhatsAppSticky />
    </div>
  )
}
