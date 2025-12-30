import ReactDOM from 'react-dom/client'
import App from './App'
import React from 'react'

ReactDOM.createRoot(document.getElementById('root')!).render(

  //This breaks the game in testing by making two copies
  /*
  <React.StrictMode>
    <App />
  </React.StrictMode>
  */

  <App />
)