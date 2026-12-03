import { useEffect, useState } from 'react';
import type { Character } from './types';
import './App.css';

const FALLBACK_IMAGE = 'https://placehold.co';

const FALLBACK_CHARACTERS: Character[] = [
  {
    id: '1',
    name: 'Hermione Granger',
    actor: 'Emma Watson',
    gender: 'female',
    house: 'Gryffindor',
    alive: true,
    image: 'https://imagekit.io',
    wand: { wood: 'vine', core: 'dragon heartstring', length: 10.75 },
  },
  {
    id: '2',
    name: 'Draco Malfoy',
    actor: 'Tom Felton',
    gender: 'male',
    house: 'Slytherin',
    alive: true,
    image: 'https://imagekit.io',
    wand: { wood: 'hawthorn', core: 'unicorn tail-hair', length: 10 },
  },
  {
    id: '3',
    name: 'Harry Potter',
    actor: 'Daniel Radcliffe',
    gender: 'male',
    house: 'Gryffindor',
    alive: true,
    image: 'https://imagekit.io',
    wand: { wood: 'holly', core: 'phoenix tail feather', length: 11 },
  },
  {
    id: '4',
    name: 'Ron Weasley',
    actor: 'Rupert Grint',
    gender: 'male',
    house: 'Gryffindor',
    alive: true,
    image: 'https://imagekit.io',
    wand: { wood: 'willow', core: 'unicorn tail-hair', length: 14 },
  },
  {
    id: '5',
    name: 'Cedric Diggory',
    actor: 'Robert Pattinson',
    gender: 'male',
    house: 'Hufflepuff',
    alive: false,
    image: 'https://imagekit.io',
    wand: { wood: 'ash', core: 'unicorn hair', length: 12.25 },
  },
  {
    id: '6',
    name: 'Cho Chang',
    actor: 'Katie Leung',
    gender: 'female',
    house: 'Ravenclaw',
    alive: true,
    image: 'https://imagekit.io',
    wand: { wood: '', core: '', length: null },
  },
];

export function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [nameFilter, setNameFilter] = useState('');
  const [houseFilter, setHouseFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    fetch('https://onrender.com', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('API Error');
        return res.json();
      })
      .then((data: Character[]) => {
        clearTimeout(timeoutId);
        setCharacters(data.slice(0, 40)); 
        setLoading(false);
      })
      .catch(() => {
        clearTimeout(timeoutId);
        setCharacters(FALLBACK_CHARACTERS);
        setLoading(false);
      });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const filteredCharacters = characters.filter((char) => {
    const matchesName = char.name.toLowerCase().includes(nameFilter.toLowerCase());
    const matchesHouse = houseFilter === '' || char.house === houseFilter;
    return matchesName && matchesHouse;
  });

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <h1 className="title">Harry Potter</h1>
          <p className="subtitle">View all characters from the Harry Potter universe</p>
        </header>

        <section className="filters">
          <div className="filter-group filter-name">
            <label htmlFor="name-input" className="filter-label">
              Name
            </label>
            <input
              id="name-input"
              type="text"
              className="filter-input"
              placeholder="Hermione"
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
            />
          </div>

          <div className="filter-group filter-school">
            <label htmlFor="school-select" className="filter-label">
              School
            </label>
            <select
              id="school-select"
              className="filter-select"
              value={houseFilter}
              onChange={(e) => setHouseFilter(e.target.value)}
            >
              <option value="">Choose one</option>
              <option value="Gryffindor">Gryffindor</option>
              <option value="Slytherin">Slytherin</option>
              <option value="Hufflepuff">Hufflepuff</option>
              <option value="Ravenclaw">Ravenclaw</option>
            </select>
          </div>
        </section>

        <hr className="divider" />

        {loading ? (
          <p className="status-text">Loading characters...</p>
        ) : (
          <main className="cards-grid">
            {filteredCharacters.map((char) => (
              <article key={char.id} className="card">
                <div className="card-image-wrapper">
                  <img
                    src={char.image || FALLBACK_IMAGE}
                    alt={char.name}
                    className="card-image"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </div>
                <div className="card-body">
                  <h2 className="card-title">{char.name}</h2>
                  <p className="card-info">Actor: {char.actor || 'unknown'}</p>
                  <p className="card-info">Gender: {char.gender || 'unknown'}</p>
                  <p className="card-info">House: {char.house || 'unknown'}</p>
                  <p className="card-info">Wand core: {char.wand?.core || 'unknown'}</p>
                  <p className="card-info">Alive: {char.alive ? 'yes' : 'no'}</p>
                </div>
              </article>
            ))}
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
