import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import './SexEducation.css';

const SexEducation = () => {
  // Create refs for each section
  const articlesRef = useRef(null);
  const videosRef = useRef(null);
  const postsRef = useRef(null);

  // Scroll to the selected section
  const scrollToSection = (ref, e) => {
    e.preventDefault(); // Prevent default anchor behavior
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="contain">
      <header>
        <h1>Sex Education</h1>
        <div className="quote">
          <p>"Sex education is essential for informed decisions and healthy relationships."</p>
        </div>
        <nav>
          <ul>
            <li><a href="#" onClick={(e) => scrollToSection(articlesRef, e)}>Articles</a></li>
            <li><a href="#" onClick={(e) => scrollToSection(videosRef, e)}>Videos</a></li>
            <li><a href="#" onClick={(e) => scrollToSection(postsRef, e)}>Posts</a></li>
          </ul>
        </nav>
      </header>

      <section ref={articlesRef} className="section">
        <h2>Articles</h2>
        <div className="article-list">
          {/* Sample article */}
          <div className="article">
            <h3>Understanding Puberty</h3>
            <p>Puberty is a significant stage of development marked by physical, emotional, and cognitive changes as children transition into adolescents and young adults. It is a natural process that typically occurs between the ages of 8 and 14 in girls and 9 and 15 in boys, although the timing can vary widely among individuals.</p>
          </div>
          {/* Add more articles here */}
        </div>
      </section>

      <section ref={articlesRef} className="section">
        <div className="article-list">
          {/* Sample article */}
          <div className="article">
            <h3>The Role of Communication in Sexual Health</h3>
            <p>Effective communication plays a crucial role in promoting sexual health and well-being. This article explores the importance of communication skills in intimate relationships, discussing topics such as expressing desires and boundaries, discussing sexual health concerns, and fostering open dialogues about sexual needs and preferences.</p>
          </div>
          {/* Add more articles here */}
        </div>
      </section>

      <section ref={articlesRef} className="section">
        <div className="article-list">
          {/* Sample article */}
          <div className="article">
            <h3>Understanding STIs and Their Prevention</h3>
            <p>Sexually transmitted infections (STIs) are a common concern in sexual health education. This article provides comprehensive information on common STIs, including their symptoms, transmission methods, and prevention strategies. It also emphasizes the importance of regular testing and safe sexual practices to reduce the risk of STI transmission.</p>
          </div>
          {/* Add more articles here */}
        </div>
      </section>

      <section ref={articlesRef} className="section">
        <div className="article-list">
          {/* Sample article */}
          <div className="article">
            <h3>Exploring LGBTQ+ Sexual Health Education</h3>
            <p>LGBTQ+ individuals often face unique challenges and barriers to accessing inclusive sexual health education. This article examines the importance of LGBTQ+-inclusive sex education, addressing topics such as sexual orientation, gender identity, safer sex practices, and affirming relationships. It highlights the need for comprehensive, affirming sexual health resources for LGBTQ+ individuals.</p>
          </div>
          {/* Add more articles here */}
        </div>
      </section>

      <section ref={articlesRef} className="section">
        <div className="article-list">
          {/* Sample article */}
          <div className="article">
            <h3>Consent Education: Teaching Boundaries and Respect</h3>
            <p>Consent is a fundamental aspect of healthy sexual relationships. This article discusses the concept of consent, emphasizing the importance of mutual agreement, communication, and respect in sexual encounters. It provides practical tips for teaching consent education to individuals of all ages, promoting a culture of respect and understanding in intimate relationships.</p>
          </div>
          {/* Add more articles here */}
        </div>
      </section>

      

      

      <section ref={videosRef} className="section">
        <h2>Videos</h2>
        <div className="video-list">
          {/* Sample video */}
          <div className="video">
            <h3>Safe Sex Practices</h3>
            <iframe src="https://www.youtube.com/embed/R2t37G9gcVQ?si=KrRfTgHj8AZz8FSw" title="Safe Sex Practices"></iframe>
          </div>
          {/* Add more videos here */}
        </div>
      </section>

      <section ref={videosRef} className="section">
        <div className="video-list">
          {/* Sample video */}
          <div className="video">
            <h3>Understanding Consent</h3>
            <iframe src="https://www.youtube.com/embed/Ym2Gk4jD5Os?si=aHmr5FHZhfJPyeBB" title="Safe Sex Practices"></iframe>
          </div>
          {/* Add more videos here */}
        </div>
      </section>

      <section ref={videosRef} className="section">
        <div className="video-list">
          {/* Sample video */}
          <div className="video">
            <h3>Body Positivity and Self-Esteem</h3>
            <iframe src="https://www.youtube.com/embed/LondxQaiDZk?si=qxuv65122Nzdm6aQ" title="Safe Sex Practices"></iframe>
          </div>
          {/* Add more videos here */}
        </div>
      </section>

      <section ref={videosRef} className="section">
        <div className="video-list">
          {/* Sample video */}
          <div className="video">
            <h3>Understanding Sexual Orientation and Gender Identity</h3>
            <iframe src="https://www.youtube.com/embed/xCMmZUu07IQ?si=8JN5Dl2aUmGdezsF" title="Safe Sex Practices"></iframe>
          </div>
          {/* Add more videos here */}
        </div>
      </section>

      <section ref={videosRef} className="section">
        <div className="video-list">
          {/* Sample video */}
          <div className="video">
            <h3>STI Prevention and Testing</h3>
            <iframe src="https://www.youtube.com/embed/4SYe1HAOUE4?si=hIr6FYc1SEpa3f5P" title="Safe Sex Practices"></iframe>
          </div>
          {/* Add more videos here */}
        </div>
      </section>

      <section ref={postsRef} className="section">
        <h2>Posts</h2>
        <div className="post-list">
          {/* Sample post */}
          <div className="post">
            <h3>Importance of Consent in Intimate Relationships</h3>
            <p>Consent is the cornerstone of healthy and respectful intimate relationships. It means that all parties involved freely and willingly agree to engage in sexual activity, without coercion or pressure. Consent must be continuous and enthusiastic, and it can be withdrawn at any time. By prioritizing consent, individuals foster trust, communication, and mutual respect in their relationships.</p>
            <a href="https://www.usf.edu/student-affairs/victim-advocacy/resources/importance-of-consent.aspx#:~:text=The%20Importance%20of%20Consent,-Communication%2C%20honesty%20and&text=Asking%20for%20and%20obtaining%20consent,sexuality%20belongs%20to%20someone%20else." target="_blank" rel="noopener noreferrer">Click to read more about this post</a>
          </div>
          {/* Add more posts here */}
        </div>
      </section>

      <section ref={postsRef} className="section">
        <div className="post-list">
          {/* Sample post */}
          <div className="post">
            <h3>Breaking Taboos: Talking About Sexual Health in Different Cultures</h3>
            <p>Sexual health is deeply influenced by cultural beliefs and norms. In some cultures, discussing topics such as contraception, STIs, and reproductive rights may be considered taboo or stigmatized. However, open and honest conversations about sexual health are essential for promoting well-being and reducing the spread of diseases. By challenging cultural taboos and providing education and resources, communities can empower individuals to make informed choices about their sexual health.</p>
            <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7908584/." target="_blank" rel="noopener noreferrer">Click to read more about this post</a>
          </div>
          {/* Add more posts here */}
        </div>
      </section>

      <section ref={postsRef} className="section">
        <div className="post-list">
          {/* Sample post */}
          <div className="post">
            <h3>Dispelling Myths About Sexually Transmitted Infections (STIs)</h3>
            <p>Despite advances in medical science and public health, myths and misconceptions about STIs persist. It's crucial to debunk these myths and provide accurate information to the public. STIs are common and treatable, and getting tested regularly is key to early detection and prevention. By promoting education, testing, and destigmatization, we can work towards a world where everyone has access to comprehensive sexual health care.</p>
            <a href="https://www.nawcare.com/blog/common-std-myths-and-facts-you-should-know-about" target="_blank" rel="noopener noreferrer">Click to read more about this post</a>
          </div>
          {/* Add more posts here */}
        </div>
      </section>

      <section ref={postsRef} className="section">
        <div className="post-list">
          {/* Sample post */}
          <div className="post">
            <h3>Navigating Online Dating Safely: Tips for LGBTQ+ Youth</h3>
            <p>LGBTQ+ youth face unique challenges when it comes to online dating. They may encounter discrimination, harassment, or unsafe situations on dating platforms. It's essential to prioritize safety by vetting potential partners, meeting in public places, and trusting your instincts. Additionally, resources such as LGBTQ+-friendly dating apps and support networks can provide valuable support and guidance.</p>
            <a href="https://journals.sagepub.com/doi/full/10.1177/0163443720972312" target="_blank" rel="noopener noreferrer">Click to read more about this post</a>
          </div>
          {/* Add more posts here */}
        </div>
      </section>

      <section ref={postsRef} className="section">
        <div className="post-list">
          {/* Sample post */}
          <div className="post">
            <h3>Mental Health and Sexuality: Understanding the Connection</h3>
            <p>Mental health and sexuality are deeply interconnected. Factors such as stress, anxiety, depression, and trauma can impact sexual desire, pleasure, and satisfaction. It's essential to prioritize mental well-being and seek support when needed. Therapy, counseling, and self-care practices can help individuals navigate challenges and cultivate healthier relationships with themselves and others.</p>
            <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6912629/#:~:text=Depression%2C%20bipolar%20disorder%2C%20anxiety%20disorders,be%20properly%20identified%20and%20addressed." target="_blank" rel="noopener noreferrer">Click to read more about this post</a>
          </div>
          {/* Add more posts here */}
        </div>
      </section>

      <footer>
        <p>&copy; 2024 MindBodySoul</p>
      </footer>
    </div>
  );
}

export default SexEducation;