import React from 'react';
import './App.css';

function App() {
  return (
    <div classname="app"> 
      <header>  
          <h1>ScifiConnection.Com</h1>
          <div classname="questions">
          <h2>Who are we?</h2>
          <h2>Where are we?</h2>  
          <h2>Where is everyone else?</h2>
          </div>
      </header>
     

      
        <div classname="flex-menu">
          <nav>
            <ul classname="menu-list">
             <li><a href="#home">Home</a></li>
              <li><a href="#blog">Books</a></li>
              <li><a href="#games">Games</a></li>
              <li><a href="#merchandise">Merch</a></li>
            </ul>
          </nav>
        </div>
        
        
      <div classname="home-page-box">
      <section id="home">
        <h2>Home</h2>
        <p>Welcome to SciFiConnection, your ultimate destination for all things science fiction!</p>
      </section>       
      <section id="podcast">
        <h2>SciFiConnection Podcast</h2>
        <p>Welcome to the SciFiConnection Podcast, your ultimate destination for lectures and discussions on science and science fiction!</p>
      </section>
     <section id="games">
        <h2>Games</h2>
        <p>Discover the best sci-fi games, from immersive RPGs to fast-paced shooters.</p>
      </section>
      <section id="movies">
        <h2>Movies</h2>
        <p>Explore the latest and greatest in sci-fi movies, from blockbusters to indie gems.</p>
      </section>
      <section id="books">
        <h2>Books</h2>
        <p>Dive into our collection of sci-fi books, including classics and new releases.</p>
        </section>
      </div>
    <div classname="footer-box" >
      <footer>
        <p>&copy; 2024 SciFiConnection. All rights reserved.</p>
      </footer>
    </div>
  </div>
  
  );
}

export default App;
