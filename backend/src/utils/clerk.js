import { clerkClient } from "@clerk/express";

async function getUserAccount(authData) {
  const user = await clerkClient.users.getUser(authData.userId);

  const { id, emailAddress } = user.externalAccounts[0];

  return { clerkId: user.id, email: emailAddress };
}

export { getUserAccount };
