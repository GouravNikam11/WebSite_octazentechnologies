declare module 'emailjs-com' {
  export interface EmailJSResponseStatus {
    status: number;
    text: string;
  }

  export interface EmailJSSend {
    send(
      serviceID: string,
      templateID: string,
      templateParams: Record<string, unknown>,
      publicKey?: string
    ): Promise<EmailJSResponseStatus>;
  }

  const emailjs: EmailJSSend;
  export default emailjs;
}

