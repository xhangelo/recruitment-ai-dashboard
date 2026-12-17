import { useState } from 'react';
import { isLoggedIn } from './auth.js';
import LoginPage from './pages/LoginPage.jsx';
import CallsPage from './pages/CallsPage.jsx';

export default function App() {
  const [authed, setAuthed] = useState(isLoggedIn);

  return authed ? <CallsPage /> : <LoginPage onLogin={() => setAuthed(true)} />;
}
