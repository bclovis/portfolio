import { InteractiveDesk } from './components/InteractiveDesk';

function App() {
  return (
    <div className="w-full h-screen bg-brand-obsidian text-brand-sepia font-sans selection:bg-brand-gold selection:text-brand-obsidian overflow-hidden">
      <InteractiveDesk />
    </div>
  );
}

export default App;
