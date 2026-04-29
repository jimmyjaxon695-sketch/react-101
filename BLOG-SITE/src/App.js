import './App.css';
import Header from './components/Header';
import About from './components/About';
import ArticleList from './components/ArticleList';
import { author, articles } from './blog';

function App() {
  return (
    <div className="App">
      <Header author={author} />
      <main className="main">
        <About author={author} />
        <ArticleList articles={articles} />
      </main>
    </div>
  );
}

export default App;
