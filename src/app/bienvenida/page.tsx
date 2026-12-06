import type { Metadata } from "next";
import { WelcomeVideo } from "./WelcomeVideo";

export const metadata: Metadata = { title: "Bienvenida", robots: { index: false } };

/** Se muestra justo después de crear una cuenta: vídeo de agradecimiento y entrada automática a la tienda. */
export default function WelcomePage() {
  return <WelcomeVideo next="/" />;
}
