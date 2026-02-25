import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import profileData from './data.json';

const Icon = ({ name, ...props }) => {
  const LucideIcon = LucideIcons[name];
  if (!LucideIcon) return null;
  return <LucideIcon {...props} />;
};

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(profileData);
    if (profileData.title) {
      document.title = profileData.title;
    }
    if (profileData.description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.content = profileData.description;
    }
    if (profileData.favicon) {
      let linkFav = document.querySelector('link[rel="icon"]');
      if (!linkFav) {
        linkFav = document.createElement('link');
        linkFav.rel = 'icon';
        document.head.appendChild(linkFav);
      }
      linkFav.href = profileData.favicon;
    }
  }, []);

  if (!data) return <div className="loading">Loading...</div>;

  return (
    <div className="container">
      <header className="profile">
        <img src={data.avatar} alt={data.name} className="avatar" />
        <h1 className="name">{data.name}</h1>
        <p className="bio">{data.bio}</p>
      </header>

      <main className="links">
        {data.links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-card"
          >
            {link.icon && <Icon name={link.icon} className="link-icon" size={20} />}
            <span className="link-label">{link.label}</span>
          </a>
        ))}
      </main>

      <footer className="socials">
        {data.socials.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
          >
            <Icon name={social.platform} size={24} />
          </a>
        ))}
      </footer>
    </div>
  );
}

export default App;
