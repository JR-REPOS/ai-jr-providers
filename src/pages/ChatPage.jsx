import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

export function ChatPage() {
  const navigate = useNavigate();
  return (
    <div>
      <header className="header"><h1>Chat</h1></header>
      <div className="page">
        <div className="empty-state">
          <MessageSquare size={32} style={{ opacity: 0.4 }} />
          <p>Select a provider to start chatting.</p>
          <button className="btn btn-primary" onClick={() => navigate('/providers')}>Choose a provider</button>
        </div>
      </div>
    </div>
  );
}
