// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import { Amplify } from 'aws-amplify';
import awsConfig from './aws-config';
import "./index.css";
import App from "./App";

// Configure Amplify with Cognito
Amplify.configure(awsConfig);

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
