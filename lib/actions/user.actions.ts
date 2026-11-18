"use server";

import { ID, Query } from "node-appwrite";
import { createAdminClient } from "../appWrite";
import { appWriteConfig } from "../appWrite/config";
import { parseStringify } from "../utils";

const getUserByEmail = async (email: string) => {
  
  const { databases } = await createAdminClient();

  
  const result = await databases.listDocuments(
    appWriteConfig.databaseId,
    appWriteConfig.usersCollectionId,
    [Query.equal("email", [email])],
  );

  console.log('inside getUserbyemail fn, after listDocument')
  return result.total > 0 ? result.documents[0] : null;
};

const handleError = (error: unknown, message: string) => {
  console.error(error, message);
  throw error;
};

const sendEmailOTP = async ({ email }: { email: string }) => {
  const { account } = await createAdminClient();

  try {
    const session = await account.createEmailToken(ID.unique(), email);
    return session.userId;
  } catch (error) {
    handleError(error, "Failed to send email OTP");
  }
};
export const createAccount = async ({
  fullName,
  email,
}: {
  fullName: string;
  email: string;
}) => {
  const existingUser = await getUserByEmail(email);
  console.log('after existing user')

  const accountId = await sendEmailOTP({ email });
  if (!accountId) throw new Error("Failed to send an OTP");

  if (!existingUser) {
    const { databases } = await createAdminClient();

    await databases.createDocument(
      appWriteConfig.databaseId,
      appWriteConfig.usersCollectionId,
      ID.unique(),
      { fullName, email, avatar: "/assets/images/avatar.png", accountId },
    );
  }

  return  parseStringify({accountId})
};
