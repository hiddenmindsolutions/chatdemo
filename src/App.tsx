import { useEffect } from 'react';
import './App.css';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';

export const App = () => {
  useEffect(() => {
    createChat({
      webhookUrl:
        'https://n8n.propwiseai.in/webhook/f406671e-c954-4691-b39a-66c90aa2f103/chat',
    });
  }, []);

  return <div></div>;
};
// export default App;
