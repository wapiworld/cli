/* Copyright 2013 - 2026 Waiterio LLC */
import {
  setAccessTokenCallbackForWapiworldClient,
  setAccessTokenForWapiworldClient,
} from '@wapiworld/client/accessToken.js'
import { setRefreshTokenForWapiworldClient } from '@wapiworld/client/refreshToken.js'

import sessionStore from './sessionStore.js'

// Pushes the stored session into @wapiworld/client and registers the
// callback that persists a refreshed accessToken back to ~/.wapiworld/.
export default function rehydrateSession() {
  setAccessTokenForWapiworldClient(sessionStore.getAccessToken())
  setRefreshTokenForWapiworldClient(sessionStore.getRefreshToken())
  setAccessTokenCallbackForWapiworldClient(sessionStore.setAccessToken)
}
