import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { playSciFiSound } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { 
  Send, 
  Mail, 
  Linkedin, 
  Github, 
  Copy, 
  Check, 
  Terminal, 
  Radio, 
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const contact = t('contact');

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const emailAddress = 'gabrielfeitosa4228@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    playSciFiSound('click');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    playSciFiSound('transmit');

    // Simulate futuristic transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger cosmic celebration confetti
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#00f5d4', '#a855f7', '#38bdf8', '#ffffff'],
        });
      } catch {}
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
      <div className="max-w-6xl mx-auto">
        
        <SectionHeading
          badge={contact.sectionBadge}
          title={contact.title}
          subtitle={contact.subtitle}
          badgeVariant="cyan"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Communication Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="glass-panel p-6 sm:p-7 rounded-sm cyber-corner relative">
              <span className="text-xs font-mono uppercase tracking-widest text-cyber-cyan block mb-4 flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyber-cyan animate-pulse" />
                <span>{contact.quickComms}</span>
              </span>

              <div className="space-y-4">
                {/* Email Box */}
                <div className="p-4 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-cyan/60 transition-all">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-slate-400 uppercase">
                      {contact.emailLabel}
                    </span>
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-cyber-cyan hover:text-cyan-300 transition-colors"
                      title={contact.copyEmail}
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-cyber-emerald" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? contact.emailCopied : contact.copyEmail}</span>
                    </button>
                  </div>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="text-sm font-mono font-bold text-white hover:text-cyber-cyan transition-colors block truncate"
                  >
                    {emailAddress}
                  </a>
                </div>

                {/* LinkedIn Box */}
                <a
                  href="https://www.linkedin.com/in/gabriel-feitosa-b02b70186/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="p-4 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-blue/60 transition-all flex items-center justify-between group block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-space-900 border border-slate-700 group-hover:border-cyber-blue flex items-center justify-center transition-colors">
                      <Linkedin className="w-4 h-4 text-cyber-blue" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">
                        {contact.linkedinLabel}
                      </span>
                      <span className="text-xs font-mono font-bold text-white group-hover:text-cyber-blue transition-colors">
                        /in/gabriel-feitosa-b02b70186
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyber-blue transition-colors" />
                </a>

                {/* GitHub Box */}
                <a
                  href="https://github.com/Gabriel-Feitosa2"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSciFiSound('click')}
                  className="p-4 rounded bg-space-850 border border-slate-700/80 hover:border-cyber-purple/60 transition-all flex items-center justify-between group block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-space-900 border border-slate-700 group-hover:border-cyber-purple flex items-center justify-center transition-colors">
                      <Github className="w-4 h-4 text-cyber-purple" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">
                        {contact.githubLabel}
                      </span>
                      <span className="text-xs font-mono font-bold text-white group-hover:text-cyber-purple transition-colors">
                        /Gabriel-Feitosa2
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyber-purple transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Terminal Transmission Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-sm cyber-corner cyber-corner-purple relative">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2 text-xs font-mono text-cyber-cyan">
                  <Terminal className="w-4 h-4" />
                  <span>TRANSMISSION_TERMINAL // SECURE_SOCKET</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
                  <span className="text-[10px] font-mono text-slate-400">READY</span>
                </div>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-cyber-emerald/10 border border-cyber-emerald/40 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <ShieldCheck className="w-7 h-7 text-cyber-emerald" />
                  </div>

                  <h3 className="text-xl font-bold font-display text-white">
                    {contact.successTitle}
                  </h3>

                  <p className="text-sm text-slate-300 max-w-md mx-auto font-sans font-normal">
                    {contact.successDesc}
                  </p>

                  <div className="pt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                      }}
                    >
                      {contact.sendAnother}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-2">
                      {contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={contact.namePlaceholder}
                      className="w-full px-4 py-2.5 rounded-sm bg-space-900 border border-slate-700/80 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan text-sm font-mono text-white placeholder-slate-600 transition-colors focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-2">
                      {contact.emailInputLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={contact.emailPlaceholder}
                      className="w-full px-4 py-2.5 rounded-sm bg-space-900 border border-slate-700/80 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan text-sm font-mono text-white placeholder-slate-600 transition-colors focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-300 mb-2">
                      {contact.messageLabel}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={contact.messagePlaceholder}
                      className="w-full px-4 py-2.5 rounded-sm bg-space-900 border border-slate-700/80 focus:border-cyber-cyan focus:ring-1 focus:ring-cyber-cyan text-sm font-mono text-white placeholder-slate-600 transition-colors focus:outline-none resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    icon={<Send className="w-4 h-4" />}
                    className="w-full"
                  >
                    {isSubmitting ? contact.sendingButton : contact.sendButton}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
