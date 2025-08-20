// import { useEffect } from 'react';
import './App.css';
// import '@n8n/chat/style.css';
import N8nChatWidget from './N8NChatWidget';
// import { createChat } from '@n8n/chat';

export const App = () => {
  // useEffect(() => {
  //   createChat({
  //     webhookUrl:
  //       'https://n8n.propwiseai.in/webhook/f406671e-c954-4691-b39a-66c90aa2f103/chat',
  //       mode : "window"
  //   });
  // }, []);

  return     <div className="hero">
  <h1>Welcome to EquiNest Capital</h1>
  <p>
    We help you grow your wealth with smarter investments.  
    Chat with us now to explore opportunities.
  </p>
  <N8nChatWidget/>
</div>
};
// export default App;
