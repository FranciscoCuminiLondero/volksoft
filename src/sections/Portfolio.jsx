import { useTranslation } from 'react-i18next';
import { FaArrowRight } from 'react-icons/fa';
import { PROJECTS } from '../data/projects';

const Portfolio = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');
  return (
    <section id="casos" className="scroll-mt-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t('cases.title')}
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          {t('cases.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {PROJECTS.map(({ id, title, description, descriptionEn, tag, tagEn, image, link }) => (
          <a
            key={id}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white/5 border border-white/10 hover:border-volk-green/60 rounded-2xl overflow-hidden transition-colors"
          >
            {image ? (
              <img
                src={image}
                alt={title}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover opacity-90 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <div className="w-full h-56 bg-black/60 flex items-center justify-center">
                <span className="text-gray-600 text-sm uppercase tracking-widest">
                  {tag}
                </span>
              </div>
            )}
            <div className="p-6">
              <span className="text-xs font-semibold text-volk-green uppercase tracking-wide">
                {isEn && tagEn ? tagEn : tag}
              </span>
              <h3 className="text-lg font-bold text-white mt-2 mb-2">{title}</h3>
              <p className="text-sm text-gray-400">{isEn && descriptionEn ? descriptionEn : description}</p>
              <span className="inline-flex items-center gap-2 text-sm text-white mt-4 group-hover:text-volk-green transition-colors">
                {t('button.look-work')}
                <FaArrowRight />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
