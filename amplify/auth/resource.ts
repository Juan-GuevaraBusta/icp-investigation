import { defineAuth } from '@aws-amplify/backend';

// Login mínimo por email; existe para tener el identity pool con acceso guest.
export const auth = defineAuth({
  loginWith: { email: true },
});
