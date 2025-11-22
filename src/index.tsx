import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import App from './App';
import reportWebVitals from './reportWebVitals';

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC47vkIKD7LHHRbsO0MQo07B3h7BVpQHEI",
  authDomain: "inkleassigments.firebaseapp.com",
  projectId: "inkleassigments",
  storageBucket: "inkleassigments.firebasestorage.app",
  messagingSenderId: "51801502040",
  appId: "1:51801502040:web:868809a6307178086cf52d"
};

// Initialize Firebase
const cong = initializeApp(firebaseConfig);
const analytics = getAnalytics(cong);
export default cong;
export const db: any = getFirestore(cong);

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
