import dotenv from 'dotenv';
import crypto from 'crypto';

dotenv.config();

const generateOAuthUrl = () => {
  const state = crypto.randomBytes(16).toString('hex');
  
  const params = new URLSearchParams({
    client_id: process.env.CLIENT_ID!,
    redirect_uri: process.env.REDIRECT_URI!,
    response_type: 'code',
    scope: 'openid email profile',
    state: state,
    access_type: 'offline',
    prompt: 'consent'
  });

  return {
    url: `https://${process.env.DOMAIN_NAME}/authorize?${params}`,
    state: state
  };
};

const GetTokenParams = async (code: string) => {
  const tokenUrl = `https://${process.env.DOMAIN_NAME}/oauth/token`;
  
  const tokenParams = {
    grant_type: 'authorization_code',
    client_id: process.env.CLIENT_ID!,
    client_secret: process.env.CLIENT_SECRET,
    code: code,
    redirect_uri: process.env.REDIRECT_URI
  };

  return tokenParams;
};

const getUserInfo = async (accessToken: string) => {
  const userInfoUrl = `https://${process.env.AUTH0_DOMAIN}/userinfo`;
  
  const response = await fetch(userInfoUrl, {
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Failed to get user info');
  }

  return await response.json();
};

export  { generateOAuthUrl, GetTokenParams, getUserInfo };