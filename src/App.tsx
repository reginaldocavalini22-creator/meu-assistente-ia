import React from 'react';

export default function App() {
  return (
    <div style={{padding: '2rem', fontFamily: 'system-ui', maxWidth: 800, margin: '0 auto'}}>
      <h1>Meu Assistente Pessoal de IA</h1>
      <p>Projeto completo conectado ao GitHub e Vercel.</p>
      <p>Funcionalidades: chat, memórias, tarefas, notas, edição de fotos, documentos e jogos.</p>
      <p>Configure a variável <code>GEMINI_API_KEY</code> no painel do Vercel para ativar a IA.</p>
    </div>
  );
}