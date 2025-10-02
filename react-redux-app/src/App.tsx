// ✅ No need for React import if you only use JSX
import Counter from './components/Counter';

function App() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>React + Redux + TypeScript</h1>
      <Counter />
    </div>
  );
}

export default App;