/** @format */

export type Guest = {
  name: string;
  phone?: string;
};

export type GeneratedGuest = Guest & {
  invitationUrl: string;
  message: string;
  whatsappUrl: string;
};
