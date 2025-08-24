import React, { useState } from 'react';
import './Trans.css';

const Trans = () => {
  const [artistsDetails, setArtistsDetails] = useState(false);
  const [personalitiesDetails, setPersonalitiesDetails] = useState(false);
  const [authorsDetails, setAuthorsDetails] = useState(false);
  const [influencersDetails, setInfluencersDetails] = useState(false);

  const artistsData = [
    {name:'Shea Diamond',photo:'https://pridesource.com/assets/images/general/uploads/2023/06/_featured/SheaMAIN.jpg',link:'https://open.spotify.com/artist/5blcro89qJueGv0DGQ2rsH?si=hG86w6hkRj6o4ELfBf2fXA'},
    {name:'Skylar Kergil,',photo:'https://i.scdn.co/image/ab6761610000e5eb680dd1cf6200976fc323bad9',link:'https://open.spotify.com/artist/1tS31uVpr6aEhh6sP2C4nA?si=naLHKMMBStiIpVi3khI-Aw'},
    {name:'Kim Petras',photo:'https://fox8.com/wp-content/uploads/sites/12/2023/06/649b15e60fe096.88540619.jpeg?w=2100&h=1440&crop=1',link:'https://open.spotify.com/artist/3Xt3RrJMFv5SZkCfUE8C1J?si=Y0yt5BypReO5C31wjzzXJw'},
    {name:'Ryan Cassata',photo:'https://voyagela.com/wp-content/uploads/2019/05/personal_photo-41.png',link:'https://open.spotify.com/artist/0tFlCZaGI6bC1XxtfzIhmG?si=ljxO82TFT4aYIhi6Wrw1mA'},
    {name:'Laverne Cox',photo:'https://assets.rebelmouse.io/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpbWFnZSI6Imh0dHBzOi8vYXNzZXRzLnJibC5tcy8yNDU5MTY3Ni9vcmlnaW4uanBnIiwiZXhwaXJlc19hdCI6MTc0MTU1NzI2OX0.5PLc4bvaofavRYzgm9b5jXYD5aPVP1Ad08VwO6TjXY4/img.jpg?width=1200&height=800&quality=100&coordinates=0%2C210%2C0%2C2308',link:'https://open.spotify.com/artist/5wCCe0ividHoqcBtwgZLzn?si=R3h7-5pJQNWVZD2ndXc3tQ'},
  ];

  const personalitiesData = [
    {name:'Caitlyn Jenner',photo:'https://people.com/thmb/k7Ngy4qis464Cdeh7NxP0uHWAlM=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(749x0:751x2):format(webp)/_Caitlyn-jenner-100723-168343ae979543b682797016beea7f12.jpg',occupation:'Media Personality/Athlete'},
    {name:'Isis King',photo:'https://s.yimg.com/ny/api/res/1.2/rBS9DkapreKJepf5drHwVg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MA--/https://s.yimg.com/os/creatr-uploaded-images/2023-06/0def0580-00ab-11ee-be5c-845a9169710f',occupation:'Model'},
    {name:'Winnie Harlow',photo:'https://coveteur.com/media-library/image.jpg?id=30258123&width=1245&height=700&quality=90&coordinates=0%2C0%2C0%2C0',occupation:'Model'},
    {name:'Alex Blue Davis',photo:'https://www.closerweekly.com/wp-content/uploads/2018/01/alex-blue-davis.jpg?resize=940%2C529&quality=86&strip=all',occupation:'Actor'},
  ];

  const authorsData = [
    {name:'Jan Morris',photo:'https://static.independent.co.uk/s3fs-public/thumbnails/image/2019/04/30/14/jan-morris-3-0.jpg?width=1200',book:'Famous Work:Conundrum',link:'https://amzn.eu/d/bB6mwNu'},
    {name:'Roxane Gay',photo:'https://ew.com/thmb/DydWpid5qI_fZHS_2v9Z0e1N_Uc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/roxane-gay-6e4e8a902e0341db8744b4651e9fbafc.jpg',book:'Famous Work:Bad Feminist',link:'https://amzn.eu/d/5Tp7XoT'},
    {name:'Casey Plett',photo:'https://i0.wp.com/www.michigandaily.com/wp-content/uploads/2020/07/Casey-Plett-Wikimedia-Commons.jpg?fit=720%2C480&ssl=1',book:'Famous Work:Little Fish',link:'https://amzn.eu/d/acPNHP9'},
    {name:'Meredith Russo',photo:'https://i.ytimg.com/vi/g_r2OkRCF6U/hqdefault.jpg',book:'Famous Work:If I was your girl',link:'https://amzn.eu/d/5ReuFae'},
  ];

  const influencersData = [
    {name:'Trinetra Gummaraju',photo:'https://c.ndtvimg.com/2021-11/fmc1edm8_transgender-activist-trinetra-haldar-gummaraju_625x300_25_November_21.jpg',instagram:'@trintrin'},
    {name:'Nikkie de Jager',photo:'https://www.shessobright.com/wp-content/uploads/2017/02/nikkie_tutorials_valentines-800x624.jpeg',instagram:'@nikkietutorials'},
    {name:'Chella Man',photo:'https://deadline.com/wp-content/uploads/2020/08/chella-man-e1596755274681.jpg',instagram:'@Chellaman'},
    {name:'Ella D Verma',photo:'https://i0.wp.com/wikiwiki.in/wp-content/uploads/2023/09/Ella-D-Verma-Miss-TransQueen-2023.jpg?fit=1280%2C720&ssl=1',instagram:'@elladverma'},
    {name:'Bretman Rock',photo:'https://www.sarkariexam.com/wp-content/uploads/2023/09/Bretman-Rock-Religio.jpg',instagram:'@Bretmanrock'},
  ];

  return (
    <div className="trans-container">
      <h2>Transgender</h2>
      <p>Transgender individuals have a gender identity that differs from the sex assigned to them at birth. This identity may lead some to undergo a process of self-discovery and, if chosen, gender-affirming steps. It's essential to respect and affirm their gender identity, recognizing the diversity of human experiences.</p>
      {/* Word navigation in a horizontal row */}
      <div className="word-navigation">
        <button className="word-button" onClick={() => setArtistsDetails(!artistsDetails)}>
        Artists</button>
        <button className="word-button" onClick={() => setPersonalitiesDetails(!personalitiesDetails)}>
        Personalities</button>
        <button className="word-button" onClick={() => setAuthorsDetails(!authorsDetails)}>
        Authors</button>
        <button className="word-button" onClick={() => setInfluencersDetails(!influencersDetails)}>
        Influencers</button>
      </div>

      {/* Artists */}
      <div className="details">
        {artistsDetails && (
          <div>
            {/* <h2>Artists</h2> */}
            {artistsData.map((artist, index) => (
              <div key={index}>
                <img src={artist.photo} alt={artist.name} 
                    style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }}
                />
                <p>{artist.name}</p>
                <a href={artist.link} target="_blank" rel="noopener noreferrer">
                  {artist.link}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Personalities */}
      <div className="details">
        {personalitiesDetails && (
          <div>
            {/* <h2>Personalities</h2> */}
            {personalitiesData.map((personality, index) => (
              <div key={index}>
                <img src={personality.photo} alt={personality.name} 
                    style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }}
                />
                <p>{personality.name}</p>
                <p>{personality.occupation}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Authors */}
      <div className="details">
        {authorsDetails && (
          <div>
            {/* <h2>Authors</h2> */}
            {authorsData.map((author, index) => (
              <div key={index}>
                <img src={author.photo} alt={author.name}  style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }}/>
                <p>{author.name}</p>
                <p>{author.book}</p>
                <a href={author.link} target="_blank" rel="noopener noreferrer">
                  {author.link}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Influencers */}
      <div className="details">
        {influencersDetails && (
          <div>
            {/* <h2>Influencers</h2> */}
            {influencersData.map((influencer, index) => (
              <div key={index}>
                <img src={influencer.photo} alt={influencer.name} 
                    style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }}
                />
                <p>{influencer.name}</p>
                <p>{influencer.instagram}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trans;
