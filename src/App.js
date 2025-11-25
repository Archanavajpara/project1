import logo from './logo.svg';
import './App.css';
import Footer from './component/Footer';
import Content from './component/Content';
import PropA from './component/PropA';
import Event from './component/Event';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Welcome to React Application!
        </p>
      </header>
      <PropA/>
      <Content/>
      <Event/>
      <Footer/>
    </div>
  );
}

export default App;

