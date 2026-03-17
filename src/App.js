import React from 'react';
import './App.css';
import PdfUploader from './components/PdfUploader';

function App() {
  return (
    <div className="App">
      <div className="bg-glow"></div>
      <header className="App-header">
        <h1 className="app-title">PDF Analyzer</h1>
        <p className="app-subtitle">
          Upload your PDF documents to securely extract, analyze, and synthesize critical insights instantly.
        </p>

        <PdfUploader />
      </header>
    </div>
  );
}

export default App;
