import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { config } from '../config';
import { useLanguage } from '../contexts';

const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: config.web3formsKey,
          from_name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: config.email,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: config.email,
      href: `mailto:${config.email}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: config.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
      href: config.socials.linkedin,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: config.githubUsername,
      href: config.socials.github,
    },
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p dir="ltr" className="mb-3 font-mono text-sm text-mint-strong dark:text-mint">
            <span className="text-coral-strong dark:text-coral">&gt;</span> contact
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-5 text-gray-900 dark:text-white">
            {t('contact.sectionTitle')} <span className="text-coral">{t('contact.sectionTitleHighlight')}</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">
              {t('contact.methodsTitle')}
            </h3>

            <div className="space-y-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.a
                    key={index}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 p-6 bg-white dark:bg-gray-900 rounded-2xl hover:shadow-xl hover:shadow-coral/10 transition-all border border-gray-200 dark:border-gray-700 hover:border-coral/70"
                  >
                    <div className="p-4 bg-coral text-gray-900 rounded-xl">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                        {method.label}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{method.value}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-12 bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-700"
            >
              <h4 className="font-bold text-gray-900 dark:text-white mb-4">
                {t('contact.collaborationTitle')}
              </h4>
              <p className="text-gray-700 dark:text-gray-300 text-sm">
                {t('contact.collaborationText')}
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                {t('contact.name')}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 bg-white/80 dark:bg-gray-700/80 dark:text-white transition-all"
                placeholder={t('contact.namePlaceholder')}
              />
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                {t('contact.email')}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 bg-white/80 dark:bg-gray-700/80 dark:text-white transition-all"
                placeholder={t('contact.emailPlaceholder')}
              />
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                {t('contact.subject')}
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 bg-white/80 dark:bg-gray-700/80 dark:text-white transition-all"
                placeholder={t('contact.subjectPlaceholder')}
              />
            </div>

            <div>
              <label className="block text-gray-900 dark:text-white font-semibold mb-2">
                {t('contact.message')}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 bg-white/80 dark:bg-gray-700/80 dark:text-white resize-none transition-all"
                placeholder={t('contact.messagePlaceholder')}
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl ${
                status === 'success'
                  ? 'bg-green-500 text-white'
                  : status === 'error'
                  ? 'bg-red-500 text-white'
                  : 'bg-coral text-gray-900 hover:bg-coral-light'
              }`}
              disabled={status === 'sending' || status === 'success'}
            >
              {status === 'idle' && (
                <>
                  <Send className="w-5 h-5" /> {t('contact.send')}
                </>
              )}
              {status === 'sending' && (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  Envoi...
                </>
              )}
              {status === 'success' && (
                <>
                  <CheckCircle className="w-5 h-5" /> {t('contact.success')}
                </>
              )}
              {status === 'error' && (
                <>
                  <AlertCircle className="w-5 h-5" /> {t('contact.error')}
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
