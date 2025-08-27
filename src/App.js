import logo from './logo.svg';
import './App.css';
import AdicionarTarefa from './components/AdicionarTarefa';
function App() {
  return (
      <>
      <div className='container'>
        <h1>Crie Sua Lista de Tarefas</h1>
       <AdicionarTarefa/> 
      </div>
      </>
  );
}

export default App;
