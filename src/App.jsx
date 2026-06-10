import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Navbar }              from './components/UI/Navbar';
import { HeaderBar }           from './components/UI/HeaderBar';
import { Footer }              from './components/UI/Footer';
import { Canvas }              from './components/Canvas/Canvas';
import { RightPanel }          from './components/Palette/RightPanel';
import { PreviewModal }        from './components/Modals/PreviewModal';
import { JsonModal }           from './components/Modals/JsonModal';
import { DeleteConfirmModal }  from './components/Modals/DeleteConfirmModal';
import { ToastStack }          from './components/UI/ToastStack';

export default function App() {
  useKeyboardShortcuts();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar/>
      <HeaderBar/>

      {/* Main two-column area */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-hidden flex flex-col bg-ink-50 min-w-0">
          <Canvas/>
        </div>
        <RightPanel/>
      </div>

      <Footer/>

      {/* Portals / Overlays */}
      <PreviewModal/>
      <JsonModal/>
      <DeleteConfirmModal/>
      <ToastStack/>
    </div>
  );
}
