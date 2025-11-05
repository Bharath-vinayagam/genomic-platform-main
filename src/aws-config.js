// src/aws-config.js
const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: 'ap-south-1_3tuLZ1DXK',
      userPoolClientId: '39t5ljh5j1suh5n4th2nqckd6s',
      region: 'ap-south-1',
    },
    // Optional explicit loginWith config for web (no OAuth)
    loginWith: {
      username: true,
      email: true,
      phone: false,
    },
  },
};

export default awsConfig;

