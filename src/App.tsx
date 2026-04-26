import { ChatProvider } from './context/ChatContext';
import Layout from './components/layout/Layout';
import './index.css';

function App() {
  return (
    <ChatProvider>
      <Layout />
    </ChatProvider>
  );
}

export default App;
