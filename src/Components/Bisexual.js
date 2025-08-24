import React, { useState } from 'react';
import './Bisexual.css';

const Bisexual = () => {
  const [artistsDetails, setArtistsDetails] = useState(false);
  const [personalitiesDetails, setPersonalitiesDetails] = useState(false);
  const [authorsDetails, setAuthorsDetails] = useState(false);
  const [influencersDetails, setInfluencersDetails] = useState(false);

  const artistsData = [
    {name:'Raveena Aurora',photo:'https://i.guim.co.uk/img/media/e2a6183c0381831a6f324c359816edab67282527/0_565_1365_818/master/1365.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=ca89e1653a19a6e09276f59c0d68b5f7',link:'https://open.spotify.com/artist/2kQnsbKnIiMahOetwlfcaS?si=snHTdatxTrKjShBba4AhvA'},
    {name:'Ashnikko,',photo:'https://hips.hearstapps.com/hmg-prod/images/ashnikko-attends-the-16arlington-show-during-london-fashion-news-photo-1685974635.jpg?crop=0.401xw:0.602xh;0.325xw,0.0357xh&resize=1200:*',link:'https://open.spotify.com/artist/3PyJHH2wyfQK3WZrk9rpmP?si=yoACKg4qQYGM8fraY69mDg'},
    {name:'Aurora',photo:'https://nationaltoday.com/wp-content/uploads/2022/10/456841094-min-1200x834.jpg',link:'https://open.spotify.com/artist/1WgXqy2Dd70QQOU7Ay074N?si=nbZErUYDRNOhWVXQXy2UAg'},
    {name:'Lauv',photo:'https://imageio.forbes.com/blogs-images/monicamercuri/files/2019/04/Lauv-cover-photo-1200x818.png?format=png&height=900&width=1600&fit=bounds',link:'https://open.spotify.com/artist/5JZ7CnR6gTvEMKX4g70Amv?si=9rYQgcUwTfC_vLjGta0GsA'},
    {name:'Princess Nokia',photo:'https://assets.teenvogue.com/photos/59af23f4516a0874e2ee71c3/1:1/w_960,c_limit/lede.jpg',link:'https://open.spotify.com/artist/6lay1nwbE6hTx1jivysUAL?si=TaeFGyXNSqiNTK0pOvrwZA'},
  ];

  const personalitiesData = [
    {name:'Megan Fox',photo:'https://parade.com/.image/c_limit%2Ccs_srgb%2Cq_auto:good%2Cw_834/MTk3OTAwOTI2NjIxNTkwNzAw/megan-fox.webp',occupation:'Actor'},
    {name:'Lilly Singh',photo:'https://hips.hearstapps.com/hmg-prod/images/lilly-singh-attends-the-vanity-fair-oscar-party-at-wallis-news-photo-1599597314.jpg?crop=0.668xw:1.00xh;0.151xw,0&resize=980:*',occupation:'Comedian/Talk show host'},
    {name:'David Bowie',photo:'https://www.nme.com/wp-content/uploads/2016/10/2014DavidBowie_Getty75944035_10161014-2-1.jpg',occupation:'Singer'},
    {name:'Lady Gaga',photo:'https://hbz.h-cdn.co/assets/16/45/2560x1440/hd-aspect-1478793201-hbz-lady-gaga-dec-jan-2017-00-index2.jpg',occupation:'Singer'},
  ];

  const authorsData = [
    {name:'Virginia Woolf',photo:'https://www.adazing.com/wp-content/uploads/2022/06/virginia-woolf-quotes-on-writing.jpg',book:'Famous Work:Orlando',link:'https://amzn.eu/d/5gSxyww'},
    {name:'Alice Walker',photo:'https://i0.wp.com/www.middleeastmonitor.com/wp-content/uploads/2014/02/GettyImages-1329751047.jpg?fit=1143%2C800&ssl=1',book:'Famous Work:The Color Purple',link:'https://amzn.eu/d/4MPKh8R'},
    {name:'David Levithan',photo:'https://www.prhspeakers.com/wp-content/uploads/2017/05/Levithan_David_600_300_72ppi-1024x683.jpg',book:'Famous Work:Boy meets boy',link:'https://amzn.eu/d/2MVNF3b'},
    {name:'June Jordan',photo:'https://radcliffe-harvard-edu.imgix.net/2986f765-1cbe-48d1-bc69-dc37bd84055c/june-jordan-papers_Schlesinger_8001072996.jpg?auto=compress%2Cformat&fit=min&fm=jpg&q=80&rect=275%2C406%2C3294%2C3292',book:'Famous Work:Civil Wars',link:'https://amzn.eu/d/0n3L8QN'},
  ];

  const influencersData = [
    {name:'Billie Joe',photo:'https://pyxis.nymag.com/v1/imgs/ca4/7d6/1c64d994ade85b8762a104ef16e0497458-billy-joe-two.rvertical.w570.jpg',instagram:'@Billiejoearmstrong'},
    {name:'Stephanie Beatriz',photo:'https://static.independent.co.uk/2021/11/25/11/Stephanie%20Beatriz.jpg?quality=75&width=990&crop=3%3A2%2Csmart&auto=webp',instagram:'@iamstephbeatz'},
    {name:'Dodie Clark',photo:'https://media.them.us/photos/5d6577836b78a60008f14571/1:1/w_960,c_limit/dodie_header.jpg',instagram:'@Doddleoddle'},
    {name:'Blair Imani',photo:'https://media.them.us/photos/5aba5b07d9b3d600210676bc/master/pass/Header.jpg',instagram:'@blairimani'},
    {name:'Nicola Adams',photo:'https://static.independent.co.uk/s3fs-public/thumbnails/image/2019/11/06/07/Nicola-Adams.jpg',instagram:'@nicolaadams'},
  ];

  return (
    <div className="bisexual-container">
      <h2>Bisexual</h2>
      <p>Bisexuality is a sexual orientation characterized by a romantic or sexual attraction to individuals of more than one gender. People who identify as bisexual are commonly attracted to both men and women, acknowledging a spectrum of genders beyond the binary. This orientation emphasizes the potential for romantic and emotional connections with individuals regardless of their gender identity. Bisexual individuals may have unique experiences and challenges within the broader spectrum of human sexuality, and it is important to recognize and respect the diversity of attractions and relationships within the bisexual community.</p>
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

export default Bisexual;
