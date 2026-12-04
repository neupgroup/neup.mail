import nodemailer from "nodemailer";

export type SmtpMessageInput = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

type SmtpConfig = {
  host: string;
  port: number;
  secure: boolean;
  username?: string;
  password?: string;
};

// readSmtpConfig resolves the SMTP endpoint and credentials from server environment.
function readSmtpConfig(): SmtpConfig {
  const endpoint = process.env.SMTP_ENDPOINT?.trim() || process.env.SMTP_HOST?.trim();
  if (!endpoint) throw new Error("SMTP_ENDPOINT (or SMTP_HOST) environment variable is not set.");

  const endpointConfig = parseSmtpEndpoint(endpoint);
  const username = process.env.SMTP_USERNAME?.trim() || undefined;
  const password = process.env.SMTP_PASSWORD || undefined;
  if ((username && !password) || (!username && password)) {
    throw new Error("SMTP_USERNAME and SMTP_PASSWORD must both be configured.");
  }

  return { ...endpointConfig, username, password };
}

// parseSmtpEndpoint accepts a hostname, host:port, or smtp(s) URL.
function parseSmtpEndpoint(endpoint: string): Pick<SmtpConfig, "host" | "port" | "secure"> {
  let host = endpoint;
  let port = Number(process.env.SMTP_PORT || 587);
  let secure = port === 465;

  if (endpoint.includes("://")) {
    let url: URL;
    try {
      url = new URL(endpoint);
    } catch {
      throw new Error("SMTP_ENDPOINT must be a hostname or valid smtp(s) URL.");
    }
    if (url.protocol !== "smtp:" && url.protocol !== "smtps:") {
      throw new Error("SMTP_ENDPOINT URL scheme must be smtp or smtps.");
    }
    host = url.hostname;
    if (url.port) port = Number(url.port);
    secure = url.protocol === "smtps:" || port === 465;
  } else if (endpoint.startsWith("[") && endpoint.includes("]:")) {
    const separator = endpoint.lastIndexOf("]:");
    host = endpoint.slice(1, separator);
    port = Number(endpoint.slice(separator + 2));
    secure = port === 465;
  } else if (endpoint.split(":").length === 2) {
    const [endpointHost, endpointPort] = endpoint.split(":");
    if (endpointHost && endpointPort) {
      host = endpointHost;
      port = Number(endpointPort);
      secure = port === 465;
    }
  }

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_ENDPOINT must contain a valid host and port.");
  }
  return { host, port, secure };
}

// sendSmtpMail delivers one message through the configured SMTP transport.
export async function sendSmtpMail(input: SmtpMessageInput & { from: string }): Promise<{ from: string; messageId?: string }> {
  const config = readSmtpConfig();
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: !config.secure,
    ...(config.username && config.password
      ? { auth: { user: config.username, pass: config.password } }
      : {}),
  });

  try {
    const result = await transporter.sendMail({
      from: input.from,
      to: input.to,
      subject: input.subject,
      text: input.text,
      html: input.html,
    });
    return { from: input.from, messageId: result.messageId };
  } finally {
    transporter.close();
  }
}
