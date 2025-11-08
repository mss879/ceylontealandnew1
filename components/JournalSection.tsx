'use client';

import React, { useMemo } from 'react';

interface ArticleCardProps {
  title: string;
  description: string;
  imageUrl: string;
  href: string;
  path: string;
  viewBox: string;
  noiseUrl: string;
}

const ArticleCard: React.FC<ArticleCardProps & { cardIndex: number }> = ({
  title,
  description,
  imageUrl,
  href,
  path,
  viewBox,
  noiseUrl,
  cardIndex
}) => {
  const clipId = useMemo(() => `journal-clip-${cardIndex}`, [cardIndex]);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <a
        href={href}
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '340px',
          marginBottom: '24px',
          textDecoration: 'none'
        }}
      >
        <svg
          viewBox={viewBox}
          role="img"
          aria-label={title}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <path d={path} />
            </clipPath>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <image
              href={imageUrl}
              width={cardIndex === 0 ? "120%" : cardIndex === 1 ? "120%" : "120%"}
              height={cardIndex === 0 ? "120%" : cardIndex === 1 ? "120%" : "120%"}
              preserveAspectRatio="xMidYMid slice"
              x={cardIndex === 0 ? "-10%" : cardIndex === 1 ? "-10%" : "-10%"}
              y={cardIndex === 0 ? "-5" : cardIndex === 1 ? "0" : "-30"}
            />
            <image
              href={noiseUrl}
              width="100%"
              height="100%"
              preserveAspectRatio="none"
              opacity="0.1"
            />
          </g>

          <path
            d={path}
            fill="none"
            stroke="rgba(127, 166, 155, 0.3)"
            strokeWidth={2}
          />
        </svg>
      </a>

      <h3
        style={{
          textAlign: 'center',
          color: 'rgb(0, 0, 0)',
          fontSize: 'clamp(22px, 2.8vw, 28px)',
          fontWeight: 400,
          lineHeight: 1.3,
          marginBottom: '14px',
          maxWidth: '340px'
        }}
      >
        <a
          href={href}
          style={{
            color: 'inherit',
            textDecoration: 'none'
          }}
        >
          {title}
        </a>
      </h3>

      <p
        style={{
          textAlign: 'center',
          color: 'rgb(83, 89, 86)',
          fontSize: '15px',
          lineHeight: 1.5,
          marginBottom: '24px',
          maxWidth: '340px'
        }}
      >
        {description}
      </p>
    </div>
  );
};

export default function JournalSection() {
  const noiseTexture = 'https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png?width=256&height=256';

  const articles = [
    {
      title: 'Tea Bags',
      description: 'Single chamber, double chamber, pyramid, envelope and tagless tea bags. Premium quality for convenient tea making.',
      imageUrl: '/tea_bags.jpg',
      href: '#',
      path: 'M299.371 37.497c71.678 93.882-140.257 275.01-199.025 163.175C41.578 88.837-21.431 89.682 7.074 47.254c28.505-42.427 241.57-76.198 292.297-9.757Z',
      viewBox: '0 0 314 236'
    },
    {
      title: 'Bulk Tea',
      description: 'Premium loose teas in 50 kilo aluminum inner foil paper sacks. Wide range of grades from Pekoe, OPA, OP, OP1, FBOP, Fannings, BOPF, Dust.',
      imageUrl: '/bulk_tea.jpg',
      href: '#',
      path: 'M13.013 89.829c-52.508 167.719 66.63 135.575 130.863 116.16 64.233-19.415 187.688-14.692 143.955-97.6C244.098 25.482 65.521-77.89 13.013 89.829Z',
      viewBox: '0 0 297 222'
    },
    {
      title: 'Green Tea',
      description: 'Ceylon green tea varieties including Young Hyson, Chun Mee, gunpowder tea, and Sencha fannings from mid and high-grown estates.',
      imageUrl: '/green_tea_leaves.jpg',
      href: '#',
      path: 'M169.086 208.356C58.174 226.813-56.084 146.002 30.446 47.732s165.89-17.958 249.552 4.49c83.662 22.447 0 137.678-110.912 156.134Z',
      viewBox: '0 0 314 211'
    }
  ];

  return (
    <section style={{ padding: '80px 24px 60px', width: '100%', maxWidth: '1440px', margin: '0 auto', position: 'relative' }}>
      <img 
        src="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png" 
        loading="lazy" 
        sizes="(max-width: 1361px) 100vw, 1361px" 
        srcSet="https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-500.png 500w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-800.png 800w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg-p-1080.png 1080w, https://cdn.prod.website-files.com/68f050966cef2b325a99979d/68f050966cef2b325a999c2c_bg.png 1361w" 
        alt="" 
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1
        }}
      />
      <div style={{ marginBottom: '60px', textAlign: 'center' }}>
        <h2
          className="text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight font-light mb-2"
          style={{
            color: 'rgb(46, 50, 49)',
            marginBottom: '20px'
          }}
        >
          Our Products
        </h2>
        <p
          style={{
            color: 'rgb(83, 89, 86)',
            fontSize: '16px',
            lineHeight: 1.6,
            maxWidth: '600px',
            margin: '0 auto'
          }}
        >
          Discover our range of premium Ceylon tea products, from convenient tea bags to bulk varieties and specialty green teas.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '50px',
          justifyItems: 'center',
          alignItems: 'start',
          maxWidth: '1000px',
          margin: '0 auto'
        }}
      >
        {articles.map((article, index) => (
          <div 
            key={article.title} 
            style={{ 
              marginTop: index === 1 ? '100px' : '0',
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <ArticleCard cardIndex={index} noiseUrl={noiseTexture} {...article} />
          </div>
        ))}
      </div>
    </section>
  );
}
