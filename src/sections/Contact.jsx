import { useTranslation } from 'react-i18next';
import { FaPhone, FaEnvelope, FaWhatsapp, FaInstagram, FaArrowRight } from 'react-icons/fa';

const CHANNELS = [
  {
    key: 'whatsapp',
    Icon: FaWhatsapp,
    href: 'https://wa.me/5493412272769',
  },
  {
    key: 'instagram',
    Icon: FaInstagram,
    href: 'https://www.instagram.com/volk.softwares',
  },
];

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contacto" className="scroll-mt-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t('contact.title')}
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {t('contact.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {CHANNELS.map(({ key, Icon, href }) => (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center text-center bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10 transition-colors duration-300 hover:border-volk-green/60 hover:bg-white/[0.07]"
          >
            <span className="flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-volk-green/10 border border-volk-green/30 mb-6 transition-colors duration-300 group-hover:bg-volk-green">
              <Icon className="text-volk-green text-4xl md:text-5xl transition-colors duration-300 group-hover:text-black" />
            </span>
            <span className="text-2xl font-bold text-white mb-2">
              {t(`contact.channels.${key}.title`)}
            </span>
            <span className="text-gray-400 mb-6">
              {t(`contact.channels.${key}.handle`)}
            </span>
            <span className="inline-flex items-center gap-2 text-volk-green font-semibold">
              {t(`contact.channels.${key}.cta`)}
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10 mt-10 text-gray-400">
        <a
          href="mailto:volksoftwares@gmail.com"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <FaEnvelope className="text-volk-green" />
          {t('contact.info.email')}
        </a>
        <a
          href="tel:+5493412272769"
          className="flex items-center gap-3 hover:text-white transition-colors"
        >
          <FaPhone className="text-volk-green" />
          {t('contact.info.phone')}
        </a>
      </div>
    </section>
  );
};

export default Contact;
