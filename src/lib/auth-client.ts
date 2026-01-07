import { constConfig } from '@/config/const.config'
import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient({
	baseURL: constConfig.LOCAL_ADDRESS
})

export const { signIn, signOut, signUp, useSession } = authClient
